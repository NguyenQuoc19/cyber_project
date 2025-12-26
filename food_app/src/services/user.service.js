import bcrypt from "bcrypt";
import userModel from "#src/models/user.model";
import likeResModel from "#src/models/like-res.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const userService = {
    findAll: async (req) => {
        const { page, pageSize, where, index } = buildQueryPrisma(req.query);
        const { data, totalItem } = await userModel.filters({
            where,
            index,
            pageSize,
            select: {
                id: 1,
                email: 1,
                full_name: 1,
                is_deleted: 1,
                created_at: 1,
                updated_at: 1,
                deleted_at: 1
            }
        });

        return {
            data,
            metadata: {
                page: page,
                pageSize: pageSize,
                totalItem: totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    findOne: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");
        return { data: { ... await findIsExist(id, false), password: undefined } }
    },

    create: async (req) => {
        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid Input Data");

        const { email, password, full_name } = data;
        if (!email || !password || !full_name) throw new BadRequestException("Missing Input Data");

        const finalName = full_name.toLowerCase();
        const finalEmail = email.toLowerCase();
        const hashPassword = bcrypt.hashSync(password, 10);

        const existing = await findEmailIsExist(finalEmail);

        let user;
        if (existing) {
            if (!existing.is_deleted) throw new BadRequestException("Account with this email is existing.");
            user = await userModel.update({
                id: existing.id,
                data: {
                    email: finalEmail,
                    password: hashPassword,
                    full_name: finalName,
                    is_deleted: false,
                    deleted_at: null
                }
            });
        } else {
            user = await userModel.create({
                data: {
                    email: finalEmail,
                    password: hashPassword,
                    full_name: finalName
                }
            });
        }

        if (!user) throw new BadRequestException("Could not create User.");
        return { data: { ...user, password: undefined } };
    },

    update: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid Input Data");

        const existing = await findIsExist(id, false);
        if (data.email) data.email = data.email.toLowerCase();
        if (data.password) data.password = bcrypt.hashSync(data.password, 10);
        if (data.full_name) data.full_name = data.full_name.toLowerCase();

        return {
            data: {
                ... await userModel.update({
                    id, data: {
                        ...existing,
                        ...data
                    }
                }), password: undefined
            }
        };
    },

    restore: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        await findIsExist(id, true);

        return { data: await userModel.update({ id, data: { is_deleted: false, deleted_at: null } }) };
    },

    softDelete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        await findIsExist(id, false);

        return { data: await userModel.update({ id, data: { is_deleted: true, deleted_at: new Date() } }) };
    },

    delete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const exist = await userModel.findByID({ id });
        if (!exist) throw new NotFoundException("Request Item Not Found");

        return { data: { ... await userModel.delete({ id }), password: undefined } };
    },

    likeRes: async ({ query, userID }) => {
        const { page, pageSize, where, index } = buildQueryPrisma(query);

        if (!userID) throw new BadRequestException("Invalid Input");
        const { data, totalItem } = await likeResModel.findByUserID({
            userID,
            whereExtra: {
                restaurant: {
                    is_deleted: false,
                    name: {
                        contains: "gourmet", mode: "insensitive"
                    }
                }
            },
            includes: {
                restaurant: true
            }
        });

        return {
            data: data,
            metadata: {
                page,
                pageSize,
                totalItem: totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },
};

const findEmailIsExist = async (email, isDelete) => {
    return await userModel.findByEmail({ email, is_deleted: isDelete });
}

const findIsExist = async (id, isDelete) => {
    const exist = await userModel.findItem({ id, is_deleted: isDelete });
    if (!exist) throw new NotFoundException("Request Item Not Found");
    return exist;
}

export default userService;