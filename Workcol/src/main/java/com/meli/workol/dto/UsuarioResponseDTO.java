package com.meli.workol.dto;

import com.meli.workol.model.Usuario;

public record UsuarioResponseDTO(Long id, String nombre) {
    public static UsuarioResponseDTO desdeUsuario(Usuario usuario) {
        return new UsuarioResponseDTO(usuario.getId(), usuario.getNombre());
    }
}
