import express from 'express'
import itemRoutes from './routes/itemRoutes.js'
import customerRoutes from './routes/customerRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
app.use(express.json())

app.use(itemRoutes)
app.use(customerRoutes)
app.use(orderRoutes)





app.listen(3000, () => {
    console.log("Server started at port 3000")
})