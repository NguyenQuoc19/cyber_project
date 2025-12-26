import express from 'express';
import userController from "#src/controllers/user.controller"

const userRouter = express.Router();

// CURD API
userRouter.get('/', userController.findAll);
userRouter.get('/:id', userController.findOne);

userRouter.put('/:id', userController.update);
userRouter.put('/:id', userController.update);
userRouter.put('/:id/restore', userController.restore);

userRouter.post('/', userController.create);

userRouter.delete('/:id', userController.softDelete);
userRouter.delete('/:id/delete', userController.delete);

export default userRouter;