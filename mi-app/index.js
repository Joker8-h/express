const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`
    <pre>
calculadora!!

Opciones disponibles:
  1. Sumar
  2. Restar
  3. Multiplicar
  4. Dividir


    </pre>
  `);
});

app.get('/:op/:num1/:num2', (req, res) => {
    const { opciones, num1, num2 } = req.params;
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let resultado;

    if (isNaN(a) || isNaN(b)) {
        return res.send(<h2> Por favor ingresa los números.</h2>);
    }

    switch (opciones) {
        case '1':
            resultado = a + b;
            res.send(<h2> ${a} + ${b} = ${resultado}</h2>);
            break;
        case '2':
            resultado = a - b;
            res.send(<h2>${a} - ${b} = ${resultado}</h2>);
            break;
        case '3':
            resultado = a * b;
            res.send(<h2>${a} * ${b} = ${resultado}</h2>);
            break;
        case '4':
            if (b === 0) {
                res.send(<h2> No se puede dividir por 0.</h2>);
            } else {
                resultado = a / b;
                res.send(<h2> ${a} / ${b} = ${resultado}</h2>);
            }
            break;
        default:
            res.send(<h2> Opción incorrecta</h2>);
    }
});

app.listen(port, () => {
    console.log(` Servidor activo en http://localhost:${port}`);
});