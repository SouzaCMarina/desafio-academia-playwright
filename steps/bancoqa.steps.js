import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { BancoQaPage } from '../pages/BancoQaPage.js';

When('acesso o banco', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.banco()
});

When('digito {int} no campo Valor do depósito', async ({ page }, valor) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.deposito(valor)
});


When('clico em Adicionar saldo', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.somaSaldo()
});

Then ('verei a mensagem {string}', async ({page}, mensagem)=> {
  await expect (page.getByText(mensagem)).toBeVisible();
});