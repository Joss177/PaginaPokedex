package com.dmtsolutions.grupodex.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "Usuario") // asegura que JPA use la tabla correcta
@Getter
@Setter
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id_usuario;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false, unique = true, length = 10)
    private String matricula;

    @Column(nullable = false)
    private String contrasena;

    private BigDecimal altura;
    private BigDecimal peso;

    private String categoria;
    private String habilidad;
    private String debilidad;
    private String tipo;

    @Column(nullable = false)
    private Integer fuerza = 5; // valores por defecto
    @Column(nullable = false)
    private Integer inteligencia = 5;
    @Column(nullable = false)
    private Integer velocidad = 5;
    @Column(nullable = false)
    private Integer ataque = 5;

    private String frase_meme;

    @Column(name = "clase3D")
    private String clase3D;

    @Enumerated(EnumType.STRING)
    private Rol rol = Rol.usuario;

    private Boolean activo = true;

    @Column(name = "fecha_registro", updatable = false)
    private LocalDateTime fecha_registro;

    @Column(name = "fecha_actualizacion")
    private LocalDateTime fecha_actualizacion;

    public enum Rol { usuario, admin }

    @PrePersist
    protected void onCreate() {
        fecha_registro = LocalDateTime.now();
        fecha_actualizacion = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        fecha_actualizacion = LocalDateTime.now();
    }
}
