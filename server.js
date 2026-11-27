
const http = require('http');
const fs = require('fs');
const path = require('path');

const servidor = http.createServer((req, res) => {
    if (req.url === '/cadastro') {
        const arquivo = path.join(__dirname, 'cadastro.html');

        fs.readFile(arquivo, (erro, conteudo) => {
            if (erro) {
                res.writeHead(500);
                res.end('Erro ao carregar a página.');
                return;
            }

            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8'
            });

            res.end(conteudo);
        });
    } else {
        res.writeHead(404);
        res.end('Página não encontrada.');
    }
});

servidor.listen(3000, () => {
    console.log('Servidor iniciado em http://localhost:3000/cadastro');
});
