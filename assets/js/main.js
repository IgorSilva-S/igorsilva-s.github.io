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
