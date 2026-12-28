
function verificar() {
    var data = new Date()
    var ano = data.getFullYear()

    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')

    if (fano.value.length == 0 || Number(fano.value) > ano || Number(fano.value) <= 0) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
        return
    }

    var fsex = document.getElementsByName('radsex')
    var idade = ano - Number(fano.value)
    var genero = ''

    var img = document.createElement('img')
    img.setAttribute('id', 'foto')
    img.setAttribute('alt', 'Pessoa representando a faixa etária')

    if (fsex[0].checked) {
        genero = 'Homem'

        if (idade < 10) {
            img.setAttribute('src', 'fotocriancaM.png')
        } else if (idade < 21) {
            img.setAttribute('src', 'jovemM.png')
        } else if (idade < 50) {
            img.setAttribute('src', 'homem.png')
        } else {
            img.setAttribute('src', 'idoso.png')
        }

    } else {
        genero = 'Mulher'

        if (idade < 10) {
            img.setAttribute('src', 'fotocriancaF.png')
        } else if (idade < 21) {
            img.setAttribute('src', 'jovemF.png')
        } else if (idade < 50) {
            img.setAttribute('src', 'mulher.png')
        } else {
            img.setAttribute('src', 'idosa.png')
        }
    }

    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
    res.appendChild(img)
}
