import { Router } from 'express';
import { createOrder, getAllOrder, getOrderById, deleteOrderById } from '../controller/orderControllers.js'
const orderRoutes = Router()


orderRoutes.post('/order', createOrder)
orderRoutes.get('/order', getAllOrder)
orderRoutes.get('/order/:id', getOrderById)
orderRoutes.delete('/order/:id', deleteOrderById)

export default orderRoutes
