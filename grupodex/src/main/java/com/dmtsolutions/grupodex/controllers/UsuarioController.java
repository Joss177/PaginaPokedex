package com.dmtsolutions.grupodex.controllers;

import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    private static final String UPLOAD_DIR = "src/main/resources/static/uploads/";

    @PostMapping("/{id}/foto")
    public ResponseEntity<?> subirFoto(@PathVariable Integer id,
                                       @RequestParam("file") MultipartFile file) {
        try {
            // Buscar usuario
            Optional<Usuario> usuarioOpt = usuarioRepository.findById(id);
            if (usuarioOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("Usuario no encontrado");
            }
            Usuario usuario = usuarioOpt.get();

            // Crear carpeta si no existe
            File carpeta = new File(UPLOAD_DIR);
            if (!carpeta.exists()) {
                carpeta.mkdirs();
            }

            // Generar nombre único para la foto
            String extension = file.getOriginalFilename()
                    .substring(file.getOriginalFilename().lastIndexOf("."));
            String nuevoNombre = UUID.randomUUID().toString() + extension;

            // Guardar archivo en la carpeta /uploads/
            Path ruta = Paths.get(UPLOAD_DIR + nuevoNombre);
            Files.write(ruta, file.getBytes());

            // Guardar la ruta en la BD
            String rutaPublica = "/uploads/" + nuevoNombre;
            usuario.setClase3D(rutaPublica);
            usuarioRepository.save(usuario);

            return ResponseEntity.ok("Foto subida correctamente: " + rutaPublica);

        } catch (IOException e) {
            return ResponseEntity.status(500).body("Error al guardar la foto: " + e.getMessage());
        }
    }
}
