package com.meli.workol.dto;

import com.meli.workol.model.Producto;

import java.math.BigDecimal;

public record ProductoResponseDTO(
        Long id,
        String nombre,
        String categoria,
        BigDecimal precio
) {
    public static ProductoResponseDTO desdeProducto(Producto producto) {
        return new ProductoResponseDTO(
                producto.getId(),
                producto.getNombre(),
                producto.getCategoria(),
                producto.getPrecio());
    }
}
