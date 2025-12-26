import likeResModel from "#src/models/like-res.model";
import restaurantModel from "#src/models/restaurant.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { ConflictException } from "#src/common/exceptions/conflict.exception";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const likeResService = {
    getLikes: async (req) => {
        const resID = Number(req.params.id);
        if (!resID) throw new BadRequestException("Invalid restaurant id");

        const restaurant = await restaurantModel.findByID({ id: resID });
        if (!restaurant) {
            throw new NotFoundException("Could not found restaurant requested");
        }

        const { page, pageSize, where, index } = buildQueryPrisma(req.query);

        const { data, totalItem } = await likeResModel.filters({
            where: {
                ...where,
                user: { is_deleted: false },
                res_id: resID,
                is_deleted: undefined
            },
            index,
            pageSize,
            select: {
                res_id: true,
                user_id: true,
                date_like: true,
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
                likes: data
            },
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    likeStatus: async (req) => {
        const resID = Number(req.params.id);
        const userID = req.user.id;

        if (!resID || !userID) throw new BadRequestException("Invalid Input");

        const restaurant = await restaurantModel.findByID({ id: resID });
        if (!restaurant) throw new NotFoundException("Could not found restaurant requested");

        const existedLike = await likeResModel.findByUserAndResID({ resID, userID });

        return { data: Boolean(existedLike) };
    },

    likeAction: async (req, isLike = true) => {
        const resID = Number(req.params.id);
        const userID = req.user.id;

        if (!resID || !userID) throw new BadRequestException("Invalid Input");

        const restaurant = await restaurantModel.findByID({ id: resID });
        if (!restaurant) throw new NotFoundException("Could not found restaurant requested");

        const existedLike = await likeResModel.findByUserAndResID({ resID, userID });

        if (isLike) {
            if (existedLike) throw new ConflictException("Restaurant already liked");
            await likeResModel.create({ data: { user_id: userID, res_id: resID } });
        } else {
            if (!existedLike) throw new ConflictException("Restaurant already unliked");
            await likeResModel.delete({ resID, userID });
        }

        return { data: true };
    },

    liked: async (req) => {
        const userID = req.user.id;

        const { page, pageSize, where, index } = buildQueryPrisma(req.query);

        const { data, totalItem } = await likeResModel.filters({
            where: {
                ...where,
                user: { id: userID },
                is_deleted: undefined,
                restaurant: { is_deleted: false }
            },
            index,
            pageSize,
            select: {
                res_id: true,
                user_id: true,
                date_like: true,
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
                likes: data
            },
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    }
};

export default likeResService;
