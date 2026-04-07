// const readline = require('readline-sync')

// let nome = readline.question("digite seu nome: ")

// console.log(`seu nome é: ${nome}`)

//importa a biblioteca readline-sync

//solicita melhor os dado dos usuarios
// let nome = readline.question("informe seu nome: ")

//solicita os dados dos usuarios
const readline = require("readline-sync")


let  nome = readline.question("informe seu nome: ")
let curso = readline.question("informe o curso: ")
let idade = readline.questionInt("informe sua idade")


console.log(" ========== SISTEMA DE CADASTRO ==========")
console.log(`NOME DO USUARIO: ${nome} `)
console.log(`CURSO DO USUARIO: ${curso} `)
console.log(`IDADE DO USUARIO: ${idade} `)