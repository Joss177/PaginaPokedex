package com.dmtsolutions.grupodex.controllers;

import com.dmtsolutions.grupodex.model.Usuario;
import com.dmtsolutions.grupodex.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class HomeController {

    @Autowired
    private UsuarioRepository usuarioRepo;

    @GetMapping("/home")
    public String mostrarHome(HttpSession session, Model model) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) return "redirect:/login";

        // Trae todos los usuarios
        List<Usuario> usuarios = usuarioRepo.findAll();
        model.addAttribute("usuarios", usuarios);

        return "home";
    }
}
