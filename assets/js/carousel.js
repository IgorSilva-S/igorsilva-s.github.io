let carouselNum = 0
let runInt

let projects = [
    {
        'name': 'Space Of Ghosts',
        'imageURL': '/assets/img/SOG.png'
    },
    {
        'name': 'WatchViewOS',
        'imageURL': '/assets/img/WatchViewOS.png'
    },
    {
        'name': 'Hora Certa',
        'imageURL': '/assets/img/HoraCerta.png'
    },
    {
        'name': 'Dream Viewer (Luciano + Igor)',
        'imageURL': '/assets/img/DreamViewer.png'
    }
]

const carouselImage = document.getElementById('carousel').querySelectorAll('img')
const carouselName = document.getElementById('carousel').querySelectorAll('p')

// Carousel move
let imgTO, nameTO

function moveCarousel() {
    clearTimeout(imgTO)
    clearTimeout(nameTO)
    carouselImage.forEach((i, idx) => {
        try {
            let newIdx = idx + carouselNum
            i.style.opacity = '0'
            imgTO = setTimeout(() => {
                i.src = projects[newIdx].imageURL
                i.removeAttribute('style')
            }, 300);
        } catch {

        }
    })

    carouselName.forEach((n, idx) => {
        try {
            let newIdx = idx + carouselNum
            n.style.opacity = '0'
            nameTO = setTimeout(() => {
                n.innerText = projects[newIdx].name
                n.removeAttribute('style')
            }, 300);
        } catch {

        }
    })
}

const nextBtn = document.getElementById('nextButton')

nextBtn.addEventListener('click', () => {
    let len = projects.length - 3
    carouselNum++
    if (carouselNum > len) {
        carouselNum = 0
    }
    moveCarousel()
})

const prevBtn = document.getElementById('previousButton')

prevBtn.addEventListener('click', () => {
    let len = projects.length - 3
    carouselNum--
    if (carouselNum < 0) {
        carouselNum = len
    }

    moveCarousel()
})