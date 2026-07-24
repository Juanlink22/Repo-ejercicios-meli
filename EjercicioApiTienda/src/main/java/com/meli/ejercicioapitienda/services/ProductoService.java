package com.meli.ejercicioapitienda.services;

import com.meli.ejercicioapitienda.dto.ProductoDTO;
import com.meli.ejercicioapitienda.model.Producto;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class ProductoService {

    private final List<Producto> productos = new ArrayList<>();
    private long siguienteId = 6L;


    public ProductoService() {
        productos.add(new Producto("Producto 1", 1L, 10000));
        productos.add(new Producto("Producto 2", 2L, 10000));
        productos.add(new Producto("Producto 3", 3L, 20000));
        productos.add(new Producto("Producto 4", 4L, 45000));
        productos.add(new Producto("Producto 5", 5L, 50000));
    }

    public List<ProductoDTO> listar() {
        return productos.stream()
                .map(ProductoDTO::desdeProducto)
                .toList();
    }

    public Optional<ProductoDTO> buscarPorId(Long id) {
        for (Producto producto : productos) {
            if (Objects.equals(producto.getId(), id)) {
                return Optional.of(ProductoDTO.desdeProducto(producto));
            }
        }

        return Optional.empty();
    }

    public List<ProductoDTO> buscarPorNombre(String nombre) {
        return productos.stream()
                .filter(producto -> producto.getNombre().toLowerCase().contains(nombre.toLowerCase()))
                .map(ProductoDTO::desdeProducto)
                .toList();
    }

    public ProductoDTO crear(Producto producto) {
        producto.setId(siguienteId);
        siguienteId++;
        productos.add(producto);
        return ProductoDTO.desdeProducto(producto);
    }


    public boolean eliminar(Long id) {
        return productos.removeIf(producto -> Objects.equals(producto.getId(), id));
    }

    public Optional<ProductoDTO> actualizar(Long id, Producto productoActualizado) {
        for (Producto producto : productos) {
            if (Objects.equals(producto.getId(), id)) {
                producto.setNombre(productoActualizado.getNombre());
                producto.setPrecio(productoActualizado.getPrecio());
                return Optional.of(ProductoDTO.desdeProducto(producto));
            }
        }

        return Optional.empty();
    }
}
