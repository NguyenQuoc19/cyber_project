import rateResService from "#src/services/rate-res.service";
import likeResService from "#src/services/like-res.service";
import restaurantService from "#src/services/restaurant.service";

import { SuccessResponse } from "#src/common/utils/response.util";

const restaurantController = {
    findAll: async (req, res, next) => {
        const result = await restaurantService.findAll(req);
        const response = SuccessResponse(result, "Get list restaurant success");
        res.status(response.statusCode).json({ ...response });
    },
    findOne: async (req, res, next) => {
        const result = await restaurantService.findOne(req);
        const response = SuccessResponse(result, "Get detail restaurant success");
        res.status(response.statusCode).json(response);
    },
    create: async (req, res, next) => {
        const result = await restaurantService.create(req);
        const response = SuccessResponse(result, "Create restaurant success");
        res.status(response.statusCode).json(response);
    },
    update: async (req, res, next) => {
        const result = await restaurantService.update(req);
        const response = SuccessResponse(result, "Update restaurant success");
        res.status(response.statusCode).json(response);
    },
    restore: async (req, res, next) => {
        const result = await restaurantService.restore(req);
        const response = SuccessResponse(result, "Restore restaurant success");
        res.status(response.statusCode).json(response);
    },
    delete: async (req, res, next) => {
        const result = await restaurantService.delete(req);
        const response = SuccessResponse(result, "Delete restaurant success");
        res.status(response.statusCode).json(response);
    },
    softDelete: async (req, res, next) => {
        const result = await restaurantService.softDelete(req);
        const response = SuccessResponse(result, "Delete restaurant success");
        res.status(response.statusCode).json(response);
    },
    getLikes: async (req, res, next) => {
        const result = await likeResService.getLikes(req);
        const response = SuccessResponse(result, "Restaurant like list has been retrieved");
        res.status(response.statusCode).json(response);
    },
    like: async (req, res, next) => {
        const result = await likeResService.likeAction(req, true);
        const response = SuccessResponse(result, "Restaurant liked successfully");
        res.status(response.statusCode).json(response);
    },
    unLike: async (req, res, next) => {
        const result = await likeResService.likeAction(req, false);
        const response = SuccessResponse(result, "Restaurant unliked successfully");
        res.status(response.statusCode).json(response);
    },
    likeStatus: async (req, res, next) => {
        const result = await likeResService.likeStatus(req);
        const response = SuccessResponse(result, "Like status retrived successfully");
        res.status(response.statusCode).json(response);
    },
    getRates: async (req, res, next) => {
        const result = await rateResService.findAll(req);
        const response = SuccessResponse(result, "Restaurant like list has been retrieved");
        res.status(response.statusCode).json(response);
    },
    rateInfo: async (req, res, next) => {
        const result = await rateResService.rateInfo(req);
        const response = SuccessResponse(result, "Rate info has been retrived successfully");
        res.status(response.statusCode).json({ ...response });
    },
    rate: async (req, res, next) => {
        const result = await rateResService.rate(req);
        const response = SuccessResponse(result, "Rate info has been created successfully");
        res.status(response.statusCode).json({ ...response });
    },
    editRate: async (req, res, next) => {
        const result = await rateResService.rate(req, true);
        const response = SuccessResponse(result, "Rate info has been edited successfully");
        res.status(response.statusCode).json({ ...response });
    },
    remove: async (req, res, next) => {
        const result = await rateResService.delete(req, true);
        const response = SuccessResponse(result, "Rate has been deleted successfully");
        res.status(response.statusCode).json({ ...response });
    },
};

export default restaurantController;