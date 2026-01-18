import express from 'express'
import Product from '../models/Product.js'

const router = express.Router()

//маршрут для получения товаров из корзины

router.get('/api/cart', async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: 'ошибка сервера', error })
  }
})
router.post('/api/cart', async (req, res) => {
  try {
    const { name, quantity, price } = req.body
    const newProduct = await Product.create({ name, quantity, price })
    res.status(201).json(newProduct)
  } catch (error) {
    res.status(400).json({ message: 'Ошибка при добавлении товара', error })
  }
})
router.put('/api/cart/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { name, quantity, price } = req.body
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, quantity, price },
      { new: true, runValidators: true }
    )
    if (!updatedProduct) {
      res.status(404).json({ message: 'Product not found' })
    }
    res.status(200).json(updatedProduct)
  } catch (error) {
    res.status(500).json({ message: 'Ошибка при добавлении продукта', error })
  }
})
router.delete('/api/cart/:id', async (req, res) => {
  try {
    const { id } = req.params
    if (id.length !== 24) {
      return res.status(400).json({ message: 'InvalidId' })
    }
    const deleteProduct = await Product.findByIdAndDelete(id)
    if (!deleteProduct) {
      return res.status(404).json({ message: 'product not found' })
    }
    res.status(200).json({ message: 'Product deleted' })
  } catch (error) {
    res.status(500).json({ message: 'error deleting product', error })
  }
})

export default router
