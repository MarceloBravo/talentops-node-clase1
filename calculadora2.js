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

/**
 * @class Calculadora
 * @description Clase para realizar operaciones aritméticas
 */
class CalculadoraClass{
    constructor(){
    }

    /**
     * @method #sumar
     * @description Suma dos números
     * @param {number} a - El primer número
     * @param {number} b - El segundo número
     * @returns {number} La suma de los dos números
     */
    #sumar(a, b){
        return a + b;
    }

    /**
     * @method #restar
     * @description Resta dos números
     * @param {number} a - El primer número
     * @param {number} b - El segundo número
     * @returns {number} La resta de los dos números
     */
    #restar(a, b){
        return a - b;
    }

    /**
     * @method #multiplicar
     * @description Multiplica dos números
     * @param {number} a - El primer número
     * @param {number} b - El segundo número
     * @returns {number} El producto de los dos números
     */
    #multiplicar(a, b){
        return a * b;
    }

    /**
     * @method #dividir
     * @description Divide dos números
     * @param {number} a - El primer número
     * @param {number} b - El segundo número
     * @returns {number} El cociente de los dos números
     * @throws {Error} Si se intenta dividir por cero
     */
    #dividir(a, b){
        if(b === 0){
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    }

    /**
     * @method #potencia
     * @description Eleva un número a una potencia
     * @param {number} a - La base
     * @param {number} b - El exponente
     * @returns {number} El resultado de la potencia
     */
    #potencia(a, b){
        return Math.pow(a, b);
    }

    /**
     * @method #calcularCompleja
     * @description Calcula una operación compleja
     * @param {string} strOperacion - La operación a calcular
     * @returns {number} El resultado de la operación
     */
    #calcularCompleja(strOperacion){
        return eval(strOperacion);
    }

    /**
     * @method calcular
     * @description Realiza una operación aritmética
     * @param {string} strOperacion - La operación a realizar
     * @returns {number} El resultado de la operación
     * @throws {Error} Si la operación no es reconocida
     */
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

    /**
     * @method #validarDatos
     * @description Valida la operación a realizar
     * @param {string} strOperacion - La operación a validar
     * @returns {number} El tipo de operación
     * @throws {Error} Si la operación es vacía o inválida
     */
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


    /**
     * @method #detectarOperacion
     * @description Detecta el tipo de operación
     * @param {string} strOperacion - La operación a detectar
     * @returns {number} El tipo de operación
     */
    #detectarOperacion(strOperacion){
        const operadores = ['+', '-', '*', '/', '^'];
        const simbolo = operadores.filter(op => strOperacion.includes(op));
        if(simbolo.length === 0)return tipoOperacion.vacia;
        if(simbolo.length > 1)return tipoOperacion.compleja;
        if(strOperacion.split(simbolo[0]).length === 2)return tipoOperacion.valida;
        if(strOperacion.split(simbolo[0]).length > 2)return tipoOperacion.compleja;
        return tipoOperacion.invalida;
    }

    /**
     * @method #obtenerOperandos
     * @description Obtiene los operandos de una operación
     * @param {string} strOperacion - La operación
     * @param {string} simbolo - El símbolo de la operación
     * @returns {Array<number>} Los operandos
     * @throws {Error} Si la operación está mal formada
     */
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

/**
 * @function calcular
 * @description Inicia la calculadora
 */
const calcular = () => {
    rl.question('Ingrese la operación a realizar (ejemplo: 3 + 4) o Enter vacío para salir:', (input) => {
        const calculadora = new CalculadoraClass();
        try{
            if(input.length === 0){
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