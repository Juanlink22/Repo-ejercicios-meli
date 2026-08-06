package com.meli.workol.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UsuarioRequestDTO(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(min = 2, max = 100,
                message = "El nombre debe tener entre 2 y 100 caracteres")
        String nombre
) {
}
