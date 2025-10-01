const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Todo");  
const app = express();
app.use(express.json());

//  1. Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

//  2. Basic route to test server
app.get("/", (req, res) => {
    res.send("Server is running...");
});

//  3. Paste your CRUD routes HERE 

// ➤ CREATE Product
app.post("/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ➤ READ All Products
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ➤ READ Product by ID
app.get("/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: "Invalid product ID" });
    }
});

// ➤ UPDATE Product by ID
app.put("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ➤ DELETE Product by ID
app.delete("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.listen(3000, () => {
    console.log("Server started on port 3000");
});
