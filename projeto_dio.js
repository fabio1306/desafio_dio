// Lendo nome e XP do herói
let nome = gets(); // primeiro input
let xp = parseInt(gets()); // segundo input, convertido para número

let nivel = "";

// Estrutura de decisão para definir o nível
if (xp < 1000) {
    nivel = "Ferro";
} else if (xp <= 2000) {
    nivel = "Bronze";
} else if (xp <= 5000) {
    nivel = "Prata";
} else if (xp <= 7000) {
    nivel = "Ouro";
} else if (xp <= 8000) {
    nivel = "Platina";
} else if (xp <= 9000) {
    nivel = "Ascendente";
} else if (xp <= 10000) {
    nivel = "Imortal";
} else {
    nivel = "Radiante";
}

// Saída no formato pedido
print(`O Herói de nome ${nome} está no nível de ${nivel}`);
