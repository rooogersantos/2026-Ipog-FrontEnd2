/* let nome = "Roger"
var idade = 33
let peso = 58.200
let resposta = false
const PI = 3.14

console.log(nome)
console.log(idade)
console.log("Olá",nome)
console.log(`Olá ${nome}`)

nome = "Pedro"
console.log(`${nome} tem ${idade} anos e pesa ${peso} kg.`)

if(idade > 18){
    console.log("Maior de idade!")
}else{
    console.log("Menor de idade!")
}

for(let i=0; i<5; i++){
    console.log("Número:", i)
}

let count = 0
while(count < 5){
    console.log("Valor do count: ", count)
    count++
}

let contador = 0
do{
    console.log("Valor do contador", contador)
    contador++
}while(contador<5)

flag = true

var topico = "JavaScript"
if(flag){
    let topico = "React"
    console.log("Variável dentro do bloco:", topico)
}
console.log(topico) */

function saudacao(nome = "Fulano"){
    console.log("Olá", nome)
}
saudacao()

function calcular(x1, x2, operador){
    return eval(`${x1} ${operador} ${x2}`)
}
console.log(calcular(2, 8, "*"))

let soma = function(x1, x2){
    return x1+x2
}
console.log(soma(3, 3))

let dobrar = (num) => num*2
console.log(dobrar(7))