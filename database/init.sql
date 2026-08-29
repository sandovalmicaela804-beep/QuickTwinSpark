CREATE DATABASE IF NOT EXISTS quick_twinspark;
USE quick_twinspark;

CREATE TABLE IF NOT EXISTS productos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    unidades_vendidas INT NOT NULL
);

INSERT INTO productos
(nombre, categoria, precio, stock, unidades_vendidas)
VALUES
('Laptop Lenovo IdeaPad', 'Tecnologia', 799.99, 15, 42),
('Mouse inalambrico Logitech', 'Accesorios', 24.99, 50, 85),
('Teclado mecanico Redragon', 'Accesorios', 59.99, 30, 67),
('Monitor Samsung 24 pulgadas', 'Tecnologia', 189.99, 12, 31),
('Audifonos JBL', 'Audio', 79.99, 25, 54),
('Parlante portatil Sony', 'Audio', 99.99, 18, 38),
('Webcam Logitech HD', 'Accesorios', 49.99, 22, 46),
('Memoria USB 64GB', 'Almacenamiento', 12.99, 80, 120),
('Disco SSD 500GB', 'Almacenamiento', 54.99, 35, 73),
('Disco duro externo 1TB', 'Almacenamiento', 69.99, 20, 61),
('Tablet Samsung Galaxy', 'Tecnologia', 299.99, 10, 28),
('Smartphone Xiaomi Redmi', 'Tecnologia', 249.99, 14, 52),
('Cargador USB-C', 'Accesorios', 18.99, 60, 95),
('Cable HDMI', 'Accesorios', 9.99, 100, 150),
('Hub USB', 'Accesorios', 29.99, 40, 72),
('Router WiFi TP-Link', 'Redes', 44.99, 25, 48),
('Cable Ethernet 5m', 'Redes', 7.99, 90, 135),
('Impresora HP DeskJet', 'Oficina', 129.99, 8, 24),
('Tinta para impresora', 'Oficina', 34.99, 30, 57),
('Silla de escritorio', 'Oficina', 159.99, 9, 19),
('Escritorio compacto', 'Oficina', 199.99, 7, 16),
('Lampara LED de escritorio', 'Oficina', 32.99, 35, 64),
('Calculadora cientifica', 'Oficina', 21.99, 45, 82),
('Mochila para laptop', 'Accesorios', 39.99, 28, 59),
('Soporte para laptop', 'Accesorios', 27.99, 32, 71),
('Smartwatch Amazfit', 'Wearables', 119.99, 16, 43),
('Banda inteligente Xiaomi', 'Wearables', 39.99, 24, 68),
('Camara de seguridad', 'Seguridad', 89.99, 13, 35),
('Regleta electrica', 'Accesorios', 22.99, 50, 91),
('Bateria externa 20000mAh', 'Accesorios', 45.99, 27, 76);