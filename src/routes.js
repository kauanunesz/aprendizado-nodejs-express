import { Router } from 'express';
import professoresController from './app/controllers/professoresController.js';

const routes = new Router();

routes.get('/professores', professoresController.list)
routes.get('/professores/:id', professoresController.show)
routes.post('/professores', professoresController.create)
routes.put('/professores/:id', professoresController.update)
routes.delete('/professores/:id', professoresController.delete)

export default routes;