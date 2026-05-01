package com.distribuidora.sistema_hospitalar.repository;

import com.distribuidora.sistema_hospitalar.model.Movimentacao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
}
