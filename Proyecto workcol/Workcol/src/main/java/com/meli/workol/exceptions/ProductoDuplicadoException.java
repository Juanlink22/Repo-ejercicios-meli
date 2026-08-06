package com.meli.workol.exceptions;

public class ProductoDuplicadoException extends RuntimeException {
    public ProductoDuplicadoException(String nombre, String categoria) {
        super("Ya existe un producto llamado '" + nombre + "' en la categoría '" + categoria + "'");
    }
}
