let diaDaSemana = 3; // 1 = Segunda, 2 = Terça, 3 = Quarta, etc.
let nomeDia;

switch (diaDaSemana) {
    case 1:
        nomeDia = "Segunda-feira";
        break;
    case 2:
        nomeDia = "Terça-feira";
        break;
    case 3:
        nomeDia = "Quarta-feira";
        break;
    case 4:
        nomeDia = "Quinta-feira";
        break;
    case 5:
        nomeDia = "Sexta-feira";
        break;
    default:
        nomeDia = "Fim de semana!";
}

console.log("Hoje é: " + nomeDia); 
// Saída: Hoje é: Quarta-feira

let fruta = "maçã";

switch (fruta) {
    case "banana":
    case "maçã":
    case "pera":
        console.log("Esta fruta custa R$ 5,00 o quilo.");
        break;
    case "manga":
    case "abacaxi":
        console.log("Esta fruta custa R$ 8,00 o quilo.");
        break;
    default:
        console.log("Desculpe, não temos o preço desta fruta.");
}
// Saída: Esta fruta custa R$ 5,00 o quilo.