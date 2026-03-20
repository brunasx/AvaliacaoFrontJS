//Bruna Duarte: 2, 19, 13, 21
//function
//getElementById
//addEvenListener

// --------------- questao 2 ------------------
//2
 
// ---


 
function exemplo1(){

    const ValorHora = Number(prompt("Digite quantos voce ganha por hora:"))
const ValorHorasTrab = Number(prompt("Digite quantas horas voce trabalhou no mes:"))
const Salario = ValorHora * ValorHorasTrab
 
alert(" Seu salario no final do mes: R$" + Salario)

} // termina 

const buttonquestao1 =  document.getElementById("questao1")
buttonquestao1.addEventListener("click", () => { exemplo1() } )

// questao 2
//13
function exemplo2(){

   const num = Number(prompt('digite um numero, para verificar se é par ou impar:'))

    const resto = num % 2

    if (resto == 0) {
    alert("o numero informado é par")
} else {
    alert('o numero informado é impar')
}
 

}
const buttonquestao2 =  document.getElementById("questao2")
buttonquestao2.addEventListener("click", () => { exemplo2() } )

// questao 3
//21
//4 respostas “sim” → Suspeito
//5 a 7 respostas “sim” → Possível criminoso
//8 respostas “sim” → Assassino
//Menos de 4 respostas “sim” → Inocente

function exemplo3(){
    
    const pergunta = Number(prompt("Trocou mensagens com a vítima?: "))
    const pergunta2 = Number(prompt("Esteve no local do crime?: "))
    const pergunta3 = Number(prompt("Mora perto da vítima?: "))
    const pergunta4 = Number(prompt("Devia dinheiro para a vítima?: "))
    const pergunta5 = Number(prompt("Trabalha ou já trabalhou com a vítima?: "))
    const pergunta6 = Number(prompt("Tinha relacionamento amoroso com a vítima?: "))
    const pergunta7 = Number(prompt("Ficou feliz com o que aconteceu?: "))
    const pergunta8 = Number(prompt("Possui arma de fogo?: "))



}

const buttonquestao3 =  document.getElementById("questao3")
buttonquestao3.addEventListener("click", () => { exemplo3() } )

//4
function exemplo4(){
    
   
    alert("decepcinoei :/")

}

const buttonquestao4 =  document.getElementById("questao4")
buttonquestao4.addEventListener("click", () => { exemplo4() } )

// input

function exemplo(){



}

const buttonExemplo =  document.getElementById("text")
buttonExemplo.addEventListener("click", () => { exemplo() } )



  
