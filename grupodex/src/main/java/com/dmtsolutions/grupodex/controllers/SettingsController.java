package com.dmtsolutions.grupodex.controllers;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/settings")
public class SettingsController {

    @GetMapping
    public String mostrarSettings(HttpSession session, Model model) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) {
            return "redirect:/login"; // si no hay sesión, manda a login
        }
        model.addAttribute("matricula", matricula); // puedes mostrar en la vista
        return "settings"; // renderiza settings.html
    }

    // 🔹 Nuevo método para cerrar sesión
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate(); // destruye la sesión
        return "redirect:/login"; // redirige al login
    }
}
