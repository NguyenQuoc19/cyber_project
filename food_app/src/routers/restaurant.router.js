import express from 'express';
import restaurantController from "#src/controllers/restaurant.controller"

import { validateAuthentication } from '#src/common/middlewares/auth.middleware';

const restaurantRouter = express.Router();

// CURD API
restaurantRouter.get('/', restaurantController.findAll);
restaurantRouter.get('/:id', restaurantController.findOne);

restaurantRouter.put('/:id', restaurantController.update);
restaurantRouter.put('/:id', restaurantController.update);
restaurantRouter.put('/:id/restore', restaurantController.restore);

restaurantRouter.post('/', restaurantController.create);

restaurantRouter.get('/:id/likes', restaurantController.getLikes);

restaurantRouter.get('/:id/like', validateAuthentication, restaurantController.likeStatus);
restaurantRouter.post('/:id/like', validateAuthentication, restaurantController.like);
restaurantRouter.delete('/:id/like', validateAuthentication, restaurantController.unLike);

restaurantRouter.get('/:id/rates', restaurantController.getRates);
restaurantRouter.get('/:id/my-rating', validateAuthentication, restaurantController.rateInfo);
restaurantRouter.put('/:id/my-rating', validateAuthentication, restaurantController.editRate);
restaurantRouter.post('/:id/my-rating', validateAuthentication, restaurantController.rate);
restaurantRouter.delete('/:id/my-rating', validateAuthentication, restaurantController.remove);

restaurantRouter.delete('/:id', restaurantController.softDelete);
restaurantRouter.delete('/:id/delete', restaurantController.delete);

export default restaurantRouter;