USE techos_db;
CREATE INDEX idx_os_status_data ON ordens_servico(status, criado_em);
