import jwt from "jsonwebtoken";

import { UnauthorizedException } from "../exceptions/unauthorized.exception.js";
import {
    JWT_ACCESS_TOKEN,
    JWT_ACCESS_TOKEN_EXPIRED,
    JWT_REFRESH_TOKEN,
    JWT_REFRESH_TOKEN_EXPIRED
} from "../constants/jwt.constant.js";

const buildPayload = (user) => ({
    id: user.id,
    email: user.email,
    full_name: user.full_name,
});

const signToken = (payload, secret, expiresIn) => {
    return jwt.sign(payload, secret, { expiresIn });
};

const verifyToken = (token, secret) => {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) throw new UnauthorizedException("Invalid token");
        if (error instanceof jwt.TokenExpiredError) throw new ForbiddenException("Token expired");
        throw new UnauthorizedException("Invalid or expired token");
    }
};

const JWTTokenHelper = {
    createTokens(user) {
        const payload = buildPayload(user);

        return {
            access_token: signToken(
                payload,
                JWT_ACCESS_TOKEN,
                JWT_ACCESS_TOKEN_EXPIRED
            ),
            refresh_token: signToken(
                payload,
                JWT_REFRESH_TOKEN,
                JWT_REFRESH_TOKEN_EXPIRED
            ),
        };
    },

    verifyAccessToken(token) {
        return verifyToken(token, JWT_ACCESS_TOKEN);
    },

    verifyRefreshToken(token) {
        return verifyToken(token, JWT_REFRESH_TOKEN);
    },
};

export default JWTTokenHelper;
