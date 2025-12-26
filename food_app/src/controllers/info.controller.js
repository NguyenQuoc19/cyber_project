import infoService from "#src/services/info.service";
import orderService from "#src/services/order.service";
import likeResService from "#src/services/like-res.service";
import rateResService from "#src/services/rate-res.service";

import { SuccessResponse } from "#src/common/utils/response.util";

const infoController = {
    info: async (req, res, next) => {
        const result = await infoService.info(req);
        const response = SuccessResponse(result, "Infomation has been retrived successfully");
        res.status(response.statusCode).json({ ...response });
    },
    liked: async (req, res, next) => {
        const result = await likeResService.liked(req);
        const response = SuccessResponse(result, "Liked list has been retrived successfully");
        res.status(response.statusCode).json({ ...response });
    },
    ratings: async (req, res, next) => {
        const result = await rateResService.ratings(req);
        const response = SuccessResponse(result, "Rated list has been retrived successfully");
        res.status(response.statusCode).json({ ...response });
    },
    order: async (req, res, next) => {
        const result = await orderService.order(req);
        const response = SuccessResponse(result, "Order has been created successfully");
        res.status(response.statusCode).json({ ...response });
    },
    orders: async (req, res, next) => {
        const result = await orderService.getOrders(req);
        const response = SuccessResponse(result, "Orders has been retrieved successfully");
        res.status(response.statusCode).json({ ...response });
    },
    getOrder: async (req, res, next) => {
        const result = await orderService.getOrder(req);
        const response = SuccessResponse(result, "Order has been retrieved successfully");
        res.status(response.statusCode).json({ ...response });
    }

};

export default infoController;