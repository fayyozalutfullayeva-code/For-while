let son = [6, 7, 8, 20, 45, 76, 24, 90, 88, 71];
let juftSon = [];
for (let i = 0; i < son.length; i++) {
    if (son[i] % 2 === 0) {
        juftSon.push(son[i]);
    }
} 
console.log(son, 'boshlanishdagi array');
console.log(juftSon, 'juft qilib ajratilgan array');
