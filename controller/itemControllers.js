import { pool } from '../config/dbConnect.js';


export async function createItem(req, res) {
    let { itemDescription, itemQuantity } = req.body
    if (!itemDescription || itemQuantity == null) {
        return res.status(400).json({ message: "Invalid input" });
    }
    try {
        let [result] = await pool.query('insert into item (itemDescription,itemQuantity) values (?,?)', [itemDescription, itemQuantity])
        res.json({
            itemId: result.insertId,
            itemDescription,
            itemQuantity
        })
    } catch (error) {
        console.log(error)
        res.json({ message: "error in inserting item" })
    }
}

export async function getAllItems(req, res) {

    const [result] = await pool.query("select itemId,itemDescription,itemQuantity from item order by itemId asc")
    console.log(result);
    res.json(result)

}

export async function getItemById(req, res) {
    const { id } = req.params
    const [result] = await pool.query("select itemId,itemDescription,itemQuantity from item where itemId = ?", [id]);

    let response = result[0] || null;;
    res.json(response)
}

export async function deleteItemById(req, res) {

    const { id } = req.params

    try {
        const [result] = await pool.query("delete from item where itemId = ? ", [id])
        if (result.affectedRows) return res.json({ message: "Deletion Successfully" })
        else return res.json({ message: "Invalid Id or item dose not  exist" })
    } catch (error) {
        console.log(error)
        res.json({ message: "Deletion Failed" })
    }

}

export async function patchById(req, res) {
    const { id } = req.params;
    let validFields = ['itemDescription', 'itemQuantity']
    let fieldUpdates = []
    let fieldValues = []
    for (let i of validFields) {
        if (i in req.body) {
            fieldUpdates.push(`${i} = ?`)
            fieldValues.push(req.body[i])
        }
    }
    if (fieldUpdates.length === 0) return res.json({ message: "No updates Provided" })
    fieldValues.push(id)

    try {
        const [result] = await pool.query(`update item set ${fieldUpdates.join(', ')} where itemId = ? `, fieldValues)

        if (result.affectedRows > 0) return res.json({ message: "Updated" })
        else return res.json({ message: "Nothing was updated" })

    } catch (error) {
        console.log(error)
        res.json({ message: "unexpected error" })
    }

}

export async function putById(req, res) {

    let { id } = req.params
    let { itemDescription, itemQuantity } = req.body

    if (itemDescription == null || itemQuantity == null) return res.json({ message: "please provide full information or use patch route" })

    let [result] = await pool.query('update item set  itemDescription = ?,itemQuantity = ? where itemId = ?', [itemDescription, itemQuantity, id])

    if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Item not found" });
    }

    return res.json({ message: "Updated successfully" });

}