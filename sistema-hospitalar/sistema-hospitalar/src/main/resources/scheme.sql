CREATE
DATABASE IF NOT EXISTS distribuidora_db;
USE
distribuidora_db;

CREATE TABLE insumo
(
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome             VARCHAR(255) NOT NULL,
    caracteristicas  VARCHAR(255) NOT NULL,
    quantidade_atual INT          NOT NULL,
    estoque_minimo   INT          NOT NULL,
    validade         DATE         NOT NULL
);

CREATE TABLE usuario
(
    id    BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome  VARCHAR(255) NOT NULL,
    login VARCHAR(255) UNIQUE,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE movimentacao
(
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    data_operacao TIMESTAMP,
    finalidade    VARCHAR(255),
    quantidade    INT    NOT NULL,
    tipo          VARCHAR(20),
    insumo_id     BIGINT NOT NULL,
    usuario_id    BIGINT NOT NULL,

    CONSTRAINT fk_insumo FOREIGN KEY (insumo_id) REFERENCES insumo (id),
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id)
);