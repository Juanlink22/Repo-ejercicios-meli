package com.meli.workol.controllers;

import com.meli.workol.dto.UsuarioRequestDTO;
import com.meli.workol.dto.UsuarioResponseDTO;
import com.meli.workol.services.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public ResponseEntity<List<UsuarioResponseDTO>> findAll() {
        return ResponseEntity.ok(usuarioService.findAll());
    }

    @PostMapping
    public ResponseEntity<UsuarioResponseDTO> save(
            @Valid @RequestBody UsuarioRequestDTO request) {
        UsuarioResponseDTO usuarioGuardado = usuarioService.save(request);
        URI uri = URI.create("/api/usuarios/" + usuarioGuardado.id());
        return ResponseEntity.created(uri).body(usuarioGuardado);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> findById(@PathVariable Long id) {
        return ResponseEntity.ok(usuarioService.findById(id));
    }
}
