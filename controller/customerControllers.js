import { pool } from '../config/dbConnect.js';

export async function createCustomer(req, res) {
    const { customerDescription } = req.body
    if (!customerDescription) {
        return res.json({ message: "customerDescription is required" })
    }

    try {
        const [result] = await pool.query(`insert into customer(customerDescription) values(?)`, [customerDescription])
        res.json({
            customerId: result.insertId,
            customerDescription
        })

    } catch (error) {
        console.log(error)
        res.json({ message: "Error in inserting new customer" })
    }

}

export async function getAllCustomer(req, res) {
    try {
        const [result] = await pool.query('select customerId,customerDescription,priority from customer order by customerId asc')
        console.log(result)
        if (!result.length) return res.json({ message: "customer data is empty" })

        res.json(result)
    } catch (error) {
        console.log(error)
        res.json({ message: "Error in fetching customer data" })
    }

}

export async function getCustomerById(req, res) {
    const { id } = req.params
    if (!id) return res.json({ message: "Customer Id not provided" })
    try {
        const [result] = await pool.query('select customerId,customerDescription,priority from customer where customerId = ?', [id])
        if (result.length == 0) return res.json({ message: "No customer found with given Id" })
        res.json(result[0])
    } catch (error) {
        console.log(error)
        res.json({ message: "Unexpected error in retrieving data" })
    }
}

export async function deleteCustomerById(req, res) {
    const { id } = req.params;
    if (!id) return res.json({ message: "customer Id not provided" })
    try {
        const [result] = await pool.query('delete from customer where customerId = ?', [id])
        if (result.affectedRows) return res.json({ message: "deletion successful" })
        else return res.json({ message: "Invalid Id or Customer dose not exist" })
    } catch (error) {
        console.log(error)
        res.json({ message: "unexpected error in deletion" })
    }
}

export async function editCustomerDescriptionById(req, res) {
    const { id } = req.params;
    if (!id) return res.json({ message: "customer Id not provided" })
    const { customerDescription } = req.body
    if (customerDescription == null) return res.json({ message: "Please provide customer Description to update it" })
    const [result] = await pool.query('update customer set customerDescription = ? where customerId = ?', [customerDescription, id])
    if (result.affectedRows === 0) {
        return res.json({ message: "customer not found" });
    }

    return res.json({ message: "Updated successfully" });

}

