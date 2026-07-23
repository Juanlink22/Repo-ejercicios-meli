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

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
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
}
