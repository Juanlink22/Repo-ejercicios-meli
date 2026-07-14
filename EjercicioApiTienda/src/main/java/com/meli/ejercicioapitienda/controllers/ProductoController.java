package com.meli.ejercicioapitienda.controllers;

import com.meli.ejercicioapitienda.dto.ProductoDTO;
import com.meli.ejercicioapitienda.model.Producto;
import com.meli.ejercicioapitienda.services.ProductoService;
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
    public List<ProductoDTO> listaProductos() {
        return this.productoService.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductoDTO> buscar(@PathVariable Long id) {
        return this.productoService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/buscar")
    public List<ProductoDTO> buscarPorNombre(@RequestParam String nombre) {
        return this.productoService.buscarPorNombre(nombre);
    }

    @PostMapping
    public ResponseEntity<ProductoDTO> crear(@RequestBody Producto producto) {
        if (producto.getPrecio() < 0) {
            return ResponseEntity.badRequest().build();
        }

        ProductoDTO productoCreado = this.productoService.crear(producto);
        URI uri = URI.create("/api/productos/" + productoCreado.getId());
        return ResponseEntity.created(uri).body(productoCreado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return this.productoService.eliminar(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductoDTO> actualizar(@PathVariable Long id, @RequestBody Producto producto) {
        if (producto.getPrecio() < 0) {
            return ResponseEntity.badRequest().build();
        }

        return this.productoService.actualizar(id, producto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
