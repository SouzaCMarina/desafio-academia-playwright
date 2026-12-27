# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. O `.env` deve conter USUARIO_EMAIL e USUARIO_SENHA
5. Rode os testes: `npm test`
6. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`

## Sobre o desafio

A entrega do desafio traz dois casos de teste, um fazendo login no banco e depositando o valor de 100 via tela e outro fazendo login com token e depositando 100 na conta via requisição POST.

Para rodar apenas os casos de teste do desafio: `npm test -- --grep "@desafio"`
