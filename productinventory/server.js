const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect to Atlas (inventoryDB)
mongoose.connect('mongodb+srv://sanskritipandey2692_db_user:JaPc0yZkVA4SEWOF@cluster0.ui5ohpk.mongodb.net/inventoryDB?retryWrites=true&w=majority')
  .then(() => console.log('Connected to inventoryDB'))
  .catch(err => console.log(err));

// Model
const Product = mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true }
}), 'products');

// 1. CREATE
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. READ ALL
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
});

// 3. UPDATE
app.put('/products/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id, 
      { $set: req.body }, 
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. DELETE
app.delete('/products/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.status(200).json({ message: 'Deleted', deleted });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));