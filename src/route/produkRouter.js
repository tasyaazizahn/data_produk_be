const express = require("express");
const {
    getAllProduk,
    getProdukById,
    createProduk,
    updateProduk,
    deleteProduk,
} = require("../controller/produkController.js");

const { validateProduk } = require("../middleware/validation.js");

const router = express.Router();

router.get("/", getAllProduk);
router.get("/:id", getProdukById);
router.post("/", createProduk);
router.put("/:id",updateProduk);
router.delete("/:id", deleteProduk);

module.exports = router;