package com.meli.workol.repositories;

import com.meli.workol.model.Producto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    Page<Producto> findByCategoria(String categoria, Pageable pageable);

    boolean existsByNombreIgnoreCaseAndCategoriaIgnoreCase(String nombre, String categoria);

    boolean existsByNombreIgnoreCaseAndCategoriaIgnoreCaseAndIdNot(
            String nombre, String categoria, Long id);
}
