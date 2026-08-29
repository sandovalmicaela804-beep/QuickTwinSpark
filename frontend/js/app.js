
// =========================================================
// QUICKTWINSPARK
// LÓGICA DEL FRONTEND
// =========================================================


// =========================================================
// DATOS TEMPORALES DE PRODUCTOS
// =========================================================
//
// Estos datos son provisionales.
// Más adelante serán reemplazados por los datos
// obtenidos desde el Backend Node.js + MySQL.
//
const products = [
    {
        id: 1,
        name: "Arroz",
        category: "Alimentos",
        price: 12.50,
        stock: 40,
        sold: 120
    },
    {
        id: 2,
        name: "Aceite",
        category: "Alimentos",
        price: 18.00,
        stock: 30,
        sold: 95
    },
    {
        id: 3,
        name: "Leche",
        category: "Lácteos",
        price: 7.50,
        stock: 50,
        sold: 150
    },

    {
        id: 4,
        name: "Pan",
        category: "Panadería",
        price: 5.00,
        stock: 60,
        sold: 200
    },

    {
        id: 5,
        name: "Café",
        category: "Bebidas",
        price: 25.00,
        stock: 20,
        sold: 80
    }

];

// =========================================================
// MOSTRAR PRODUCTOS EN LA TABLA
// =========================================================
function displayProducts() {
    // Obtener el cuerpo de la tabla
    const productsBody =
        document.getElementById("productsBody");
    // Limpiar contenido anterior
    productsBody.innerHTML = "";
    // Recorrer todos los productos
    products.forEach(product => {
        // Crear una fila
        const row =
            document.createElement("tr");
        // Crear las columnas
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>
                Bs ${product.price.toFixed(2)}
            </td>
            <td>${product.stock}</td>
            <td>${product.sold}</td>

        `;
        // Agregar la fila a la tabla
        productsBody.appendChild(row);
    });
}
// =========================================================
// ACTUALIZAR DASHBOARD
// =========================================================
function updateDashboard() {
    // -----------------------------------------------------
    // TOTAL DE PRODUCTOS
    // -----------------------------------------------------
    const totalProducts =
        products.length;
    // -----------------------------------------------------
    // PRECIO PROMEDIO
    // -----------------------------------------------------
    const averagePrice =
        products.reduce(
            (sum, product) =>
                sum + product.price,
            0
        ) / totalProducts;
    // -----------------------------------------------------
    // PRODUCTO MÁS ECONÓMICO
    // -----------------------------------------------------
    const cheapest =
        products.reduce(
            (min, product) =>
                product.price < min.price
                    ? product
                    : min
        );
    // -----------------------------------------------------
    // PRODUCTO MÁS COSTOSO
    // -----------------------------------------------------
    const mostExpensive =
        products.reduce(
            (max, product) =>
                product.price > max.price
                    ? product
                    : max
        );
    // -----------------------------------------------------
    // STOCK TOTAL
    // -----------------------------------------------------
    const totalStock =
        products.reduce(
            (sum, product) =>
                sum + product.stock,
            0
        );
    // -----------------------------------------------------
    // MOSTRAR RESULTADOS EN EL HTML
    // -----------------------------------------------------
    document.getElementById(
        "totalProducts"
    ).textContent =
        totalProducts;
    document.getElementById(
        "averagePrice"
    ).textContent =
        `Bs ${averagePrice.toFixed(2)}`;
    document.getElementById(
        "cheapestProduct"
    ).textContent =
        cheapest.name;
    document.getElementById(
        "mostExpensiveProduct"
    ).textContent =
        mostExpensive.name;
    document.getElementById(
        "totalStock"
    ).textContent =
        totalStock;
    // =====================================================
    // 3 PRODUCTOS MÁS ECONÓMICOS
    // =====================================================
    const cheapestProducts =
        [...products]
            .sort(
                (a, b) =>
                    a.price - b.price
            )
            .slice(0, 3);
    const cheapestList =
        document.getElementById(
            "cheapestProducts"
        );
    cheapestList.innerHTML = "";
    cheapestProducts.forEach(product => {
        const li =
            document.createElement("li");
        li.textContent =
            `${product.name} — Bs ${product.price.toFixed(2)}`;

        cheapestList.appendChild(li);
    });
    // =====================================================
    // 5 PRODUCTOS MÁS VENDIDOS
    // =====================================================
    const bestSellingProducts =

        [...products]

            .sort(
                (a, b) =>
                    b.sold - a.sold
            )

            .slice(0, 5);
    const bestSellingList =
        document.getElementById(
            "bestSellingProducts"
        );
    bestSellingList.innerHTML = "";
    bestSellingProducts.forEach(product => {
        const li =
            document.createElement("li");
        li.textContent =
            `${product.name} — ${product.sold} vendidos`;
        bestSellingList.appendChild(li);
    });
}
// =========================================================
// INICIAR APLICACIÓN
// =========================================================
function initializeApp() {
    displayProducts();
    updateDashboard();
}
// Ejecutar aplicación
initializeApp();
