import foodService from "#src/services/food.service";

import { SuccessResponse } from "#src/common/utils/response.util";

const foodController = {
    findAll: async (req, res, next) => {
        const result = await foodService.findAll(req);
        const response = SuccessResponse(result, "Get list food success");
        res.status(response.statusCode).json({ ...response });
    },
    findOne: async (req, res, next) => {
        const result = await foodService.findOne(req);
        const response = SuccessResponse(result, "Get detail food success");
        res.status(response.statusCode).json(response);
    },
    create: async (req, res, next) => {
        const result = await foodService.create(req);
        const response = SuccessResponse(result, "Create food success");
        res.status(response.statusCode).json(response);
    },
    update: async (req, res, next) => {
        const result = await foodService.update(req);
        const response = SuccessResponse(result, "Update food success");
        res.status(response.statusCode).json(response);
    },
    restore: async (req, res, next) => {
        const result = await foodService.restore(req);
        const response = SuccessResponse(result, "Restore food success");
        res.status(response.statusCode).json(response);
    },
    delete: async (req, res, next) => {
        const result = await foodService.delete(req);
        const response = SuccessResponse(result, "Delete food success");
        res.status(response.statusCode).json(response);
    },
    softDelete: async (req, res, next) => {
        const result = await foodService.softDelete(req);
        const response = SuccessResponse(result, "Delete food success");
        res.status(response.statusCode).json(response);
    },
};

export default foodController;