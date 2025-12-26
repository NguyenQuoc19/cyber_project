import JWTTokenHelper from "../helpers/jwt-token.helper.js";

import { UnauthorizedException } from "../exceptions/unauthorized.exception.js";

export const validateAuthentication = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Không có header
    if (!authHeader) throw new UnauthorizedException("Unauthorized");

    const [scheme, token] = authHeader.split(" ");

    // Sai format
    if (scheme !== "Bearer" || !token) throw new UnauthorizedException("Unauthorized");

    // Verify token
    const payload = JWTTokenHelper.verifyAccessToken(token);

    // Gắn user cho request
    req.user = payload;

    next();
};
