function converterMoeda() {
    const valor = parseFloat(document.getElementById("valor").value);
    const moedaOrigem = document.getElementById("moedaOrigem").value;
    const moedaDestino = document.getElementById("moedaDestino").value;
    const resultadoConversao = document.getElementById("resultadoConversao");
    let resultado;

    if (isNaN(valor) || valor <= 0) {
        resultadoConversao.className = "alert alert-danger text-center";
        resultadoConversao.innerHTML = "Por favor, insira um valor válido.";
        return;
    }

    let taxa = 1;

    switch (moedaOrigem + "_" + moedaDestino) {
        case "BRL_USD": taxa = 0.20; break;
        case "BRL_EUR": taxa = 0.18; break;
        case "BRL_GBP": taxa = 0.15; break;
        case "USD_BRL": taxa = 5.00; break;
        case "USD_EUR": taxa = 0.90; break;
        case "USD_GBP": taxa = 0.78; break;
        case "EUR_BRL": taxa = 5.50; break;
        case "EUR_USD": taxa = 1.10; break;
        case "EUR_GBP": taxa = 0.86; break;
        case "GBP_BRL": taxa = 6.40; break;
        case "GBP_USD": taxa = 1.28; break;
        case "GBP_EUR": taxa = 1.16; break;
        default: taxa = 1;
    }

    const valorConvertido = valor * taxa;

    resultadoConversao.className = "alert alert-success text-center";
    resultadoConversao.innerHTML =
        `${valor.toFixed(2)} ${moedaOrigem} = <strong>${valorConvertido.toFixed(2)} ${moedaDestino}</strong>`;
}

function inverterMoedas() {
    const moedaOrigem = document.getElementById("moedaOrigem");
    const moedaDestino = document.getElementById("moedaDestino");

    const moedaTemp = moedaOrigem.value;
    moedaOrigem.value = moedaDestino.value;
    moedaDestino.value = moedaTemp;
}

document.getElementById("botaoConverter").addEventListener("click", converterMoeda);
document.getElementById("botaoInverter").addEventListener("click", inverterMoedas);

 document.getElementById('resultado').innerText = resultado;
      alert("Resultado: "+resultado);