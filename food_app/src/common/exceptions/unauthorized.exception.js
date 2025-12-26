import { statusCodes } from "../constants/status-code.contant.js";
import { BaseException } from "./base.exception.js";

// unauthorized.exception.js
export class UnauthorizedException extends BaseException {
    constructor(message = "Unauthorized") {
        super(message, statusCodes.UNAUTHORIZED);
    }
}
