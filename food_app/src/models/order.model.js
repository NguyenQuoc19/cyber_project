import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.order;

const orderModel = {
    create: async ({ data }) => (await table.create({ data })),
    createMany: async ({ data }) => (await table.createMany({ data })),
    update: async ({ id, data }) => (await table.update({ where: { id }, data })),
    delete: async ({ resID, userID }) => (await table.delete({
        where: {
            user_id_res_id: {
                res_id: resID,
                user_id: userID
            }
        }
    })),
    filters: async ({ where, index, pageSize, include, select }) => (await filterHelper(table, { where, index, pageSize, include, select })),
    findByUserAndCode: async ({ code, userID }) => (await table.findMany({
        where: {
            code: code,
            user_id: userID
        }
    })),

}

export default orderModel;