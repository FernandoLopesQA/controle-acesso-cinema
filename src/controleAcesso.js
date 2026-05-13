export function validarAcessoCinema(idade, classificacao) {

    if (idade < 0 || idade == null) {
        return "Não Permitido"
    }

    if (classificacao == null) {
        return "Não Permitido"
    }

    if (classificacao == 'L') {
        return "Permitido"
    }
    else if (idade < parseInt(classificacao)) {
        return "Não Permitido"
    }
    else{
        return "Permitido"
    }

}