import express from 'express';
import foodController from "#src/controllers/food.controller"

const foodRouter = express.Router();

// CURD API
foodRouter.get('/', foodController.findAll);
foodRouter.get('/:id', foodController.findOne);

foodRouter.put('/:id', foodController.update);
foodRouter.put('/:id', foodController.update);
foodRouter.put('/:id/restore', foodController.restore);

foodRouter.post('/', foodController.create);

foodRouter.delete('/:id', foodController.softDelete);
foodRouter.delete('/:id/delete', foodController.delete);

export default foodRouter;