const screen = document.querySelector('.screen')

const limiterDecimal = (e) => {
    return Math.round(e * 100) / 100
}

const calculer = (e) => {
    if(e.target.id == "erase"){
        screen.textContent = ""
    } else if (e.target.id == "result"){
        const resultat = eval(screen.innerHTML)
        screen.innerHTML = limiterDecimal(resultat)
    } else {
        const nbChar = screen.textContent.split("")
        if(nbChar.length < 12){
            screen.textContent += e.target.innerHTML
        } else {
            screen.textContent = "Calcul trop long"
        }
    }
}

addEventListener("click", (e) => {
    if(e.target.classList.value == "boutton"){
        calculer(e)
    }
})