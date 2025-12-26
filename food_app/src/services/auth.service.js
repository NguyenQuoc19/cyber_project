import userModel from "#src/models/user.model";
import JWTTokenHelper from "#src/common/helpers/jwt-token.helper";

import { ConflictException } from "#src/common/exceptions/conflict.exception";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
import { BadRequestException } from "#src/common/exceptions/bad-request.exception";
import { UnauthorizedException } from "#src/common/exceptions/unauthorized.exception";
import { compareSync, hashSync } from "bcrypt";

const authService = {
    login: async (req) => {
        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid input");

        const { email, password } = data;

        const existing = await findEmailIsExist(email, false);
        if (!existing) throw new NotFoundException("Could not found User");

        const compare = compareSync(password, existing.password);
        if (!compare) throw new UnauthorizedException("Email or Password is incorrect");

        const tokens = JWTTokenHelper.createTokens(existing);

        return { data: tokens }
    },

    register: async (req) => {
        const { data } = req.body;
        if (!data) throw new BadRequestException("Invalid input");

        const { email, password, ...rest } = data;

        if (!email || !password) {
            throw new BadRequestException("Email and password are required");
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existing = await findEmailIsExist(normalizedEmail, false);
        if (existing) throw new ConflictException("Account with email request is existing. Please login");

        const hashedPassword = hashSync(password, 10);

        const user = await userModel.create({
            data: {
                email: normalizedEmail,
                password: hashedPassword,
                ...rest
            },
            select: {
                id: true,
                email: true,
                full_name: true,
                created_at: true
            }
        });

        return { data: user }
    },
};

const findEmailIsExist = async (email, isDelete) => {
    return await userModel.findByEmail({ email, is_deleted: isDelete });
}


export default authService;