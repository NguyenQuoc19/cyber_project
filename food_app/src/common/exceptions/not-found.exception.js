// not-found.exception.js
import { statusCodes } from "../constants/status-code.contant.js";
import { BaseException } from "./base.exception.js";

export class NotFoundException extends BaseException {
    constructor(message = "Resource not found") {
        super(message, statusCodes.NOT_FOUND);
    }
}
