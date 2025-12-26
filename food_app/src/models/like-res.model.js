import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.like_res;

const likeResModel = {
    create: async ({ data }) => (await table.create({ data })),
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
    findByUserID: async ({ userID, includes, whereExtra }) => {
        const resultPromise = await table.findMany({
            where: {
                user_id: userID,
                ...(whereExtra || {})
            },
            ...(includes && { include: includes })
        });

        const totalPromise = table.count({
            where: {
                user_id: userID,
                ...(whereExtra || {})
            }
        });
        const [total, result] = await Promise.all([totalPromise, resultPromise]);
        return {
            data: result,
            totalItem: total
        }
    },
    findByUserAndResID: async ({ resID, userID }) => (await table.findUnique({
        where: {
            user_id_res_id: {
                res_id: resID,
                user_id: userID
            }
        }
    })),

}

export default likeResModel;