let numUm;
let mensagem = "";
numUm = Number(
  prompt("Insira um número de 1 á 10 para lhe mostrar a tabuada dela!"),
);
for (let i = 1; i < 11; i++) {
  mensagem = `${mensagem}${i} x ${numUm} = ${i * numUm}
`;
  alert(mensagem);
}
