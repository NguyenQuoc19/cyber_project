import userModel from "#src/models/user.model";
import rateResModel from "#src/models/rate-res.model";
import restaurantModel from "#src/models/restaurant.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { ConflictException } from "#src/common/exceptions/conflict.exception";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const rateResService = {
    findAll: async (req) => {
        const resID = Number(req.params.id);
        if (!resID) throw new BadRequestException("Invalid restaurant id");

        const restaurant = await restaurantModel.findByID({ id: +resID });
        if (!restaurant) throw new NotFoundException("Could not found restaurant requested");

        const { page, pageSize, where, index } = buildQueryPrisma(req.query);

        const { data, totalItem } = await rateResModel.filters({
            where: {
                ...where,
                res_id: resID,
                user: { is_deleted: false }
            },
            index,
            pageSize,
            select: {
                amount: true,
                res_id: true,
                user_id: true,
                date_rate: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                        full_name: true
                    }
                }
            }
        });

        return {
            data: {
                restaurant,
                rates: data
            },
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    ratings: async (req) => {
        const userID = req.user.id;

        const user = await userModel.findByID({ id: userID });
        if (!user) throw new NotFoundException("Could not found User");

        const { page, pageSize, where, index } = buildQueryPrisma(req.query);

        const { data, totalItem } = await rateResModel.filters({
            where: {
                ...where,
                user: { id: userID },
                restaurant: { is_deleted: false }
            },
            index,
            pageSize,
            select: {
                amount: true,
                res_id: true,
                user_id: true,
                date_rate: true,
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        desc: true,
                        image: true
                    }
                }
            }
        });

        return {
            data: {
                user,
                rates: data
            },
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    restore: async (req) => {
        const resID = Number(req.params.id);
        if (!resID) throw new BadRequestException("Invalid Requests");

        await findIsExist(resID, true);

        return {
            data: await restaurantModel.update({
                id: resID,
                data: { is_deleted: false, deleted_at: null }
            })
        };
    },

    rateInfo: async (req) => {
        const userID = req.user.id;

        const resID = Number(req.params.id);
        if (!resID) throw new NotFoundException("Please specify the restaurant.");

        const exist = await restaurantModel.findByID({ id: resID });
        if (!exist) throw new NotFoundException("Could not found restaurant requested");

        const rating = await rateResModel.findByUserAndResID({ resID, userID });
        if (!rating) throw new NotFoundException("Users have not yet reviewed this restaurant.");

        return { data: rating };
    },

    rate: async (req, isEdit = false) => {
        const resID = Number(req.params.id);
        const userID = req.user.id;
        const { data } = req.body;
        const { amount } = data;

        if (!data) throw new BadRequestException("Invalid Input Data");
        if (!resID) throw new NotFoundException("Please specify the restaurant.");

        const restaurant = await restaurantModel.findByID({ id: resID });
        if (!restaurant) throw new NotFoundException("Could not found restaurant requested");

        let rate;
        if (isEdit) {
            rate = await edit(resID, userID, {
                amount: Number(amount),
                is_deleted: false
            });
        } else {
            rate = await create(resID, userID, {
                res_id: resID,
                user_id: userID,
                amount: Number(amount),
                date_rate: new Date(),
                is_deleted: false
            });
        }

        if (!rate) throw new BadRequestException("Having error while do request");
        return { data: rate };
    },

    delete: async (req, isSoft = true) => {
        const resID = Number(req.params.id);
        const userID = req.user.id;

        if (!resID) throw new NotFoundException("Please specify the restaurant.");

        const restaurant = await restaurantModel.findByID({ id: resID });
        if (!restaurant) throw new NotFoundException("Could not found restaurant requested");

        let rate;
        if (isSoft) {
            rate = await edit(resID, userID, { is_deleted: true });
        } else {
            rate = await rateResModel.delete({ resID, userID });
        }

        if (!rate) throw new BadRequestException("Having error while do request");
        return { data: rate };
    },
};

const edit = async (resID, userID, data) => {
    const existed = await rateResModel.findByUserAndResID({ resID, userID });
    if (!existed || existed.is_deleted === true) throw new BadRequestException("Could not found rating request");
    return await rateResModel.update({ resID, userID, data });
};

const create = async (resID, userID, data) => {
    const existed = await rateResModel.findByUserAndResID({ resID, userID });

    if (existed) {
        if (existed.is_deleted === false) throw new ConflictException("You have rated this restaurant.");
        return await rateResModel.update({ resID, userID, data });
    }

    return await rateResModel.create({ data });
}

export default rateResService;
