let qtdPista = 100;
let qtdSuperior = 200;
let qtdInferior = 400;

function comprar() {
  let ingresso = document.getElementById("tipo-ingresso").value;
  let quantidade = parseInt(document.getElementById("qtd").value) || 0;
  let pistaHtml = document.getElementById("qtd-pista");
  let cadeiraSuperiorHtml = document.getElementById("qtd-superior");
  let cadeiraInferiorHtml = document.getElementById("qtd-inferior");

  if (ingresso === "pista") {
    if (quantidade > qtdPista) {
      alert("Quantidade indisponível para o tipo de ingresso.");
    } else {
      qtdPista = qtdPista - quantidade;
      pistaHtml.textContent = qtdPista;
    }
  } else if (ingresso === "superior") {
    if (quantidade > qtdSuperior) {
      alert("Quantidade indisponível para o tipo de ingresso.");
    } else {
      qtdSuperior = qtdSuperior - quantidade;
      cadeiraSuperiorHtml.textContent = qtdSuperior;
    }
  } else {
    if (quantidade > qtdInferior) {
      alert("Quantidade indisponível para o tipo de ingresso.");
    } else {
      qtdInferior = qtdInferior - quantidade;
      cadeiraInferiorHtml.textContent = qtdInferior;
    }
  }
  document.getElementById("qtd").value = "";
}
