function irPara(pagina) {

    document.body.classList.add("saindo");

    setTimeout(function() {
        window.location.href = pagina;
    }, 400);
}


function finalizarDoacao(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let valor = document.getElementById("valor").value;

    let mensagem = document.getElementById("mensagem");

    mensagem.innerHTML =
        "Obrigado, " + nome +
        "! Sua contribuicao de R$ " +
        valor +
        " foi registrada.";

    mensagem.style.color = "#176b45";
}