//1
let nome ="André"
console.log(nome)

console.log("------------------------------------------------------------")

//2
let sobrenome = "Pavanelli"
console.log(nome + sobrenome)
console.log("------------------------------------------------------------")
//3
let parte1 = "oi, você"
let parte2 = "está bem?"
console.log(parte1 + parte2)

console.log("------------------------------------------------------------")

//4
let escola ={
    nomE: "Senai" ,
    unidade: "Hermenegildo"
}
console.log(escola.nomE)
console.log("------------------------------------------------------------")

//5
let parte01 = "hoje o dia "
let parte02 = "está ensolarado"
console.log(parte01 + parte02)
console.log("------------------------------------------------------------")
//6

let usuario = "Larissa"
console.log(`Bem vindo(a) ${usuario}.`)

console.log("------------------------------------------------------------")
//7

let tamanho ="Paralelepipedo"
console.log(tamanho.length)
console.log("------------------------------------------------------------")

//8
let maiusculo = "caramelo"
console.log(maiusculo.toUpperCase())
console.log("------------------------------------------------------------")


//9
let minusculo = "CARRO"
console.log(minusculo.toLowerCase())
console.log("------------------------------------------------------------")


//10

let cidade = "São Paulo"
console.log(nome + cidade)
console.log("------------------------------------------------------------")



//  NUMEROS


//1
let n1 = 12
let n2 = 20
soma = n1 + n2
console.log(`${n1} + ${n2} é igual a ${soma}`)
console.log("------------------------------------------------------------")


//2

let n3 = 120
let n4 = 77
subtracao = n3 - n4
console.log(`${n3} - ${n4} é igual a ${subtracao}`)
console.log("------------------------------------------------------------")

//3

let n5 = 4
let n6 = 8
mult = n5 * n6
console.log(`${n5} x ${n6} é igual a ${mult}`)
console.log("------------------------------------------------------------")


//4
let n7 = 100
let n8 = 4
div = n7/  n8
console.log(`${n7} / ${n8} é igual a ${div}`)
console.log("------------------------------------------------------------")


//1
let variavel = true
console.log(variavel)

console.log("------------------------------------------------------------")


//2
let numero = 7
if (numero >=10){
    console.log(numero+"é maior que 10")
}
else{
    console.log(numero+" é menor que 10")


}
//3
let age = 17
if (age >=18){
    console.log(`Você tem ${age} anos, você é maior de idade`)
}
else{
    console.log(`Você tem ${age} Você é menor de idade`)

}



//array é uma lista que pode armazenar varios valores

let frutas = ["Maçã","Banana", "Manga"]; //cria lista
console.log(frutas[2]);
console.table(frutas);

frutas.push("morango");//adiciona
console.log(frutas);
console.table(frutas);

// frutas.pop(0); //remove o ultimo
// console.table(frutas);

// frutas.splice(2);
// console.table(frutas);




let animais=["Pato", "Tartaruga","Macaco"];

console.table(animais);

animais.push("arara")
animais.push("Galinha")
animais.push("leão")
console.table(animais)



