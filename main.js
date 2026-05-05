let valor, resultado, valortotal, desconto;

valor=prompt("Informe o valor do seu produto");

if (valor>100) {
    alert("Parabéns! Você ganhou 10% de desconto!");
    desconto = valor * 0.1;
    valortotal = valor - desconto;


} else {
    alert("Que pena...você não ganhou o desconto.");
    valortotal = valor
}

alert("O valor total, com desconto é de R$"+ valortotal) 