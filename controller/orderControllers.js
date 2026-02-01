import { pool } from '../config/dbConnect.js';

async function setCustomerPriorityTrue(customerId) {
    const [result] = await pool.query('update customer set priority = ? where customerId = ?', [true, customerId])
    return result.affectedRows > 0;
}
async function setCustomerPriorityFalse(customerId) {
    const [result] = await pool.query('update customer set priority = ? where customerId = ?', [false, customerId])
    return result.affectedRows > 0;
}
async function totalQuantityOrderedByACustomer(customerId) {
    try {
        const [result] = await pool.query('select qty from orderHistory where customerId = ?', [customerId])
        if (result.length == 0) return null;
        let totalItemQuantity = 0
        for (const element of result) {
            totalItemQuantity += element.qty
        }
        return totalItemQuantity
    } catch (error) {
        console.log(error)
    }
}
async function getItemQuantity(itemId) {

    const [result] = await pool.query('select itemQuantity from item where itemId = ?', [itemId])
    if (result.length === 0) return null;
    return result[0].itemQuantity;

}
async function setItemQuantity(itemId, itemQuantity) {

    const [result] = await pool.query("update item set itemQuantity = ? where itemId = ?", [itemQuantity, itemId])
    if (!result.affectedRows) return false
    else return true
}


export async function createOrder(req, res) {
    const { customerId, itemId, qty } = req.body
    const availableQuantity = await getItemQuantity(itemId);
    if (qty > availableQuantity) return res.json({ message: "Item is out of stock" })
    try {
        const [result] = await pool.query('insert into orderHistory (customerId,itemId,qty) values(?,?,?)', [customerId, itemId, qty]);
        const newItemQuantity = availableQuantity - qty
        await setItemQuantity(itemId, newItemQuantity);
        if (await totalQuantityOrderedByACustomer(customerId) >= 10) { await setCustomerPriorityTrue(customerId) }
        res.json({
            id: result.insertId,
            customerId,
            itemId,
            qty
        })

    } catch (error) {
        console.log(error)
        res.json({ message: "Unexpected error in placing order" })

    }

}
export async function getAllOrder(req, res) {
    const [result] = await pool.query('select id,customerId,itemId,qty from orderHistory order by id asc')
    res.json(result)
}
export async function getOrderById(req, res) {
    const { id } = req.params
    if (!id) return res.json({ message: "order Id not provided" })
    try {
        const [result] = await pool.query('select id,customerId,itemId,qty from orderHistory where id = ?', [id])
        if (result.length == 0) return res.json({ message: "No customer found with given Id" })
        res.json(result[0])
    } catch (error) {
        console.log(error)
        res.json({ message: "Unexpected error in retrieving data" })
    }

}
export async function deleteOrderById(req, res) {
    const { id } = req.params
    if (!id) return res.json({ message: "order Id not provided" })
    try {
        const [result] = await pool.query('select id,customerId,itemId,qty from orderHistory where id = ?', [id])
        if (result.length == 0) return res.json({ message: "No order found with given Id" })
        const order = result[0];
        let orderQty = order.qty
        let currentQty = await getItemQuantity(order.itemId)
        let newQty = currentQty + orderQty
        await setItemQuantity(order.itemId, newQty)
        const [result2] = await pool.query('delete from orderHistory where id = ?', [id])
        let totalQty = await totalQuantityOrderedByACustomer(order.customerId)
        if (totalQty < 10) await setCustomerPriorityFalse(order.customerId)
        res.json({ message: "deletion successful" })


    } catch (error) {
        console.log(error)
        res.json({ message: "Unexpected error in retrieving data" })
    }
}

