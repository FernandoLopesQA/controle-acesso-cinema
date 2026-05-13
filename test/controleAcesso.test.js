import { validarAcessoCinema } from '../src/controleAcesso.js'
import assert from 'node:assert'

//idade = numerico
//classificacao = L, 10, 12, 14, 16, 18

describe('Testando funções de acesso ao cinema', () => {

    it('Idade deve ser positiva', () => {
        let respostaAcesso = validarAcessoCinema(-1, "L")
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Classificação livre deve ser permitida para todas as idades', () => {
        let respostaAcesso = validarAcessoCinema(10, "L")
        assert.equal(respostaAcesso, "Permitido")
    })

    it('Se Idade for nula deve ser Não Permitido', () => {
        let respostaAcesso = validarAcessoCinema(null, "L")
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Se Classificação for nula deve ser Não Permitido', () => {
        let respostaAcesso = validarAcessoCinema(15, null)
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Verificar que quando uma idade é inferior a classificação retorna Não Permitido', () => {
        let respostaAcesso = validarAcessoCinema(10, 16)
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Verificar que quando uma idade é igual a classificação retorna Permitido', () => {
        let respostaAcesso = validarAcessoCinema(16, 16)
        assert.equal(respostaAcesso, "Permitido")
    })
})