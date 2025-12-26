import express from 'express';
import infoRouter from './info.router.js';
import authRouter from './auth.router.js';
import userRouter from './user.router.js';
import foodRouter from './food.router.js';
import restaurantRouter from './restaurant.router.js';

import { statusCodes } from '#src/common/constants/status-code.contant';
import { SuccessResponse } from '#src/common/utils/response.util';
import { validateAuthentication } from '#src/common/middlewares/auth.middleware';

const rootRouter = express.Router()

rootRouter.use("/me", validateAuthentication, infoRouter);
rootRouter.use("/auth", authRouter);
rootRouter.use("/user", userRouter);
rootRouter.use("/food", foodRouter);
rootRouter.use("/restaurant", restaurantRouter);

// The main route for the API to test
rootRouter.get(`/`, (req, res) => {
    return res.status(statusCodes.OK).json(SuccessResponse({
        name: "Homework",
        version: "none",
        description: "This is a sample Homework API",
    }, "Welcome to the Homework API", {}, statusCodes.OK));
});

export default rootRouter