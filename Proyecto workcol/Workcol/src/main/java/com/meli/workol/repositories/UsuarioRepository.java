package com.meli.workol.repositories;

import com.meli.workol.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    boolean existsByNombreIgnoreCase(String nombre);
}
