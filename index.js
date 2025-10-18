import express from 'express';

const host = 'localhost';
const port = 3000;

const app = express();

app.get('/', (req, res) => { 
    res.send(` <h1>Olá, bem-vindo a pagina inicial!</h1>
    <p>Servidor rodando com Express.js</p>

    `);
})

app.get("/tabuada", (req, res) => {
  console.log("Requisão tabuada", req);
  const numero = parseInt(req.query.numero);
  const sequencia = parseInt(req.query.sequencia);

  if (!numero || !sequencia) {
    return res.send(
      `<h1>Erro</h1> 
      <p>Por favor, forneça os parâmetros 'numero' e 'sequencia' na URL.</p>
      <p>Exemplo: /tabuada?numero=5&sequencia=10</p>`
    );
  } else {
    res.write(`
      <h1>Tabuada do ${numero}</h1>
      <p>Sequencia ate ${sequencia}</p>
      <ul>
    `);

    for (let i = 1; i <= sequencia; i++) {
      res.write(`<li>${numero} x ${i} = ${numero * i}</li>`);
    }

    res.write(`</ul>`);

    res.end();
  }
});

app.get("/horaAtual", (req, res) => {
  const data = new Date();
  const hora =
    data.getHours() + ":" + data.getMinutes() + ":" + data.getSeconds();
  res.send(` <h1>Hora Atual</h1> 
    <p>A hora atual é: ${hora}</p>`);
});

app.listen(port, host, () => {
  console.log(`Servidor rodando em http://${host}:${port}`);
});