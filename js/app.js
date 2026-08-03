//----------Funções-------------//


function comprar() {
    // Lógica para comprar ingressos
    let tipo = document.getElementById('tipo-ingresso');
    let quantidate = parseInt(document.getElementById('qtd').value);

    if (tipo.value == 'pista') {
        comprarPista(quantidate);
    }
    if (tipo.value == 'superior') {
        comprarSuperior(quantidate);
    }
    if (tipo.value == 'inferior') {
        comprarInferior(quantidate);
    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtdPista >= qtd) {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
    } else {
        alert('Quantidade indisponível para Pista');
    }

}

function comprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtdSuperior >= qtd) {
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
    } else {
        alert('Quantidade indisponível para Superior');
    }
}

function comprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtdInferior >= qtd) {
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
    } else {
        alert('Quantidade indisponível para Inferior');
    }
}
