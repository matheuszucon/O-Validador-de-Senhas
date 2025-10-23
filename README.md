# Missão 9 - Servidor Express

Servidor Node.js simples com Express.

Rota:
- POST /validar-senha: recebe JSON com campo `senha`, imprime no console e retorna `{ "status": "recebido" }`.

Como usar:

1. Instale dependências:

```powershell
cd "c:\Users\Matheus\Downloads\Missão 9"; npm install
```

2. Inicie o servidor:

```powershell
npm start
```

3. Teste o endpoint:

```powershell
curl -Method POST -Uri http://localhost:3000/validar-senha -Body '{"senha":"minhaSenha"}' -ContentType 'application/json'
```
