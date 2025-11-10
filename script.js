
document.addEventListener("DOMContentLoaded", () => {
    const saldoEl = document.getElementById("saldo");
    const entradasEl = document.getElementById("entradas");
    const saidasEl = document.getElementById("saidas");
    const listaTrans = document.getElementById("listatrans");

    let transacoes = [
        { tipo: "entradas", valor: 0 },
        { tipo: "saidas", valor: 0 },
        { tipo: "entradas", valor: 0 },
    ];

    // --- função para atualizar apenas os valores (sem apagar lista) ---
    function atualizarResumo() {
        const totalEntradas = transacoes
            .filter(t => t.tipo === "entradas")
            .reduce((soma, t) => soma + t.valor, 0);

        const totalSaidas = transacoes
            .filter(t => t.tipo === "saidas")
            .reduce((soma, t) => soma + t.valor, 0);

        const total = totalEntradas - totalSaidas;

        saldoEl.textContent = `R$ ${total.toFixed(2)}`;
        entradasEl.textContent = `R$ ${totalEntradas.toFixed(2)}`;
        saidasEl.textContent = `R$ ${totalSaidas.toFixed(2)}`;

        // atualiza gráfico
        grafico.data.datasets[0].data = [totalEntradas, totalSaidas];
        grafico.update();
    }

    // --- função para adicionar um item à lista ---
    function adicionarNaLista(tipo, valor) {
        const li = document.createElement("li");
        li.textContent = `${tipo === "entradas" ? "Entrada" : "Saída"} - R$ ${valor.toFixed(2)}`;
        li.style.color = tipo === "entradas" ? "green" : "red"; // cor diferente
        listaTrans.appendChild(li);
    }

    // --- funções de adicionar entrada e saída ---
    window.adicionarEntrada = function () {
        const input = document.getElementById("entrada");
        const valor = parseFloat(input.value);
        if (!valor || valor <= 0) return alert("Digite um valor válido!");

        transacoes.push({ tipo: "entradas", valor });
        adicionarNaLista("entradas", valor);
        input.value = "";
        atualizarResumo();
    };

    window.adicionarSaida = function () {
        const input = document.getElementById("saida");
        const valor = parseFloat(input.value);
        if (!valor || valor <= 0) return alert("Digite um valor válido!");

        transacoes.push({ tipo: "saidas", valor });
        adicionarNaLista("saidas", valor);
        input.value = "";
        atualizarResumo();
    };

    // --- cria o gráfico ---
    const ctx = document.getElementById("graficoresumo").getContext("2d");
    const grafico = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Entradas', 'Saídas'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#2593B2', '#D92414']
            }]
        },
        options: {
            responsive: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // --- mostra as transações iniciais ---
    transacoes.forEach(t => adicionarNaLista(t.tipo, t.valor));
    atualizarResumo();

    // Detecta Enter nos campos
    document.getElementById("entrada").addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            adicionarEntrada();
            input.value = "";
            input.focus();

        }
    });

    document.getElementById("saida").addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            adicionarSaida();
            input.value = "";
            input.focus();

        }
    });
});
