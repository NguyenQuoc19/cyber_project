import authService from "#src/services/auth.service";

import { SuccessResponse } from "#src/common/utils/response.util";

const authController = {
    login: async (req, res, next) => {
        const result = await authService.login(req);
        const response = SuccessResponse(result, "Login success");
        res.status(response.statusCode).json({ ...response });
    },
    register: async (req, res, next) => {
        const result = await authService.register(req);
        const response = SuccessResponse(result, "Register success");
        res.status(response.statusCode).json({ ...response });
    },
};

export default authController;