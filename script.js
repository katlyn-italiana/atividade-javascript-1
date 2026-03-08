console.log("Olá, Mundo!")
alert("Olá, Mundo!");


let nome = prompt("Digite seu primeiro nome:");
let sobrenome = prompt("Digite seu sobrenome:");
let nomeCompleto = nome + " " + sobrenome;
alert("Seu nome completo é: " + nomeCompleto);
console.log("Nome completo:", nomeCompleto);

let numero1 = Number(prompt("Ex 3 - Digite o primeiro número:"));
let numero2 = Number(prompt("Ex 3 - Digite o segundo número:"));
let resultadoSoma = numero1 + numero2;
alert("A soma dos dois números é: " + resultadoSoma);
console.log("Resultado da soma:", resultadoSoma);

let n1 = Number(prompt("Ex 4 - Digite a primeira nota:"));
let n2 = Number(prompt("Ex 4 - Digite a segunda nota:"));
let n3 = Number(prompt("Ex 4 - Digite a terceira nota:"));
let media = (n1 + n2 + n3) / 3;
alert("A média final do aluno é: " + media.toFixed(2));
console.log("Média calculada:", media);

let numeroBase = Number(prompt("Ex 5 - Digite um número:"));
let antecessor = numeroBase - 1;
let sucessor = numeroBase + 1;
alert("O antecessor é " + antecessor + " e o sucessor é " + sucessor);
console.log(antecessor, numeroBase, sucessor);

let salario = Number(prompt("Ex 6 - Digite o salário atual:"));
let novoSalario = salario * 1.15;
alert("O novo salário com 15% de aumento é: R$ " + novoSalario.toFixed(2));
console.log("Salário antigo:", salario, "Novo salário:", novoSalario);

let reais = Number(prompt("Ex 7 - Digite o valor em Reais (R$):"));
let cotacaoDolar = 5.00;
let dolares = reais / cotacaoDolar;
alert("O valor convertido é: US$ " + dolares.toFixed(2));
console.log("Reais:", reais, "Dólares:", dolares);

let numero = Number(prompt("Ex 8 - Digite um número:"));
if (numero % 2 === 0) {
    alert("O número " + numero + " é PAR!");
} else {
    alert("O número " + numero + " é ÍMPAR!");
}
console.log("Número digitado:", numero);

let idade = Number(prompt("Ex 9 - Digite a sua idade:"));
if (idade >= 18) {
    alert("Você é MAIOR de idade.");
} else {
    alert("Você é MENOR de idade.");
}
console.log("Idade digitada:", idade);

let valor1 = Number(prompt("Ex 10 - Digite o primeiro número:"));
let valor2 = Number(prompt("Ex 10 - Digite o segundo número:"));
if (valor1 > valor2) {
    alert("O primeiro número (" + valor1 + ") é o maior!");
} else if (valor2 > valor1) {
    alert("O segundo número (" + valor2 + ") é o maior!");
} else {
    alert("Os dois números são iguais!");
}
console.log("Valores digitados:", valor1, valor2);

let nota1 = Number(prompt("Ex 11 - Digite a primeira nota:"));
let nota2 = Number(prompt("Ex 11 - Digite a segunda nota:"));
let mediaFinal = (nota1 + nota2) / 2;
if (mediaFinal >= 7) {
    alert("Sua média foi " + mediaFinal + ": APROVADO! 🎉");
} else {
    alert("Sua média foi " + mediaFinal + ": REPROVADO. ❌");
}
console.log("Notas:", nota1, nota2, "Média:", mediaFinal);

let numeroInformado = Number(prompt("Ex 12 - Digite um número:"));
if (numeroInformado > 0) {
    alert("O número " + numeroInformado + " é POSITIVO.");
} else if (numeroInformado < 0) {
    alert("O número " + numeroInformado + " é NEGATIVO.");
} else {
    alert("O número digitado foi ZERO.");
}
console.log("Número informado:", numeroInformado);

let idadeNadador = Number(prompt("Ex 13 - Digite a idade do nadador:"));
if (idadeNadador >= 5 && idadeNadador <= 7) {
    alert("Categoria: Infantil A");
} else if (idadeNadador >= 8 && idadeNadador <= 11) {
    alert("Categoria: Infantil B");
} else if (idadeNadador >= 12 && idadeNadador <= 13) {
    alert("Categoria: Juvenil A");
} else if (idadeNadador >= 14 && idadeNadador <= 17) {
    alert("Categoria: Juvenil B");
} else if (idadeNadador >= 18) {
    alert("Categoria: Adulto");
} else {
    alert("Idade fora das categorias permitidas.");
}
console.log("Idade do nadador:", idadeNadador);

let usuario = prompt("Ex 14 - Digite o nome de usuário:");
let senha = prompt("Ex 14 - Digite a senha:");
if (usuario === "admin" && senha === "1234") {
    alert("Login efetuado com sucesso!");
} else {
    alert("Falha na autenticação.");
}
console.log("Tentativa de login com o usuário:", usuario);

let peso = Number(prompt("Ex 15 - Digite seu peso (kg):"));
let altura = Number(prompt("Ex 15 - Digite sua altura (ex: 1.75):"));
let imc = peso / (altura * altura);
alert("Seu IMC é: " + imc.toFixed(2));
console.log("Peso:", peso, "Altura:", altura, "IMC:", imc);