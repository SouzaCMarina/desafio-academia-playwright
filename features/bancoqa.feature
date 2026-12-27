# language: pt
@desafio

Funcionalidade: Fazer depósito no Banco QA
  Como aluno da academia
  Quero entrar na plataforma com o meu usuário
  Para praticar automação de testes

  Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    E vejo a página inicial da plataforma

  Cenário: Depósito feito com sucesso
    Quando acesso o banco
    E digito 100 no campo Valor do depósito
    E clico em Adicionar saldo
    Então verei a mensagem 'Saldo adicionado com sucesso'