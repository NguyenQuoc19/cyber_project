import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.user;

const userModel = {
    filters: async ({ where, index, pageSize, include, select }) => (await filterHelper(table, { where, index, pageSize, include, select })),
    create: async ({ data, select }) => (await table.create({ data, select })),
    update: async ({ id, data }) => (await table.update({ where: { id }, data })),
    delete: async ({ id }) => (await table.delete({ where: { id } })),
    findItem: async ({ id, is_deleted = false }) => (await table.findUnique({ where: { id, is_deleted } })),
    findByID: async ({ id, is_deleted }) => {
        const where = {
            id,
            is_deleted: is_deleted ? is_deleted : undefined
        }

        return await table.findUnique({ where });
    },
    findByEmail: async ({ email, is_deleted }) => {
        const where = {
            email,
            is_deleted: is_deleted ? is_deleted : undefined
        }

        return await table.findUnique({ where });
    },
}

export default userModel;