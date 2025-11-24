const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tipoOperacion = {
    valida: 0,
    vacia: 1,
    compleja: 2,
    invalida: 3
}


class Calculadora{
    constructor(){
    }

    #sumar(a, b){
        return a + b;
    }

    #restar(a, b){
        return a - b;
    }

    #multiplicar(a, b){
        return a * b;
    }

    #dividir(a, b){
        if(b === 0){
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    }

    #potencia(a, b){
        return Math.pow(a, b);
    }

    #calcularCompleja(strOperacion){
        return eval(strOperacion);
    }

    calcular(strOperacion){
        const validez = this.#validarDatos(strOperacion);

        if(validez === tipoOperacion.compleja){
            return this.#calcularCompleja(strOperacion);
        }
        if(strOperacion.includes('+')){
            const [a, b] = this.#obtenerOperandos(strOperacion, 'sumar');
            return this.#sumar(a, b);
        };

        if(strOperacion.includes('-')){
            const [a, b] = this.#obtenerOperandos(strOperacion, 'restar');
            return this.#restar(a, b);
        };
        if(strOperacion.includes('*')){
            const [a, b] = this.#obtenerOperandos(strOperacion, 'multiplicar');
            return this.#multiplicar(a, b);
        };
        if(strOperacion.includes('/')){
            const [a, b] = this.#obtenerOperandos(strOperacion, 'dividir');
            return this.#dividir(a, b);
        };
        if(strOperacion.includes('^')){
            const [a, b] = this.#obtenerOperandos(strOperacion, 'potencia');
            return this.#potencia(a, b);
        };
        throw new Error("Operación no reconocida");
    }

    #validarDatos(strOperacion){
        strOperacion = strOperacion.trim();
        const validez = this.#detectarOperacion(strOperacion);
        if(validez === tipoOperacion.vacia){
            throw new Error("Operación vacía");
        }
        if(validez === tipoOperacion.invalida){
            throw new Error("Operación inválida");
        }
        return validez;
    }


    #detectarOperacion(strOperacion){
        const operadores = ['+', '-', '*', '/', '^'];
        const simbolo = operadores.filter(op => strOperacion.includes(op));
        if(simbolo.length === 0)return tipoOperacion.vacia;
        if(simbolo.length > 1)return tipoOperacion.compleja;
        if(strOperacion.split(simbolo[0]).length === 2)return tipoOperacion.valida;
        if(strOperacion.split(simbolo[0]).length > 2)return tipoOperacion.compleja;
        return tipoOperacion.invalida;
    }

    #obtenerOperandos(strOperacion, simbolo){
        const partes = strOperacion.split({
            'sumar': '+',
            'restar': '-',
            'multiplicar': '*',
            'dividir': '/',
            'potencia': '^'
        }[simbolo]);
        if(partes.length !== 2){
            throw new Error("Operación mal formada");
        }
        const a = parseFloat(partes[0].trim());
        const b = parseFloat(partes[1].trim());
        if(isNaN(a) || isNaN(b)){
            throw new Error("Operación mal formada");
        }
        return [a, b];
    }
}


const calcular = () => {
    rl.question('Ingrese la operación a realizar (ejemplo: 3 + 4) o Enter vacío para salir:', (input) => {
        const calculadora = new Calculadora();
        try{
            if(input.length === 0){
                salir = true;
                rl.close();
                console.log("Saliendo de la calculadora.");
            }else{
                const resultado = calculadora.calcular(input);
                console.log(`El resultado es: ${resultado}`);
                calcular();
            }
        }catch(error){
            console.error(`Error: ${error.message}`);
            calcular();
        }
    });
}

calcular();