export class BancoQaPage {
    constructor (page) {
        this.page = page;
        
        const acessarBanco = page.getByRole ('heading', {name: 'Banco QA', exact: true});
        this.bancoQa = acessarBanco.locator('..').getByRole('button', {name:'Acessar', exact: true });
        this.valorDeposito = page.getByLabel ('Valor do depósito');
        this.adicionarSaldo = page.getByRole('button', {name: 'Adicionar saldo'});
  }

  async banco() {
    await this.bancoQa.click();    
    }

  async deposito(valor) {
    await this.valorDeposito.fill(String (valor));   
    }

  async somaSaldo() {
    await this.adicionarSaldo.click();  
    }    

}


    