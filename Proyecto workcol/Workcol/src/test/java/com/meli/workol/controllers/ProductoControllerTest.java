package com.meli.workol.controllers;

import com.meli.workol.dto.ProductoRequestDTO;
import com.meli.workol.model.Producto;
import com.meli.workol.repositories.ProductoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import java.math.BigDecimal;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductoControllerTest {

    private static final long PRODUCTO_ID_INEXISTENTE = 999L;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProductoRepository productoRepository;

    @BeforeEach
    void limpiarBaseDeDatos() {
        productoRepository.deleteAll();
    }

    @Test
    void listarProductosDevuelveLosProductosGuardados() throws Exception {
        Producto producto = new Producto();
        producto.setNombre("Teclado");
        producto.setCategoria("Tecnologia");
        producto.setPrecio(new BigDecimal("80000.00"));
        productoRepository.save(producto);

        mockMvc.perform(get("/api/productos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].nombre", is("Teclado")));
    }

    @Test
    void crearProductoValidoDevuelve201() throws Exception {
        ProductoRequestDTO request = new ProductoRequestDTO(
                "Mouse",
                "Tecnologia",
                new BigDecimal("45000")
        );

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(header().string(
                        "Location",
                        containsString("/api/productos/")
                ))
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.nombre", is("Mouse")));

    }

    @Test
    void crearProductoConPrecioNegativoDevuelve400() throws Exception {
        ProductoRequestDTO request = new ProductoRequestDTO(
                "Mouse",
                "Tecnologia",
                new BigDecimal("-1")
        );

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errores.precio", is("El precio debe ser mayor que cero")));
    }

    @Test
    void crearProductoConMasDeDosDecimalesDevuelve400() throws Exception {
        ProductoRequestDTO request = new ProductoRequestDTO(
                "Mouse",
                "Tecnologia",
                new BigDecimal("45000.123")
        );

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errores.precio", is(
                        "El precio debe tener máximo 10 enteros y 2 decimales")));
    }

    @Test
    void buscarProductoInexistenteDevuelve404ConErrorEstructurado() throws Exception {
        mockMvc.perform(get(
                        "/api/productos/{id}",
                        PRODUCTO_ID_INEXISTENTE
                ))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status", is(404)))
                .andExpect(jsonPath(
                        "$.message",
                        is("No se encontró el producto con id "
                                + PRODUCTO_ID_INEXISTENTE)
                ));
    }

    @Test
    void crearProductoDuplicadoDevuelve409() throws Exception {
        ProductoRequestDTO request = new ProductoRequestDTO(
                "Mouse",
                "Tecnologia",
                new BigDecimal("45000")
        );

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status", is(409)));
    }

    @Test
    void actualizarProductoDevuelveProductoActualizado() throws Exception {
        // Arrange: dejamos un producto existente y preparamos los nuevos datos.
        Producto producto = guardarProducto("Teclado", "Tecnologia", "80000");
        ProductoRequestDTO request = new ProductoRequestDTO(
                "Teclado mecanico",
                "Tecnologia",
                new BigDecimal("120000")
        );

        // Act + Assert: ejecutamos PUT y comprobamos la respuesta HTTP y el DTO.
        mockMvc.perform(put("/api/productos/{id}", producto.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(producto.getId().intValue())))
                .andExpect(jsonPath("$.nombre", is("Teclado mecanico")))
                .andExpect(jsonPath("$.categoria", is("Tecnologia")));

        // Assert adicional: confirmamos que el precio se persistió en la base H2.
        Producto productoActualizado = productoRepository.findById(producto.getId()).orElseThrow();
        assertEquals(0, productoActualizado.getPrecio().compareTo(new BigDecimal("120000")));
    }

    @Test
    void eliminarProductoDevuelve204YEliminaElRegistro() throws Exception {
        // Arrange: guardamos un producto para poder eliminarlo.
        Producto producto = guardarProducto("Mouse", "Tecnologia", "45000");

        // Act + Assert: DELETE correcto devuelve 204 No Content.
        mockMvc.perform(delete("/api/productos/{id}", producto.getId()))
                .andExpect(status().isNoContent());

        // Assert adicional: el registro ya no existe.
        assertFalse(productoRepository.existsById(producto.getId()));
    }

    @Test
    void listarProductosPaginadosRespetaElTamanoDePagina() throws Exception {
        // Arrange: tres productos y una página que solo puede mostrar dos.
        guardarProducto("Teclado", "Tecnologia", "80000");
        guardarProducto("Mouse", "Tecnologia", "45000");
        guardarProducto("Silla", "Hogar", "200000");

        // Act + Assert: comprobamos content, totalElements y totalPages.
        mockMvc.perform(get("/api/productos/pagina")
                        .param("page", "0")
                        .param("size", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)))
                .andExpect(jsonPath("$.totalElements", is(3)))
                .andExpect(jsonPath("$.totalPages", is(2)));
    }

    @Test
    void listarProductosPaginadosFiltraPorCategoria() throws Exception {
        // Arrange: dos productos de Tecnologia y uno de Hogar.
        guardarProducto("Teclado", "Tecnologia", "80000");
        guardarProducto("Mouse", "Tecnologia", "45000");
        guardarProducto("Silla", "Hogar", "200000");

        // Act + Assert: solo deben regresar los productos de Tecnologia.
        mockMvc.perform(get("/api/productos/pagina")
                        .param("categoria", "Tecnologia")
                        .param("page", "0")
                        .param("size", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)))
                .andExpect(jsonPath("$.content[*].categoria", everyItem(is("Tecnologia"))))
                .andExpect(jsonPath("$.totalElements", is(2)))
                .andExpect(jsonPath("$.totalPages", is(1)));
    }

    private Producto guardarProducto(String nombre, String categoria, String precio) {
        Producto producto = new Producto();
        producto.setNombre(nombre);
        producto.setCategoria(categoria);
        producto.setPrecio(new BigDecimal(precio));
        return productoRepository.save(producto);
    }
}
