
//footer da página
document.getElementById('ano').textContent = new Date().getFullYear();
// fim
//inicio do dropdown 
//LINHA DE CIMA
const botao = document.querySelector('.dropdown-btn');
const menu = document.querySelector('.dropdown-menu');
// ABRE E FECHA AO CLICAR EM FERRAMENTAS
botao.addEventListener('click', (e) => {
e.stopPropagation();
const aberto = menu.classList.toggle('aberto');
botao.setAttribute('aria-expanded', aberto);
});
// FECHA AO CLICAR FORA DO MENU
document.addEventListener('click', () => {
menu.classList.remove('aberto');
botao.setAttribute('aria-expanded', 'false');
});
// FECHA AO APERTAR ESC
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
menu.classList.remove('aberto');
botao.setAttribute('aria-expanded', 'false');
  }
});

/* FUNÇÕES AUXILIARES (reaproveitadas das etapas anteriores) */

function lerNumero(texto){
    return Number(String(texto).replace(",", "."));
}

function moeda(valor){
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularPrecoFinal(preco, desconto){
    return preco - (preco * desconto / 100);
}

function calcularValorParcela(valor, parcelas){
    return valor / parcelas;
}

function calcularSaldoFinal(inicial, aporte, taxa, meses){
    let saldo = inicial;
    for(let mes = 1; mes <= meses; mes++){
        saldo = saldo + (saldo * taxa / 100);  // rendimento primeiro
        saldo = saldo + aporte;                // aporte no fim do mês
    }
    return saldo;
}

function somarDespesas(lista){
    let total = 0;
    for(let i = 0; i < lista.length; i++){
        total += lista[i].valor;
    }
    return total;
}

/*  EXIBIÇÃO NA PÁGINA */

function mostrarErro(mensagem){
    const area = document.getElementById("resultado");
    area.className = "resultado erro";
    area.textContent = mensagem;
}

function criarLinha(classe, rotulo, valor){
    const linha = document.createElement("div");
    linha.className = classe;
    const r = document.createElement("span");
    r.textContent = rotulo;
    const v = document.createElement("strong");
    v.textContent = valor;
    linha.append(r, v);
    return linha;
}

// linhas: lista de pares 
function mostrarResultado(titulo, linhas, rotuloFinal, valorFinal){
    const area = document.getElementById("resultado");
    area.className = "resultado ok";
    area.textContent = "";

    const topo = document.createElement("div");
    topo.className = "res-topo";
    topo.textContent = "✓ " + titulo;
    area.appendChild(topo);

    for(let i = 0; i < linhas.length; i++){
        area.appendChild(criarLinha("res-linha", linhas[i][0], linhas[i][1]));
    }
    area.appendChild(criarLinha("res-final", rotuloFinal, valorFinal));
}

/*  CALCULADORA DE DESCONTO */

const formDesconto = document.getElementById("calculaDesconto");

if(formDesconto){
    formDesconto.addEventListener("submit", function(evento){
        evento.preventDefault();   // impede o recarregamento da página

        const preco = lerNumero(document.getElementById("preco").value);
        const desconto = lerNumero(document.getElementById("desconto").value);

        if(isNaN(preco) || preco <= 0){
            mostrarErro("Informe um preço válido, maior que zero (ex.: 200,00).");
        } else if(isNaN(desconto) || desconto < 0 || desconto > 100){
            mostrarErro("Informe um desconto entre 0 e 100.");
        } else {
            const precoFinal = calcularPrecoFinal(preco, desconto);
            mostrarResultado("Resultado",
                [["Preço original:", moeda(preco)],
                 ["Desconto (" + desconto + "%):", moeda(preco - precoFinal)]],
                "Preço final:", moeda(precoFinal));
        }
    });
}

/*CALCULADORA DE PARCELAS*/

const formParcela = document.getElementById("formParcela");

if(formParcela){
    formParcela.addEventListener("submit", function(evento){
        evento.preventDefault();

        const valor = lerNumero(document.getElementById("valor").value);
        const parcelas = Number(document.getElementById("parcelas").value);

        if(isNaN(valor) || valor <= 0){
            mostrarErro("Informe um valor de compra válido (ex.: 1200,00).");
        } else if(!Number.isInteger(parcelas) || parcelas <= 0){
            mostrarErro("Quantidade de parcelas inválida. Informe um inteiro maior que zero.");
        } else {
            mostrarResultado("Resultado",
                [["Valor total:", moeda(valor)],
                 ["Quantidade de parcelas:", String(parcelas)]],
                "Valor de cada parcela:", moeda(calcularValorParcela(valor, parcelas)));
        }
    });
}

/*SIMULADOR DE INVESTIMENTOS*/

const formInvestimento = document.getElementById("simulaInvestimento");

if(formInvestimento){
    formInvestimento.addEventListener("submit", function(evento){
        evento.preventDefault();

        const inicial = lerNumero(document.getElementById("inicial").value);
        const aporte = lerNumero(document.getElementById("aporte").value);
        const taxa = lerNumero(document.getElementById("taxa").value);
        const meses = Number(document.getElementById("periodo").value);

        if(isNaN(inicial) || isNaN(aporte) || isNaN(taxa) || inicial < 0 || aporte < 0 || taxa < 0){
            mostrarErro("Informe valores numéricos válidos, sem números negativos.");
        } else if(!Number.isInteger(meses) || meses <= 0){
            mostrarErro("Informe um período em meses válido (inteiro maior que zero).");
        } else {
            const saldo = calcularSaldoFinal(inicial, aporte, taxa, meses);
            const investido = inicial + aporte * meses;

            mostrarResultado("Resultado da Simulação",
                [["Total investido:", moeda(investido)],
                 ["Rendimento obtido:", moeda(saldo - investido)]],
                "Saldo final:", moeda(saldo));
        }
    });
}

/*DIVISOR DE DESPESAS  */

const despesas = [];   

function desenharLista(){
    const lista = document.getElementById("listaDespesas");
    lista.textContent = "";

    if(despesas.length === 0){
        const vazio = document.createElement("li");
        vazio.className = "vazio";
        vazio.textContent = "Nenhuma despesa cadastrada.";
        lista.appendChild(vazio);
        return;
    }

    for(let i = 0; i < despesas.length; i++){
        const item = document.createElement("li");

        const desc = document.createElement("span");
        desc.className = "desc";
        desc.textContent = despesas[i].descricao;

        const valor = document.createElement("strong");
        valor.textContent = moeda(despesas[i].valor);

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-remover";
        botao.textContent = "Remover";
        botao.addEventListener("click", function(){
            despesas.splice(i, 1);   // remove a despesa da posição i
            atualizarTela();
        });

        item.append(desc, valor, botao);
        lista.appendChild(item);
    }
}

function atualizarResumo(){
    const area = document.getElementById("resultado");

    if(despesas.length === 0){
        area.className = "resultado";
        area.textContent = "";
        return;
    }

    const total = somarDespesas(despesas);
    const pessoas = Number(document.getElementById("pessoas").value);
    const pessoasValidas = Number.isInteger(pessoas) && pessoas > 0;

    mostrarResultado("Resumo da divisão",
        [["Total das despesas:", moeda(total)],
         ["Quantidade de pessoas:", pessoasValidas ? String(pessoas) : "—"]],
        "Valor por pessoa:", pessoasValidas ? moeda(total / pessoas) : "Informe as pessoas");
}

function atualizarTela(){
    desenharLista();
    atualizarResumo();
}

const formDespesas = document.getElementById("formDespesas");

if(formDespesas){
    formDespesas.addEventListener("submit", function(evento){
        evento.preventDefault();

        const descricao = document.getElementById("descricao").value.trim();
        const valor = lerNumero(document.getElementById("valor").value);
        const aviso = document.getElementById("aviso");

        if(descricao === ""){
            aviso.textContent = "Informe a descrição da despesa.";
        } else if(isNaN(valor) || valor <= 0){
            aviso.textContent = "Informe um valor válido, maior que zero (ex.: 80,50).";
        } else {
            aviso.textContent = "";
            despesas.push({ descricao: descricao, valor: valor });

            document.getElementById("descricao").value = "";
            document.getElementById("valor").value = "";
            document.getElementById("descricao").focus();

            atualizarTela();
        }
    });

    // atualiza o valor por pessoa enquanto a pessoa digita a quantidade
    document.getElementById("pessoas").addEventListener("input", atualizarResumo);

    atualizarTela();   // mostra "Nenhuma despesa cadastrada." ao abrir
} 

                               
                                