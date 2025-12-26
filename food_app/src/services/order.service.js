import foodModel from "#src/models/food.model";
import orderModel from "#src/models/order.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { ForbiddenException } from "#src/common/exceptions/forbidden.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const orderService = {
    getOrders: async (req) => {
        const userID = req.user.id;

        const { page, pageSize, where, index } = buildQueryPrisma(req.query);
        if (where?.user_id?.contains && where.user_id.contains !== userID) throw new ForbiddenException("Request Invalid");

        const { data, totalItem } = await orderModel.filters({
            where: {
                ...where,
                user_id: userID
            },
            index,
            pageSize,
            select: {
                code: 1,
                amount: 1,
                user_id: 1,
                food_id: 1,
                created_at: 1
            }
        });

        return {
            data,
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    getOrder: async (req) => {
        const userID = req.user.id;
        const code = req.params.code;
        const { page, pageSize, where, index } = buildQueryPrisma(req.query);

        if (where?.code?.contains && where.code.contains !== code) throw new BadRequestException("Request Invalid");
        if (where?.user_id?.contains && where.user_id.contains !== userID) throw new ForbiddenException("Request Invalid");

        const { data, totalItem } = await orderModel.filters({
            where: {
                ...where,
                code: code,
                user_id: userID
            },
            index,
            pageSize,
            select: {
                code: 1,
                amount: 1,
                user_id: 1,
                food_id: 1,
                created_at: 1
            }
        })

        if (!totalItem) throw new NotFoundException("Could not found Order request");

        return {
            data,
            metadata: {
                page,
                pageSize,
                totalItem,
                totalPage: Math.ceil(totalItem / pageSize)
            }
        };
    },

    order: async (req) => {
        const userID = req.user.id;
        const { data } = req.body;
        const { food_ids } = data || {};

        if (!food_ids || !Array.isArray(food_ids) || food_ids.length === 0) {
            throw new BadRequestException("Invalid Input Data");
        }

        const findFoods = await foodModel.filters({
            where: { id: { in: food_ids } },
            select: { id: true, price: true }
        });

        if (findFoods.totalItem === 0 || food_ids.length !== findFoods.totalItem) throw new NotFoundException("Could not find requested foods");

        const foodMap = new Map(findFoods.data.map(item => [item.id, item.price]));
        const orderCode = createCode();
        const orderItems = food_ids.map(food_id => ({
            food_id,
            user_id: userID,
            amount: foodMap.get(food_id),
            code: orderCode
        }));

        const newOrders = await orderModel.createMany({ data: orderItems });
        if (!newOrders) throw new BadRequestException("Having error while create Order");
        return { data: true }
    }
};

const createCode = () => {
    const prefix = "ORD";
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${date}-${random}`;
};

export default orderService;