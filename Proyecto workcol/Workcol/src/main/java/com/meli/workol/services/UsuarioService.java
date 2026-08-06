package com.meli.workol.services;

import com.meli.workol.dto.UsuarioRequestDTO;
import com.meli.workol.dto.UsuarioResponseDTO;
import com.meli.workol.exceptions.UsuarioDuplicadoException;
import com.meli.workol.exceptions.UsuarioNotFoundException;
import com.meli.workol.model.Usuario;
import com.meli.workol.repositories.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<UsuarioResponseDTO> findAll() {
        return usuarioRepository.findAll().stream()
                .map(UsuarioResponseDTO::desdeUsuario)
                .toList();
    }

    @Transactional
    public UsuarioResponseDTO save(UsuarioRequestDTO request) {
        if (usuarioRepository.existsByNombreIgnoreCase(request.nombre())) {
            throw new UsuarioDuplicadoException(request.nombre());
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.nombre());
        return UsuarioResponseDTO.desdeUsuario(usuarioRepository.save(usuario));
    }

    @Transactional(readOnly = true)
    public UsuarioResponseDTO findById(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new UsuarioNotFoundException(id));
        return UsuarioResponseDTO.desdeUsuario(usuario);
    }
}
