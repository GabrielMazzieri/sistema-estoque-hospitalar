package com.distribuidora.sistema_hospitalar.controller;

import com.distribuidora.sistema_hospitalar.model.Insumo;
import com.distribuidora.sistema_hospitalar.repository.InsumoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/insumos")
@CrossOrigin(origins = "*")
public class InsumoController {
    @Autowired
    private InsumoRepository repository;

    @GetMapping
    public List<Insumo> listarTodos(@RequestParam(required = false) String busca) {
        if (busca != null && !busca.isEmpty()) {
            return repository.findByCaracteristicasContainingIgnoreCase(busca);
        }
        return repository.findAll();
    }

    @GetMapping("/alertas/estoque")
    public List<Insumo> listarAlertasEstoque() {
        return repository.findInsumosComEstoqueBaixo();
    }

    @GetMapping("/alertas/validade")
    public List<Insumo> listarAlertasValidade() {
        return repository.findInsumosVencidos();
    }

    @PostMapping
    public Insumo cadastrar(@RequestBody Insumo insumo) {
        System.out.println(insumo.getValidade());
        return repository.save(insumo);
    }

    @PutMapping("/{id}")
    public Insumo atualizar(@PathVariable Long id, @RequestBody Insumo insumo) {
        insumo.setId(id);
        return repository.save(insumo);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
