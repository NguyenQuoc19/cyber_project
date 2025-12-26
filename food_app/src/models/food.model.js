import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.food;

const foodModel = {
    filters: async ({ where, index, pageSize, include, select }) => (await filterHelper(table, { where, index, pageSize, include, select })),
    create: async ({ data }) => (table.create({ data })),
    update: async ({ id, data }) => (table.update({ where: { id }, data })),
    delete: async ({ id }) => (table.delete({ where: { id } })),
    findItem: async ({ id, is_deleted = false }) => (table.findUnique({ where: { id, is_deleted } })),
    findByID: async ({ id }) => (table.findUnique({ where: { id } })),
}

export default foodModel;