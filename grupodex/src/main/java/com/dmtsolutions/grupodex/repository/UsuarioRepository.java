package com.dmtsolutions.grupodex.repository;

import com.dmtsolutions.grupodex.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {

    // Buscar por matrícula exacta
    Optional<Usuario> findByMatricula(String matricula);

    // Buscar por tipo de usuario (usuario o admin)
    List<Usuario> findByTipo(String tipo);

    // Buscar por categoría (contiene texto)
    List<Usuario> findByCategoriaContaining(String cat);
}
