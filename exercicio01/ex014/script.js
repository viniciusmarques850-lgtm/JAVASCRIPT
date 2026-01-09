function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
   var hora = data.getHours()
  

    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        img.src = 'fotomanha.png'
         document.body.style.background = '#EAABC4'

    } else if (hora >= 12 && hora <= 18) {
        img.src = 'fototarde.png'
        document.body.style.background = '#b67c2fe1'

    } else {
        img.src = 'fotonoite.png'
        document.body.style.background = '#01081F'
    }
}
