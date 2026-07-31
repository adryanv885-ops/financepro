// ====================================
// FINANCE PRO
// Desenvolvido do zero
// ====================================

// Banco de dados
let lancamentos = JSON.parse(localStorage.getItem("financePro")) || [];

// Elementos
const lista = document.getElementById("listaLancamentos");

const totalEntradas = document.getElementById("totalEntradas");
const totalSaidas = document.getElementById("totalSaidas");
const saldoTotal = document.getElementById("saldoTotal");

// Salva no navegador
function salvarDados(){

    localStorage.setItem(
        "financePro",
        JSON.stringify(lancamentos)
    );

}

// Adicionar lançamento
function adicionarLancamento(){

    const tipo =
        document.getElementById("tipo").value;

    const valor =
        parseFloat(document.getElementById("valor").value);

    const descricao =
        document.getElementById("descricao").value.trim();

    const data =
        document.getElementById("data").value;

    if(descricao==="" || isNaN(valor) || valor<=0 || data===""){

        alert("Preencha todos os campos.");

        return;

    }

    lancamentos.push({

        tipo,
        valor,
        descricao,
        data

    });

    salvarDados();

    limparFormulario();

    atualizarTela();

}

// Limpar formulário
function limparFormulario(){

    document.getElementById("valor").value="";

    document.getElementById("descricao").value="";

    document.getElementById("data").value =
        new Date().toISOString().split("T")[0];

}

// Excluir lançamento
function excluirLancamento(indice){

    if(confirm("Deseja realmente excluir este lançamento?")){

        lancamentos.splice(indice,1);

        salvarDados();

        atualizarTela();

    }

}

// Atualizar tela
function atualizarTela(){

    lista.innerHTML="";

    let entradas=0;

    let saidas=0;

    lancamentos.forEach((item,indice)=>{

        if(item.tipo==="entrada"){

            entradas+=item.valor;

        }else{

            saidas+=item.valor;

        }

        lista.innerHTML+=`

<tr>

<td>${formatarData(item.data)}</td>

<td>

${item.tipo=="entrada"
? "🟢 Entrada"
: "🔴 Saída"}

</td>

<td>${item.descricao}</td>

<td>

${item.tipo=="entrada"
? "+"
: "-"}

R$ ${item.valor.toFixed(2)}

</td>

<td>

<button
class="excluir"
onclick="excluirLancamento(${indice})">

Excluir

</button>

</td>

</tr>

`;

    });

    totalEntradas.innerHTML =
        dinheiro(entradas);

    totalSaidas.innerHTML =
        dinheiro(saidas);

    saldoTotal.innerHTML =
        dinheiro(entradas-saidas);

    atualizarGrafico(
        entradas,
        saidas
    );

}

// Formatar dinheiro
function dinheiro(valor){

    return valor.toLocaleString(

        "pt-BR",

        {

            style:"currency",

            currency:"BRL"

        }

    );

}

// Formatar data
function formatarData(data){

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}

// ===========================
// Gráfico
// ===========================

function atualizarGrafico(entradas,saidas){

    const ctx =
        document
        .getElementById("graficoFinanceiro")
        .getContext("2d");

    if(window.grafico){

        window.grafico.destroy();

    }

    window.grafico =
        new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "Entradas",
                "Saídas"
            ],

            datasets:[{

                data:[
                    entradas,
                    saidas
                ],

                backgroundColor:[

                    "#22c55e",

                    "#ef4444"

                ],

                borderWidth:0

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    position:"bottom"

                }

            }

        }

    });

}

// Data de hoje
window.onload=function(){

    document.getElementById("data").value=
        new Date().toISOString().split("T")[0];

    atualizarTela();

}