import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.restaurant;

const restaurantModel = {
    create: async ({ data }) => (table.create({ data })),
    update: async ({ id, data }) => (table.update({ where: { id }, data })),
    delete: async ({ id }) => (table.delete({ where: { id } })),
    filters: async ({ where, index, pageSize, include, select }) => (await filterHelper(table, { where, index, pageSize, include, select })),
    findItem: async ({ id, is_deleted = false }) => (table.findUnique({ where: { id, is_deleted } })),
    findByID: async ({ id }) => (table.findUnique({ where: { id } })),
}

export default restaurantModel;