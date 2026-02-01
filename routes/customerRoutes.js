import { Router } from 'express';
import { createCustomer, getAllCustomer, getCustomerById, deleteCustomerById, editCustomerDescriptionById } from '../controller/customerControllers.js'

const customerRoutes = Router()

customerRoutes.post('/customer', createCustomer)
customerRoutes.get('/customer', getAllCustomer)
customerRoutes.get('/customer/:id', getCustomerById)
customerRoutes.delete('/customer/:id', deleteCustomerById)
customerRoutes.patch('/customer/:id', editCustomerDescriptionById)

export default customerRoutes