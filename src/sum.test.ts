import { sum } from "./sum";

describe("Bloco de testes", () => {
    let result = 0

    beforeAll(() => {
        result = 3
        console.log(`Resultado antes do teste: ${result}`);
    })

    afterAll(() => {
        result = 0;
        console.log(`Resultado final apos o  teste: ${result}`);
    })


    it("soma", () => {
        const resultado = sum(1, 2);
        expect(resultado).toBe(result);
    })

})
