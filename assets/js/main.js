// Adjust header
window.addEventListener('scroll', () => {
    let posi = window.pageYOffset
    let header = document.getElementById('header')
    if (posi > 120) {
        header.classList.add('fullHeader')
    } else {
        header.classList.remove('fullHeader')
    }
})

//Hero Banner
const heroBanner = document.getElementById('hero')
const heroMask = document.getElementById('heroMask')

heroMask.addEventListener('dblclick', () => {
    let len = projects.length
    let randNum = Math.floor(Math.random() * len)
    heroBanner.style.backgroundImage = `url(${projects[randNum].imageURL})`
})

//User image 
const userImage = document.getElementById('userImage')
let isUserImageChanged = false
userImage.addEventListener('dblclick', () => {
    if (!isUserImageChanged) {
        userImage.style.backgroundImage = "url('./assets/img/i/miiI.png')"
        isUserImageChanged = true
    } else {
        userImage.removeAttribute('style')
        isUserImageChanged = false
    }
})
