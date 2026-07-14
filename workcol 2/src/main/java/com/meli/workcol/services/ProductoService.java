package com.meli.workcol.services;

import com.meli.workcol.model.Producto;
import com.meli.workcol.repositories.ProductoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private List<String> datos = new ArrayList<>(); // List.of("Productos")

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public Page<Producto> listar(String categoria, Pageable pageable) {
        if ( categoria == null )
            return this.productoRepository.findAll(pageable);
        return this.productoRepository.findByCategoria(categoria, pageable);
    }

    public String buscarPorId(Long id) {
        if ( id > datos.size()){
            return null;
        }
        return datos.get(id.intValue() -1);
    }

    public int crear(String nombre) {
        datos.add(nombre);
        return datos.size() -1;
    }
}
