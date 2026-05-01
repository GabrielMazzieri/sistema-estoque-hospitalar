package com.distribuidora.sistema_hospitalar.controller;

import com.distribuidora.sistema_hospitalar.model.Insumo;
import com.distribuidora.sistema_hospitalar.model.Movimentacao;
import com.distribuidora.sistema_hospitalar.enums.TipoMovimentacao;
import com.distribuidora.sistema_hospitalar.repository.InsumoRepository;
import com.distribuidora.sistema_hospitalar.repository.MovimentacaoRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/movimentacoes")
@CrossOrigin(origins = "*")
public class MovimentacaoController {

    @Autowired
    private MovimentacaoRepository movRepository;

    @Autowired
    private InsumoRepository insumoRepository;

    @GetMapping
    public List<Movimentacao> listarHistorico() {
        return movRepository.findAll();
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> registrar(@RequestBody Movimentacao mov) {
        Insumo insumo = insumoRepository.findById(mov.getInsumo().getId()).orElseThrow();

        if (mov.getTipo() == TipoMovimentacao.ENTRADA) {
            insumo.setQuantidadeAtual(insumo.getQuantidadeAtual() + mov.getQuantidade());

        } else if (mov.getTipo() == TipoMovimentacao.SAIDA) {

            if (mov.getQuantidade() > insumo.getQuantidadeAtual()) {
                return ResponseEntity.badRequest().body("Erro: Saldo insuficiente. Estoque atual: " + insumo.getQuantidadeAtual());
            }
            // ------------------------------------------

            insumo.setQuantidadeAtual(insumo.getQuantidadeAtual() - mov.getQuantidade());
        }

        mov.setDataOperacao(LocalDateTime.now());

        insumoRepository.save(insumo);
        Movimentacao salva = movRepository.save(mov);
        return ResponseEntity.ok(salva);
    }
}