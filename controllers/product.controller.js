import { readData, writeData } from "../utils/dataHelper.js";

const file = "./data.json";

export const getAllProducts = (req, res) => {
  try {
    const products = readData(file);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error reading data" });
  }
};

export const getProductById = (req, res) => {
  try {
    const products = readData(file);
    const product = products.find((p) => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product" });
  }
};

export const createProduct = (req, res) => {
  try {
    const products = readData(file);
    const newProduct = {
      id: products.length ? products[products.length - 1].id + 1 : 1,
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
    };
    products.push(newProduct);
    writeData(file, products);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Error adding product" });
  }
};

export const updateProduct = (req, res) => {
  try {
    const products = readData(file);
    const index = products.findIndex((p) => p.id === parseInt(req.params.id));
    if (index === -1)
      return res.status(404).json({ message: "Product not found" });

    products[index] = { ...products[index], ...req.body };
    writeData(file, products);
    res.json(products[index]);
  } catch (error) {
    res.status(500).json({ message: "Error updating product" });
  }
};

export const deleteProduct = (req, res) => {
  try {
    let products = readData(file);
    const index = products.findIndex((p) => p.id === parseInt(req.params.id));
    if (index === -1)
      return res.status(404).json({ message: "Product not found" });

    products.splice(index, 1);
    writeData(file, products);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
};
