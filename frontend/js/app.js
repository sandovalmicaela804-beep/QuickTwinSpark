// =========================================================
// TWINSpark
// LÓGICA DEL FRONTEND CONECTADA AL BACKEND
// =========================================================


// =========================================================
// OBTENER PRODUCTOS DESDE LA API
// =========================================================

async function loadProducts() {

    try {

        // Pedir los productos al Backend a través de Nginx
        const response = await fetch("/api/productos");

        // Comprobar si ocurrió algún error
        if (!response.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        // Convertir la respuesta a JSON
        const products = await response.json();

        // Mostrar productos en la tabla
        displayProducts(products);

        // Actualizar el dashboard
        updateDashboard(products);

    } catch (error) {

        console.error("Error:", error);

        alert("No se pudieron cargar los productos desde el servidor.");
    }
}


// =========================================================
// MOSTRAR PRODUCTOS EN LA TABLA
// =========================================================

function displayProducts(products) {

    const productsBody =
        document.getElementById("productsBody");

    // Limpiar contenido anterior
    productsBody.innerHTML = "";

    // Recorrer los productos obtenidos desde MySQL
    products.forEach(product => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.nombre}</td>
            <td>${product.categoria}</td>
            <td>Bs ${Number(product.precio).toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>${product.unidades_vendidas}</td>
        `;

        productsBody.appendChild(row);

    });
}


// =========================================================
// ACTUALIZAR DASHBOARD
// =========================================================

function updateDashboard(products) {

    // TOTAL DE PRODUCTOS
    const totalProducts = products.length;


    // PRECIO PROMEDIO
    const averagePrice =
        products.reduce(
            (sum, product) =>
                sum + Number(product.precio),
            0
        ) / totalProducts;


    // PRODUCTO MÁS ECONÓMICO
    const cheapest =
        products.reduce(
            (min, product) =>
                Number(product.precio) < Number(min.precio)
                    ? product
                    : min
        );


    // PRODUCTO MÁS COSTOSO
    const mostExpensive =
        products.reduce(
            (max, product) =>
                Number(product.precio) > Number(max.precio)
                    ? product
                    : max
        );


    // STOCK TOTAL
    const totalStock =
        products.reduce(
            (sum, product) =>
                sum + Number(product.stock),
            0
        );


    // MOSTRAR RESULTADOS
    document.getElementById(
        "totalProducts"
    ).textContent = totalProducts;


    document.getElementById(
        "averagePrice"
    ).textContent =
        `Bs ${averagePrice.toFixed(2)}`;


    document.getElementById(
        "cheapestProduct"
    ).textContent =
        cheapest.nombre;


    document.getElementById(
        "mostExpensiveProduct"
    ).textContent =
        mostExpensive.nombre;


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
                    Number(a.precio) - Number(b.precio)
            )
            .slice(0, 3);


    const cheapestList =
        document.getElementById(
            "cheapestProducts"
        );


    cheapestList.innerHTML = "";


    cheapestProducts.forEach(product => {

        const li = document.createElement("li");

        li.textContent =
            `${product.nombre} — Bs ${Number(product.precio).toFixed(2)}`;

        cheapestList.appendChild(li);

    });


    // =====================================================
    // 5 PRODUCTOS MÁS VENDIDOS
    // =====================================================

    const bestSellingProducts =
        [...products]
            .sort(
                (a, b) =>
                    Number(b.unidades_vendidas) -
                    Number(a.unidades_vendidas)
            )
            .slice(0, 5);


    const bestSellingList =
        document.getElementById(
            "bestSellingProducts"
        );


    bestSellingList.innerHTML = "";


    bestSellingProducts.forEach(product => {

        const li = document.createElement("li");

        li.textContent =
            `${product.nombre} — ${product.unidades_vendidas} vendidos`;

        bestSellingList.appendChild(li);

    });

}


// =========================================================
// INICIAR APLICACIÓN
// =========================================================

loadProducts();