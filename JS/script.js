function calcularDesconto() {
    let preco = document.calculaDesconto.preco.value;
    let desconto = document.calculaDesconto.desconto.value;
    let resultado = Number(preco) * Number(desconto) / 100; 
    let valorFinal = preco - resultado;
    alert("O valor final do produto ficou: " + valorFinal + " e o valor do desconto é " + resultado + "Reais");

}
//fim calculo de desconto
//footer da página
document.getElementById('ano').textContent = new Date().getFullYear();
// fim
//inicio do dropdown 
//linha de cima
const botao = document.querySelector('.dropdown-btn');
const menu = document.querySelector('.dropdown-menu');
// abre e fecha ao clicar em "Ferramentas"
botao.addEventListener('click', (e) => {
e.stopPropagation();
const aberto = menu.classList.toggle('aberto');
botao.setAttribute('aria-expanded', aberto);
});
// fecha ao clicar fora do menu
document.addEventListener('click', () => {
menu.classList.remove('aberto');
botao.setAttribute('aria-expanded', 'false');
});
// fecha ao apertar Esc
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
menu.classList.remove('aberto');
botao.setAttribute('aria-expanded', 'false');
  }
});


//calculo da parcela 

function calcularParcela(){

    let valor = document.formParcela.valor.value;
    let parcela = document.formParcela.parcelas.value;
    if(parcela == 0){ 

            alert("Insira o valor da Parcela");

    } else {
    
    let resultado = Number (valor) / Number (parcela);

    alert(" O valor das parcelas ficou em: "+ resultado.toFixed(2) +
         " Reais. Valor do produto é: "+ valor + "  Reais. E está divido em: " + parcela + " parcelas.");
  }
}

// Investimentos 

function investimentos(){

    let inicial = Number(document.simulaInvestimento.inicial.value);
    let aporte = Number(document.simulaInvestimento.aporte.value);
    let taxa = Number(document.simulaInvestimento.taxa.value);
    let periodo = Number(document.simulaInvestimento.periodo.value);

    if(periodo == 0){

        alert("Insira o período em meses");

    } else {

        let saldo = inicial;

        for(let mes = 1; mes <= periodo; mes++){
            saldo = saldo + (saldo * taxa / 100);  
            saldo = saldo + aporte;                
        }

        let investido = inicial + (aporte * periodo);
        let rendimento = saldo - investido;

        alert(" Total investido: " + investido.toFixed(2) +
              " Reais. Rendimento: " + rendimento.toFixed(2) +
              " Reais. Valor final após " + periodo + " meses: " + saldo.toFixed(2) + " Reais.");
    }
}

function dividirDespesas(){

    let pessoas = Number(document.divideDespesas.pessoas.value);

    if(pessoas <= 0){

        alert("Insira a quantidade de pessoas");

    } else {

        let total = 0;
        let quantidade = 0;
        let despesa;

        do {
            despesa = Number(prompt("Informe o valor da despesa (digite 0 para encerrar):"));

            if(despesa > 0){
                total = total + despesa;   
                quantidade++;             
            } else if(despesa != 0){
                alert("Valor inválido. Digite um número maior que zero.");
            }

        } while(despesa != 0);

        let resultado = total / pessoas;

        alert(" Total das despesas: " + total.toFixed(2) +
              " Reais, em " + quantidade + " despesas. Dividido entre " + pessoas +
              " pessoas, cada uma deve pagar: " + resultado.toFixed(2) + " Reais.");
    }
}
                                    
                                

                               
                                