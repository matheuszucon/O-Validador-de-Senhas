const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON no body
app.use(express.json());

// POST /validar-senha
app.post('/validar-senha', (req, res) => {
  const { senha } = req.body || {};
  console.log('Senha recebida:', senha);

  // função de validação usando regex
  function validarSenha(s) {
    const erros = [];
    if (typeof s !== 'string') {
      erros.push('A senha precisa ser uma string');
      return { valida: false, erros };
    }

    // regras com regex
    const regras = [
      { teste: /^.{8,}$/, mensagem: 'A senha precisa ter no mínimo 8 caracteres' },
      { teste: /[A-Z]/, mensagem: 'A senha precisa ter pelo menos 1 letra maiúscula' },
      { teste: /[0-9]/, mensagem: 'A senha precisa ter pelo menos 1 número' },
      { teste: /[!@#$%^&*]/, mensagem: 'A senha precisa ter pelo menos 1 caractere especial (!@#$%^&*)' },
    ];

    regras.forEach(r => {
      if (!r.teste.test(s)) erros.push(r.mensagem);
    });

    return erros.length === 0 ? { valida: true } : { valida: false, erros };
  }

  const resultado = validarSenha(senha);
  res.json(resultado);
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
