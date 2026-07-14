package com.meli.workcol.controller;

import com.meli.workcol.model.Producto;
import com.meli.workcol.services.ProductoService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService productoService;

    public ProductoController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @GetMapping
    public Page<Producto> listarProductos(
            @RequestParam(required = false) String categoria,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return this.productoService.listar(categoria, PageRequest.of(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<String> buscar(@PathVariable Long id){
        String producto = this.productoService.buscarPorId(id);

        return producto != null
                ? ResponseEntity.ok(producto)
                : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<String> crear(@RequestBody String nombre){
        int id = this.productoService.crear(nombre);
        URI uri = URI.create("/api/productos/" + id);
        return ResponseEntity.created(uri).body(id + " - " + nombre);

    }

}
