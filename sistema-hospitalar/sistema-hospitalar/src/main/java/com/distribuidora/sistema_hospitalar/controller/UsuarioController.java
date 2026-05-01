package com.distribuidora.sistema_hospitalar.controller;

import com.distribuidora.sistema_hospitalar.model.Usuario;
import com.distribuidora.sistema_hospitalar.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    @Autowired
    private UsuarioRepository repository;

    @PostMapping("/cadastrar")
    public ResponseEntity<?> cadastrar(@RequestBody Usuario usuario) {
        try {
            Usuario novoUsuario = repository.save(usuario);
            return ResponseEntity.ok(novoUsuario);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erro ao cadastrar. Este login já está em uso.");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Usuario credenciais) {
        Usuario usuario = repository.findByLoginAndSenha(credenciais.getLogin(), credenciais.getSenha());
        if (usuario != null) {
            return ResponseEntity.ok(usuario);
        }
        return ResponseEntity.badRequest().body("Usuário ou senha incorretos.");
    }

    @GetMapping
    public List<Usuario> listarTodos() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id) {
        try {
            Usuario usuario = repository.findById(id).orElse(null);

            if (usuario == null) {
                return ResponseEntity.notFound().build();
            }

            if ("admin".equals(usuario.getLogin())) {
                return ResponseEntity.badRequest().body("O administrador principal não pode ser removido.");
            }

            repository.deleteById(id);
            return ResponseEntity.ok().build();

        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.badRequest().body("Não é possível remover este usuário pois ele possui movimentações no histórico de auditoria.");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erro interno ao tentar remover o usuário.");
        }
    }
}
