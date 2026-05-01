package com.distribuidora.sistema_hospitalar.repository;

import com.distribuidora.sistema_hospitalar.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Usuario findByLoginAndSenha(String login, String senha);
}
