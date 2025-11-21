const express = require("express");
const cors = require("cors");
const produkRoute = require("./route/produkRouter.js");
const PORT = 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use((err, req, res, next) => {
    console.error("Error:", err);
    res.status(err.status || 500).json({
        error: err.message || "Terjadi kesalahan di server",
    });
});

app.use("/produk", produkRoute);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));