import foodModel from "#src/models/food.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const foodService = {
    findAll: async (req) => {
        const { page, pageSize, where, index } = buildQueryPrisma(req.query);
        const { data, totalItem } = await foodModel.filters({ where, index, pageSize });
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
        return { data: await findIsExist(+id, false) }
    },

    create: async (req) => {
        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid Input Data");

        const { name, desc, image, price, type_id } = data;
        if (!name || !price || !type_id) throw new BadRequestException("Missing Input Data");

        return { data: await foodModel.create({ data: { name, desc, image, price, type_id } }) };
    },

    update: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid Input Data");

        const ID = +id;
        await findIsExist(ID, false);

        return { data: await foodModel.update({ id: ID, data }) };
    },

    restore: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const ID = +id;
        await findIsExist(ID, true);

        return { data: await foodModel.update({ id: ID, data: { is_deleted: false, deleted_at: null } }) };
    },

    softDelete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const ID = +id;
        await findIsExist(ID, false);

        return { data: await foodModel.update({ id: ID, data: { is_deleted: true, deleted_at: new Date() } }) };
    },

    delete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const exist = await foodModel.findByID({ id: +id });
        if (!exist) throw new NotFoundException("Request Item Not Found");

        return { data: await foodModel.delete({ id: +id }) };
    },
};

const findIsExist = async (id, isDelete) => {
    const exist = await foodModel.findItem({ id, is_deleted: isDelete });
    if (!exist) throw new NotFoundException("Request Item Not Found");
    return exist;
}

export default foodService;