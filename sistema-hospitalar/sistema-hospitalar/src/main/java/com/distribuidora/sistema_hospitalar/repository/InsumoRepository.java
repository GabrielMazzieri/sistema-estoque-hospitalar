package com.distribuidora.sistema_hospitalar.repository;

import com.distribuidora.sistema_hospitalar.model.Insumo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface InsumoRepository extends JpaRepository<Insumo, Long> {
    List<Insumo> findByCaracteristicasContainingIgnoreCase(String caracteristica);

    @Query("SELECT i FROM Insumo i WHERE i.quantidadeAtual < i.estoqueMinimo")
    List<Insumo> findInsumosComEstoqueBaixo();

    @Query("SELECT i FROM Insumo i WHERE i.validade < CURRENT_DATE")
    List<Insumo> findInsumosVencidos();
}
