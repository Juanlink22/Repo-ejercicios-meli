package com.meli.workcol.repositories;

import com.meli.workcol.model.Producto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {


    @Query(nativeQuery = true, value = "select * from productos")
    Page<Producto> findByCategoria(String pcategoria, Pageable pageable);

}
