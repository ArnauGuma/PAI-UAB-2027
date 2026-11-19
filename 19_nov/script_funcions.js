//3.1
// function parellOImparell(numero) {
//     if (numero % 2 === 0) {
//         return `El número ${numero} és parell.`;
//     } else {
//         return `El número ${numero} és imparell.`;
//     }
// }

// const resultat = parellOImparell(7);
// console.log(resultat);

//3.2
// function esAnyDeTraspas(any) {
//     return (any % 4 === 0 && any % 100 !== 0) || any % 400 === 0;
// }

// const anys = [1900, 2000, 2024, 2100];

// for (const any of anys) {
//     if (esAnyDeTraspas(any)) {
//         console.log(`L'any ${any} és de traspàs.`);
//     } else {
//         console.log(`L'any ${any} no és de traspàs.`);
//     }
// }

//3.3
function sumaInversosQuadrats(N) {
    let suma = 0;
    for (let n = 1; n <= N; n++) {
        suma += 1 / (n * n);
    }
    return suma;
}

const N = 10;
console.log(`La suma per a N = ${N} és ${sumaInversosQuadrats(N)}`);