const express = require("express");
const cors = require("cors");

const pool = require("./db/connection");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "Quick TwinSpark API funcionando"
    });
});

app.get("/api/productos", async (req, res) => {
    try {
        const { categoria } = req.query;

        let sql = "SELECT * FROM productos";
        let valores = [];

        if (categoria) {
            sql += " WHERE categoria = ?";
            valores.push(categoria);
        }

        sql += " ORDER BY id ASC";

        const [productos] = await pool.query(sql, valores);

        res.json(productos);

    } catch (error) {
        console.error("Error al obtener productos:", error);

        res.status(500).json({
            error: "Error al obtener los productos"
        });
    }
});

app.get("/api/categorias", async (req, res) => {
    try {
        const [categorias] = await pool.query(
            "SELECT DISTINCT categoria FROM productos ORDER BY categoria ASC"
        );

        res.json(categorias);

    } catch (error) {
        console.error("Error al obtener categorías:", error);

        res.status(500).json({
            error: "Error al obtener las categorías"
        });
    }
});

const PORT = 3000;

// Datos para el dashboard
app.get("/api/dashboard", async (req, res) => {
    try {
        // Total de productos
        const [totalResult] = await pool.query(
            "SELECT COUNT(*) AS total_productos FROM productos"
        );

        // Precio promedio
        const [promedioResult] = await pool.query(
            "SELECT AVG(precio) AS precio_promedio FROM productos"
        );

        // Stock total
        const [stockResult] = await pool.query(
            "SELECT SUM(stock) AS stock_total FROM productos"
        );

        // Producto más económico
        const [baratoResult] = await pool.query(
            "SELECT * FROM productos ORDER BY precio ASC LIMIT 1"
        );

        // Producto más costoso
        const [caroResult] = await pool.query(
            "SELECT * FROM productos ORDER BY precio DESC LIMIT 1"
        );

        // 3 productos más económicos
        const [tresEconomicos] = await pool.query(
            "SELECT * FROM productos ORDER BY precio ASC LIMIT 3"
        );

        // 5 productos más vendidos
        const [cincoVendidos] = await pool.query(
            "SELECT * FROM productos ORDER BY unidades_vendidas DESC LIMIT 5"
        );

        res.json({
            total_productos: totalResult[0].total_productos,
            precio_promedio: Number(promedioResult[0].precio_promedio),
            stock_total: stockResult[0].stock_total,
            producto_mas_economico: baratoResult[0],
            producto_mas_costoso: caroResult[0],
            tres_mas_economicos: tresEconomicos,
            cinco_mas_vendidos: cincoVendidos
        });

    } catch (error) {
        console.error("Error al obtener datos del dashboard:", error);

        res.status(500).json({
            error: "Error al obtener los datos del dashboard"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});