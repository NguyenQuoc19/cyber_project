import express from 'express';
import authController from "#src/controllers/auth.controller"

const userRouter = express.Router();

userRouter.post('/login', authController.login);
userRouter.post('/register', authController.register);

export default userRouter;