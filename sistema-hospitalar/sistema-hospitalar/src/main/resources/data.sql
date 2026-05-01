INSERT INTO usuario (nome, login, senha)
VALUES ('Administrador', 'admin', '123'),
       ('Usuário Comum', 'user', '123');

INSERT INTO insumo (nome, caracteristicas, quantidade_atual, estoque_minimo, validade)
VALUES ('Luvas de Látex', 'Tamanho M', 50, 100, '2026-12-31'),
       ('Seringa', '5ml', 200, 100, '2027-06-30'),
       ('Máscara Cirúrgica', 'Descartável', 20, 50, '2025-05-10');

INSERT INTO movimentacao (data_operacao, finalidade, quantidade, tipo, insumo_id, usuario_id)
VALUES (NOW(), 'Reposição', 50, 'ENTRADA', 1, 1),
       (NOW(), 'UTI', 10, 'SAIDA', 2, 1);