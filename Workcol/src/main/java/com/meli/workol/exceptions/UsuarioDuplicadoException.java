package com.meli.workol.exceptions;

public class UsuarioDuplicadoException extends RuntimeException {
    public UsuarioDuplicadoException(String nombre) {
        super("Ya existe un usuario llamado '" + nombre + "'");
    }
}
