-- Paso 1: Crear tablas
Create database Ejercicio1;

use Ejercicio1;

CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE pedidos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id)
);

-- Paso 2: Insertar datos
INSERT INTO clientes (nombre) VALUES
('Ana'),
('Juan'),
('María');

INSERT INTO pedidos (id_cliente, total) VALUES
(1, 120.50),
(1, 90.00),
(2, 50.00),
(2, 180.00),
(3, 250.00);

-- Consultar datos
SELECT * FROM clientes;
SELECT * FROM pedidos;

-- Paso 3: INNER JOIN y filtro por total > 100
SELECT c.nombre, p.id AS pedido_id, p.total
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
WHERE p.total > 100;

-- Paso 4: Total gastado por cliente
SELECT c.nombre, SUM(p.total) AS total_gastado
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
GROUP BY c.id, c.nombre
HAVING SUM(p.total) > 200;

-- Bonus: índice
CREATE INDEX idx_pedidos_id_cliente ON pedidos(id_cliente);


SHOW INDEX FROM pedidos;


CREATE TABLE `pedidos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_cliente` int NOT NULL,
  `total` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_pedidos_id_cliente` (`id_cliente`),
  CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

