package com.dmtsolutions.grupodex.controllers;

import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Cookie;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LoginController {

    // Login
    @GetMapping("/login")
    public String login(HttpSession session) {
        // No redirigir automáticamente si no hay sesión
        return "login";
    }

    // Registro
    @GetMapping("/register")
    public String register(HttpSession session) {
        return "register";
    }

    // Logout
    @GetMapping("/logout")
    public String logout(HttpSession session, HttpServletResponse response) {
        // Invalida la sesión
        session.invalidate();

        // Elimina cookie JSESSIONID
        Cookie cookie = new Cookie("JSESSIONID", null);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);

        return "redirect:/login"; // siempre va a login
    }
}
