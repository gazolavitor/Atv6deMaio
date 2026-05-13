let num;
let soma = 0;
let media = 0;
let quantidadeDeNumeros = -1;
//while = enquanto a condição for verdadeira ele vai executar o looping, caso seja falsa ele encerra o looping
while (num != 0) {
    num = Number(prompt("Por favor insira um número: (Caso queira encerrar digite o número 0)"));
    if (isNaN(num)) {
     alert("Você não digitou um número!");
    } else {
        soma = soma + num;
        quantidadeDeNumeros = quantidadeDeNumeros + 1;
        media = soma / quantidadeDeNumeros;

    }
    
}
alert(`Quantidade de números inseridos ${quantidadeDeNumeros}
Soma total: ${soma}
Média ${media}`);