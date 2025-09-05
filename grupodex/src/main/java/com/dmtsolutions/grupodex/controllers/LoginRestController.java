package com.dmtsolutions.grupodex.controllers;

import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpServletResponse;
import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api")
public class LoginRestController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request, HttpSession session, HttpServletResponse response) {
        // 🔹 Evitar cacheo
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1
        response.setHeader("Pragma", "no-cache"); // HTTP 1.0
        response.setDateHeader("Expires", 0); // Proxies

        Optional<Usuario> usuarioOpt = usuarioRepository.findByMatricula(request.getMatricula());

        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(401).body("Usuario no registrado");
        }

        Usuario usuario = usuarioOpt.get();

        // Comparar contraseña (si está en texto plano)
        if (!usuario.getContrasena().equals(request.getPassword())) {
            return ResponseEntity.status(401).body("Contraseña incorrecta");
        }

        // 🔹 Guardar sesión
        session.setAttribute("usuarioMatricula", usuario.getMatricula());

        return ResponseEntity.ok("Login exitoso");
    }

    public static class LoginRequest {
        private String matricula;
        private String password;

        public String getMatricula() { return matricula; }
        public void setMatricula(String matricula) { this.matricula = matricula; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
}
