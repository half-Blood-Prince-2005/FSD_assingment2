import { Router } from 'express';
import { createItem, getAllItems, getItemById, deleteItemById, patchById, putById } from '../controller/itemControllers.js'
const itemRouter = Router();

// ItemRoutes :
itemRouter.post('/item', createItem)
itemRouter.get('/item', getAllItems)
itemRouter.get('/item/:id', getItemById)
itemRouter.delete('/item/:id', deleteItemById)
itemRouter.patch('/item/:id', patchById)
itemRouter.put('/item/:id', putById)

export default itemRouter;
