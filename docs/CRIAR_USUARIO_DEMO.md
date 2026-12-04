# Criar usuário de demonstração

O seed SQL não inclui senha em texto puro nem hash fictício. Gere um hash localmente:

```powershell
node -e "const b=require('bcryptjs'); console.log(b.hashSync('TroqueEstaSenha123!', 10))"
```

Copie o hash exibido e execute no MySQL, substituindo `COLE_O_HASH_AQUI`:

```sql
USE techos_db;
INSERT INTO usuarios (nome, email, senha_hash, perfil)
VALUES ('Usuário Demonstração', 'demo@techos.local', 'COLE_O_HASH_AQUI', 'ADMIN');
```

A senha do exemplo é apenas temporária para demonstração. Troque-a antes de qualquer uso compartilhado.
