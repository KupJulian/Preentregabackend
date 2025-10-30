import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager("src/data/products.json");

router.get("/", async (req, res) => {
    res.json(await productManager.getProducts());
});

router.get("/:pid", async (req, res) => {
    const pid = parseInt(req.params.pid);
    const product = await productManager.getProductById(pid);
    if (!product) return res.status(404).send("Producto no encontrado");
    res.json(product);
});

router.post("/", async (req, res) => {
    const { title, description, code, price, status, stock, category, thumbnails } = req.body;
    if (!title || !description || !code || !price || !stock || !category)
        return res.status(400).send("Faltan campos obligatorios");

    const newProduct = await productManager.addProduct({
        title,
        description,
        code,
        price,
        status: status ?? true,
        stock,
        category,
        thumbnails: thumbnails || []
    });

    res.status(201).json(newProduct);
});

router.put("/:pid", async (req, res) => {
    const pid = parseInt(req.params.pid);
    const updated = await productManager.updateProduct(pid, req.body);
    if (!updated) return res.status(404).send("Producto no encontrado");
    res.json(updated);
});

router.delete("/:pid", async (req, res) => {
    const pid = parseInt(req.params.pid);
    await productManager.deleteProduct(pid);
    res.send("Producto eliminado");
});

export default router;
