//b) Elaborar um programa para uma pizzaria, o qual leia o valor total de
//uma conta e quantos clientes vão pagá-la.Calcule e informe o valor a ser
//pago por cliente.
//Exemplo:
//Valor da Conta R$: 90.00
//Números de cliente r$: 30.00

let Valortotal = Number(prompt("valor da conta"))
let NumCliente = Number(prompt("Numero de Cliente"))
let ValorPorCliente = Valortotal / NumCliente

alert ("valor por cliente é" + ValorPorCliente)
