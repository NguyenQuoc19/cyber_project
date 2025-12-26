import userService from "#src/services/user.service";

import { SuccessResponse } from "#src/common/utils/response.util";

const userController = {
    findAll: async (req, res, next) => {
        const result = await userService.findAll(req);
        const response = SuccessResponse(result, "Get list user success");
        res.status(response.statusCode).json({ ...response });
    },
    findOne: async (req, res, next) => {
        const result = await userService.findOne(req);
        const response = SuccessResponse(result, "Get detail user success");
        res.status(response.statusCode).json(response);
    },
    create: async (req, res, next) => {
        const result = await userService.create(req);
        const response = SuccessResponse(result, "Create user success");
        res.status(response.statusCode).json(response);
    },
    update: async (req, res, next) => {
        const result = await userService.update(req);
        const response = SuccessResponse(result, "Update user success");
        res.status(response.statusCode).json(response);
    },
    restore: async (req, res, next) => {
        const result = await userService.restore(req);
        const response = SuccessResponse(result, "Restore user success");
        res.status(response.statusCode).json(response);
    },
    delete: async (req, res, next) => {
        const result = await userService.delete(req);
        const response = SuccessResponse(result, "Delete user success");
        res.status(response.statusCode).json(response);
    },
    softDelete: async (req, res, next) => {
        const result = await userService.softDelete(req);
        const response = SuccessResponse(result, "Delete user success");
        res.status(response.statusCode).json(response);
    },
    likeRes: async (req, res, next) => {
        const result = await userService.likeRes({ query: req.query, userID: req.params.id });
        const response = SuccessResponse(result, "List liked restaurant has been retrieved");
        res.status(response.statusCode).json(response);
    },
};

export default userController;