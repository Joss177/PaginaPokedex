package com.dmtsolutions.grupodex.controllers;

import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/usuario")
public class UserRestController {

    @Autowired
    private UsuarioRepository usuarioRepo;

    // Obtener datos del usuario
    @GetMapping
    public ResponseEntity<Map<String, Object>> getUsuario(HttpSession session) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) throw new RuntimeException("No hay sesión iniciada");

        Usuario usuario = usuarioRepo.findByMatricula(matricula)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Map<String, Object> data = new HashMap<>();
        data.put("nombre", usuario.getNombre());
        data.put("matricula", usuario.getMatricula());
        data.put("altura", usuario.getAltura());
        data.put("peso", usuario.getPeso());
        data.put("categoria", usuario.getCategoria());
        data.put("habilidad", usuario.getHabilidad());
        data.put("tipo", usuario.getTipo());
        data.put("debilidad", usuario.getDebilidad());
        data.put("frase_meme", usuario.getFrase_meme());
        data.put("clase3D", usuario.getClase3D() != null ? usuario.getClase3D() : "/images/fotoDesconocido.png");

        return ResponseEntity.ok()
                .header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
                .header("Pragma", "no-cache")
                .header("Expires", "0")
                .body(data);
    }

    // Actualizar cualquier campo de texto o numérico
    @PutMapping("/{campo}")
    public Map<String, String> actualizarCampo(@PathVariable String campo,
                                               @RequestBody Map<String, Object> body,
                                               HttpSession session) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) throw new RuntimeException("No hay sesión iniciada");

        Usuario usuario = usuarioRepo.findByMatricula(matricula)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Object valor = body.get(campo);
        if (valor == null) throw new RuntimeException("Valor nulo");

        switch (campo) {
            case "nombre": usuario.setNombre(valor.toString()); break;
            case "contrasena": usuario.setContrasena(valor.toString()); break;
            case "altura": usuario.setAltura(new BigDecimal(valor.toString())); break;
            case "peso": usuario.setPeso(new BigDecimal(valor.toString())); break;
            case "categoria": usuario.setCategoria(valor.toString()); break;
            case "habilidad": usuario.setHabilidad(valor.toString()); break;
            case "tipo": usuario.setTipo(valor.toString()); break;
            case "debilidad": usuario.setDebilidad(valor.toString()); break;
            case "frase_meme": usuario.setFrase_meme(valor.toString()); break;
            default: throw new RuntimeException("Campo no permitido");
        }

        usuarioRepo.save(usuario);

        Map<String, String> resp = new HashMap<>();
        resp.put("msg", "Campo actualizado");
        return resp;
    }

    // Actualizar imagen de perfil
    @PutMapping("/clase3D")
    public Map<String, String> actualizarImagen(@RequestParam("clase3D") MultipartFile file,
                                                HttpSession session) throws IOException {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) throw new RuntimeException("No hay sesión iniciada");

        Usuario usuario = usuarioRepo.findByMatricula(matricula)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (file.isEmpty()) throw new RuntimeException("Archivo vacío");

        // Ruta absoluta de la carpeta uploads
        String uploadsDir = "C:/Users/josue/Downloads/grupodex/uploads/";
        File dir = new File(uploadsDir);
        if (!dir.exists()) dir.mkdirs();

        String nombreArchivo = "usuario_" + usuario.getId_usuario() + "_" + System.currentTimeMillis() + "_" + file.getOriginalFilename();
        File dest = new File(dir, nombreArchivo);
        file.transferTo(dest);

        // URL pública
        String urlImagen = "/images/uploads/" + nombreArchivo;
        usuario.setClase3D(urlImagen);
        usuarioRepo.save(usuario);

        Map<String, String> resp = new HashMap<>();
        resp.put("clase3D", urlImagen);
        return resp;
    }
}
