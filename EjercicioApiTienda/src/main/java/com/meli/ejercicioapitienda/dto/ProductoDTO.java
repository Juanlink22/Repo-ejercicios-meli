package com.meli.ejercicioapitienda.dto;

import com.meli.ejercicioapitienda.model.Producto;

public class ProductoDTO {

    private long id;
    private String nombre;
    private double precio;

    public ProductoDTO(long id, String nombre, double precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    public static ProductoDTO desdeProducto(Producto producto) {
        return new ProductoDTO(producto.getId(), producto.getNombre(), producto.getPrecio());
    }

    public long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public double getPrecio() {
        return precio;
    }
}
