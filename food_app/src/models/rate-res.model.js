import { prisma } from "#src/database/prisma";
import { filterHelper } from "#src/common/helpers/build-query.helper";

const table = prisma.rate_res;

const rateResModel = {
    create: async ({ data }) => (await table.create({ data })),
    update: async ({ resID, userID, data }) => (await table.update({
        where: {
            user_id_res_id: {
                res_id: resID,
                user_id: userID
            }
        }, data
    })),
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
        },
        select: {
            amount: 1,
            res_id: 1,
            user_id: 1,
            date_rate: 1,
            is_deleted: 1,
            user: {
                select: {
                    id: 1,
                    email: 1,
                    full_name: 1
                }
            },
            restaurant: {
                select: {
                    id: 1,
                    name: 1,
                    desc: 1,
                    image: 1
                }
            }
        }
    })),

}

export default rateResModel;