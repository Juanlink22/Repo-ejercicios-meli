package com.meli.workol.exceptions;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> manejarValidaciones(
            MethodArgumentNotValidException exception) {
        Map<String, String> errores = new LinkedHashMap<>();

        exception.getBindingResult().getFieldErrors().forEach(error ->
                errores.putIfAbsent(error.getField(), error.getDefaultMessage()));

        return ResponseEntity.badRequest().body(ErrorResponse.validation(errores));
    }

    @ExceptionHandler({ProductoNotFoundException.class, UsuarioNotFoundException.class})
    public ResponseEntity<ErrorResponse> manejarNoEncontrado(RuntimeException exception) {
        return responder(HttpStatus.NOT_FOUND, exception.getMessage());
    }

    @ExceptionHandler({ProductoDuplicadoException.class, UsuarioDuplicadoException.class,
            DataIntegrityViolationException.class})
    public ResponseEntity<ErrorResponse> manejarConflicto(RuntimeException exception) {
        String mensaje = exception instanceof DataIntegrityViolationException
                ? "La operación viola una restricción de integridad"
                : exception.getMessage();
        return responder(HttpStatus.CONFLICT, mensaje);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> manejarErrorInesperado(Exception exception) {
        return responder(HttpStatus.INTERNAL_SERVER_ERROR,
                "Ocurrió un error inesperado en el servidor");
    }

    private ResponseEntity<ErrorResponse> responder(HttpStatus status, String mensaje) {
        return ResponseEntity.status(status).body(ErrorResponse.of(status, mensaje));
    }
}
