/**
 * CalculadoraCmd - Clase que expone la operación `calcular` para realizar
 * operaciones aritméticas básicas desde la línea de comandos.
 *
 * Operaciones soportadas: 'sumar', 'restar', 'multiplicar', 'dividir', 'potencia'.
 *
 * Ejemplo de uso desde la línea de comandos:
 * node calculadora.js sumar 4 5 // => 9
 */
class CalculadoraCmd {
    constructor(){
    }

    /**
     * Suma dos números.
     * @private
     * @param {number} a - Primer sumando.
     * @param {number} b - Segundo sumando.
     * @returns {number} Resultado de a + b.
     */
    #sumar(a, b){
        return a + b;
    }

    /**
     * Resta dos números (a - b).
     * @private
     * @param {number} a - Minuendo.
     * @param {number} b - Sustraendo.
     * @returns {number} Resultado de a - b.
     */
    #restar(a, b){
        return a - b;
    }

    /**
     * Multiplica dos números.
     * @private
     * @param {number} a - Primer factor.
     * @param {number} b - Segundo factor.
     * @returns {number} Resultado de a * b.
     */
    #multiplicar(a, b){
        return a * b;
    }

    /**
     * Divide dos números (a / b).
     * @private
     * @param {number} a - Dividendo.
     * @param {number} b - Divisor.
     * @throws {Error} Si b === 0.
     * @returns {number} Resultado de a / b.
     */
    #dividir(a, b){
        if(b === 0){
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    }

    /**
     * Calcula la potencia a^b.
     * @private
     * @param {number} a - Base.
     * @param {number} b - Exponente.
     * @returns {number} Resultado de Math.pow(a, b).
     */
    #potencia(a, b){
        return Math.pow(a, b);
    }

    /**
     * Ejecuta una operación aritmética sobre dos operandos.
     *
     * @param {"sumar"|"restar"|"multiplicar"|"dividir"|"potencia"} strOperacion - Nombre de la operación.
     * @param {number} a - Primer operando (número).
     * @param {number} b - Segundo operando (número).
     * @returns {number|string} Resultado numérico de la operación o mensaje de error en caso de datos inválidos.
     * @example
     * // node calculadora.js multiplicar 6 7
     * // => 42
     */
    calcular(strOperacion, a, b){
        const validez = this.#validarDatos(strOperacion, a, b);
        if(validez !== true){
            return validez;
        }
        
        switch(strOperacion){
            case 'sumar':
                return this.#sumar(a, b);
            case 'restar':
                return this.#restar(a, b);
            case 'multiplicar':
                return this.#multiplicar(a, b);
            case 'dividir':
                return this.#dividir(a, b);
            case 'potencia':
                return this.#potencia(a, b);
            default:
                return "Operación no reconocida";
        }
    }

    /**
     * Valida los datos de entrada para la calculadora.
     * @private
     * @param {string} strOperacion - Operación solicitada.
     * @param {number} a - Primer operando.
     * @param {number} b - Segundo operando.
     * @returns {true|string} Retorna true si los datos son válidos, o un mensaje de error (string) en caso contrario.
     */
    #validarDatos(strOperacion, a, b){
        if(isNaN(a) || isNaN(b)){
            return "Los operandos deben ser números";
        }
        if(strOperacion === 'dividir' && b === 0){
            return "No se puede dividir por cero";
        }
        if(['sumar', 'restar', 'multiplicar', 'dividir', 'potencia'].includes(strOperacion) === false){
            return "Operación no reconocida";
        }
        return true;
    }
    
}

const operacion = process.argv[2];
const calculadora = new CalculadoraCmd();
const a = parseFloat(process.argv[3]);
const b = parseFloat(process.argv[4]);
console.log(calculadora.calcular(operacion, a, b));
