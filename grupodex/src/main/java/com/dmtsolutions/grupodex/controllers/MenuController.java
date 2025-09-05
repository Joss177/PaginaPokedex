package com.dmtsolutions.grupodex.controllers;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MenuController {

    @GetMapping({"/", "/menu"}) // Eliminamos /home para no chocar
    public String home(HttpSession session, Model model) {
        String matricula = (String) session.getAttribute("usuarioMatricula");
        if (matricula == null) {
            return "redirect:/login";
        }
        model.addAttribute("usuarioMatricula", matricula);
        return "home";
    }
}
