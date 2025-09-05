package com.dmtsolutions.grupodex.controllers;

import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/perfil")
public class PerfilController {

    @Autowired
    private UsuarioRepository usuarioRepo;

    @GetMapping
    public String mostrarPerfil(HttpSession session, Model model) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) {
            return "redirect:/login";
        }

        Optional<Usuario> optUsuario = usuarioRepo.findByMatricula(matricula);
        if (optUsuario.isPresent()) {
            model.addAttribute("usuario", optUsuario.get());
            return "perfil";
        } else {
            return "redirect:/login";
        }
    }

    @PostMapping("/update")
    public String actualizarPerfil(@ModelAttribute Usuario usuarioForm, HttpSession session) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) {
            return "redirect:/login";
        }

        Optional<Usuario> optUsuario = usuarioRepo.findByMatricula(matricula);
        if (optUsuario.isPresent()) {
            Usuario usuario = optUsuario.get();
            usuario.setNombre(usuarioForm.getNombre());
            usuario.setAltura(usuarioForm.getAltura());
            usuario.setPeso(usuarioForm.getPeso());
            usuario.setCategoria(usuarioForm.getCategoria());
            usuario.setHabilidad(usuarioForm.getHabilidad());
            usuario.setDebilidad(usuarioForm.getDebilidad());
            usuario.setTipo(usuarioForm.getTipo());
            usuario.setFuerza(usuarioForm.getFuerza());
            usuario.setInteligencia(usuarioForm.getInteligencia());
            usuario.setVelocidad(usuarioForm.getVelocidad());
            usuario.setAtaque(usuarioForm.getAtaque());
            usuario.setFrase_meme(usuarioForm.getFrase_meme());
            usuarioRepo.save(usuario);
        }
        return "redirect:/perfil";
    }
}
