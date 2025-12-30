import { query } from '../db/dbclient.js'

export const createProduct = async (req, res) => {
  try {
    const { productname, quantity, price } = req.body

    await query(
      'INSERT INTO products (productname, quantity, price) VALUES ($1, $2, $3)',
      [productname, quantity, price]
    )

    res.status(201).json({
      message: 'Product added successfully!',
      body: {
        product: { productname, quantity, price },
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Internal server error' })
  }
}
