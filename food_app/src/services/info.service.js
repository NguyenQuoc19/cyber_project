import userModel from "#src/models/user.model";

import { NotFoundException } from "#src/common/exceptions/not-found.exception";

const infoService = {
    info: async (req) => {
        const { id } = req.user;

        const existing = await findIsExist(id, false);
        if (!existing) throw new NotFoundException("Could not found User");

        return { data: { ...existing, password: undefined } }
    },
};

const findIsExist = async (id, isDelete) => {
    return await userModel.findByID({ id, is_deleted: isDelete });
}

export default infoService;