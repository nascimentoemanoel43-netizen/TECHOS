USE techos_db;
INSERT INTO clientes (nome, email, telefone) VALUES
('Maria Oliveira', 'maria.demo@example.com', '(81) 99999-0001'),
('Carlos Santos', 'carlos.demo@example.com', '(81) 99999-0002'),
('Oficina Escola', 'oficina.demo@example.com', '(81) 99999-0003');

INSERT INTO equipamentos (cliente_id, tipo, marca, modelo, numero_serie) VALUES
(1, 'Notebook', 'Dell', 'Inspiron', 'DEMO-NB-001'),
(2, 'Impressora', 'HP', 'LaserJet', 'DEMO-IMP-002'),
(3, 'Computador', 'Lenovo', 'ThinkCentre', 'DEMO-PC-003');

INSERT INTO ordens_servico (cliente_id, equipamento_id, descricao, prioridade, status) VALUES
(1, 1, 'Notebook não inicia após atualização.', 'ALTA', 'ABERTA'),
(2, 2, 'Impressora apresenta falhas na alimentação de papel.', 'MEDIA', 'EM_ANDAMENTO'),
(3, 3, 'Computador precisa de manutenção preventiva.', 'BAIXA', 'CONCLUIDA');
