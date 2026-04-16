// EJERCICIO DE PRUEBAS UNITARIAS - KARMA - JASMINE
import { TestBed } from "@angular/core/testing"; //configura e inicializa entorno de pruebas
import { Suma } from "./suma"; //el servicio que quiero probar
import { provideBrowserGlobalErrorListeners } from "@angular/core";

/*
BLOQUE DE PRUEBAS : Agrupa las pruebad que usted quiera hacerle a una funcion
**describe**

CASO DE PRUEBAS: un caso individualque quiere testear
*/

/*
    1. definir el bloque de pruebas con describe
    2. configurar su entorno con TESBED y definir el servisio que quieren provideBrowserGlobalErrorListeners
    3. definir el caso de prueba 
*/

// 1. definir el bloque de pruebas con DESCRIBE
describe('Bloque de pruebas: Metodo suma', () =>  {

// 2. configurar su entorno con TESTBED y de finir el servicio que quieren probar
let service: Suma;

// coja mi metodo suma y llevelo al entorno de pruebas
beforeEach(() => {   // ejecutar estas lineas antes de cada caso de prueba
    TestBed.configureTestingModule({});
    service = TestBed.inject(Suma);
});


// 3.definir el caso de prueba
it('deberia sumar dos numeros positivos', () => {
    expect(service.metodoSuma(3, 2)).toBe(5); //define que DEBE pasar
});

it('deberia sumar dos numeros negativos', () => {
   expect(service.metodoSuma(-3,-5)).toBe(-8);

});
it('deberia sumar un numero positivo y un numero negativo', () => {
    expect(service.metodoSuma(-8,5)).toBe(-3);


});
    
});