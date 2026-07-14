package com.meli.ejercicioapitienda.model;

public class Producto {

    private long id;
    private String nombre;
    private double precio;

    public Producto() {
    }

    public Producto(String nombre, long id, double precio) {
        this.nombre = nombre;
        this.id = id;
        this.precio = precio;
    }


    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }


}
