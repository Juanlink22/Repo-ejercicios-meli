package com.meli.workol.services;

import com.meli.workol.dto.ProductoRequestDTO;
import com.meli.workol.dto.ProductoResponseDTO;
import com.meli.workol.exceptions.ProductoDuplicadoException;
import com.meli.workol.exceptions.ProductoNotFoundException;
import com.meli.workol.model.Producto;
import com.meli.workol.repositories.ProductoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    @Transactional(readOnly = true)
    public List<ProductoResponseDTO> listarTodos() {
        return productoRepository.findAll().stream()
                .map(ProductoResponseDTO::desdeProducto)
                .toList();
    }

    @Transactional(readOnly = true)
    public Page<ProductoResponseDTO> listar(String categoria, Pageable pageable) {
        Page<Producto> productos = categoria == null || categoria.isBlank()
                ? productoRepository.findAll(pageable)
                : productoRepository.findByCategoria(categoria, pageable);

        return productos.map(ProductoResponseDTO::desdeProducto);
    }

    @Transactional(readOnly = true)
    public ProductoResponseDTO buscarPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ProductoNotFoundException(id));
        return ProductoResponseDTO.desdeProducto(producto);
    }

    @Transactional
    public ProductoResponseDTO crear(ProductoRequestDTO request) {
        validarDuplicado(request.nombre(), request.categoria(), null);

        Producto producto = new Producto();
        copiarDatos(request, producto);
        return ProductoResponseDTO.desdeProducto(productoRepository.save(producto));
    }

    @Transactional
    public ProductoResponseDTO actualizar(Long id, ProductoRequestDTO request) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ProductoNotFoundException(id));

        validarDuplicado(request.nombre(), request.categoria(), id);
        copiarDatos(request, producto);
        return ProductoResponseDTO.desdeProducto(productoRepository.save(producto));
    }

    @Transactional
    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new ProductoNotFoundException(id);
        }

        productoRepository.deleteById(id);
    }

    private void copiarDatos(ProductoRequestDTO request, Producto producto) {
        producto.setNombre(request.nombre());
        producto.setCategoria(request.categoria());
        producto.setPrecio(request.precio());
    }

    private void validarDuplicado(String nombre, String categoria, Long id) {
        boolean existe = id == null
                ? productoRepository.existsByNombreIgnoreCaseAndCategoriaIgnoreCase(nombre, categoria)
                : productoRepository.existsByNombreIgnoreCaseAndCategoriaIgnoreCaseAndIdNot(nombre, categoria, id);

        if (existe) {
            throw new ProductoDuplicadoException(nombre, categoria);
        }
    }
}
