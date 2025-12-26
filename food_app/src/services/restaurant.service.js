import restaurantModel from "#src/models/restaurant.model";

import { buildQueryPrisma } from "#src/common/helpers/build-query.helper";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";

const restaurantService = {
    findAll: async (req) => {
        const { page, pageSize, where, index } = buildQueryPrisma(req.query);
        const { data, totalItem } = await restaurantModel.filters({ where, index, pageSize });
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

        const { name, desc, image } = data;
        if (!name) throw new BadRequestException("Missing Input Data");

        return { data: await restaurantModel.create({ data: { name, desc, image } }) };
    },

    update: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid Input Data");

        const ID = +id;
        await findIsExist(ID, false);

        return { data: await restaurantModel.update({ id: ID, data }) };
    },

    restore: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const ID = +id;
        await findIsExist(ID, true);

        return { data: await restaurantModel.update({ id: ID, data: { is_deleted: false, deleted_at: null } }) };
    },

    softDelete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const ID = +id;
        await findIsExist(ID, false);

        return { data: await restaurantModel.update({ id: ID, data: { is_deleted: true, deleted_at: new Date() } }) };
    },

    delete: async (req) => {
        const { id } = req.params;
        if (!id) throw new BadRequestException("Invalid Requests");

        const exist = await restaurantModel.findByID({ id: +id });
        if (!exist) throw new NotFoundException("Request Item Not Found");

        return { data: await restaurantModel.delete({ id: +id }) };
    },
};

const findIsExist = async (id, isDelete) => {
    const exist = await restaurantModel.findItem({ id, is_deleted: isDelete });
    if (!exist) throw new NotFoundException("Request Item Not Found");
    return exist;
}

export default restaurantService;