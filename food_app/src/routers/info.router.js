import express from 'express';
import infoController from "#src/controllers/info.controller"

const infoRouter = express.Router();

infoRouter.get('/like', infoController.liked);
infoRouter.get('/order/:code', infoController.getOrder);
infoRouter.get('/orders', infoController.orders);
infoRouter.get('/ratings', infoController.ratings);
infoRouter.get('/', infoController.info);

infoRouter.post('/order', infoController.order);

export default infoRouter;