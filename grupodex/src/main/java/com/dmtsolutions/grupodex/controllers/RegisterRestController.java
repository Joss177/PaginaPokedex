package com.dmtsolutions.grupodex.controllers;

import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api")
public class RegisterRestController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    private final String UPLOAD_DIR = "uploads"; // Carpeta donde guardaremos imágenes

    @PostMapping("/register")
    public String registerUsuario(
            @RequestParam String nombre,
            @RequestParam String matricula,
            @RequestParam String contrasena,
            @RequestParam(required = false) BigDecimal altura,
            @RequestParam(required = false) BigDecimal peso,
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) String habilidad,
            @RequestParam(required = false) String tipo,
            @RequestParam(required = false) String debilidad,
            @RequestParam Integer fuerza,
            @RequestParam Integer inteligencia,
            @RequestParam Integer velocidad,
            @RequestParam Integer ataque,
            @RequestParam(required = false) String frase_meme,
            @RequestParam(required = false) MultipartFile clase3D // La imagen
    ) {
        try {
            // Validaciones mínimas
            if (nombre == null || nombre.isBlank()) return "El nombre es obligatorio";
            if (matricula == null || matricula.isBlank()) return "La matrícula es obligatoria";
            if (contrasena == null || contrasena.isBlank()) return "La contraseña es obligatoria";

            Usuario usuario = new Usuario();
            usuario.setNombre(nombre);
            usuario.setMatricula(matricula);
            usuario.setContrasena(contrasena);
            usuario.setAltura(altura);
            usuario.setPeso(peso);
            usuario.setCategoria(categoria);
            usuario.setHabilidad(habilidad);
            usuario.setTipo(tipo);
            usuario.setDebilidad(debilidad);
            usuario.setFuerza(fuerza);
            usuario.setInteligencia(inteligencia);
            usuario.setVelocidad(velocidad);
            usuario.setAtaque(ataque);
            usuario.setFrase_meme(frase_meme);
            usuario.setRol(Usuario.Rol.usuario);
            usuario.setActivo(true);

            // Guardar la imagen si existe
            if (clase3D != null && !clase3D.isEmpty()) {
                File uploadDir = new File(UPLOAD_DIR);
                if (!uploadDir.exists()) uploadDir.mkdirs();

                String filename = System.currentTimeMillis() + "_" + clase3D.getOriginalFilename();
                Path filepath = Paths.get(UPLOAD_DIR, filename);
                Files.write(filepath, clase3D.getBytes());

                usuario.setClase3D(UPLOAD_DIR + "/" + filename); // Guardamos la ruta
            }

            usuarioRepository.save(usuario);
            return "Registro exitoso";
        } catch (IOException e) {
            e.printStackTrace();
            return "Error guardando imagen: " + e.getMessage();
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al registrar: " + e.getMessage();
        }
    }
}
