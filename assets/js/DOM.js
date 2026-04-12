document.addEventListener('DOMContentLoaded', () => {
    let len = projects.length
    let randNum = Math.floor(Math.random() * len)
    heroBanner.style.backgroundImage = `url(${projects[randNum].imageURL})`

    if (len <= 3) {
        prevBtn.style.display = 'none'
        nextBtn.style.display = 'none'
        let carouselItens = document.getElementById('carousel').querySelectorAll('.carouselItem')
        if (len == 2) {
            carouselItens[2].style.display = 'none'
        } else if (len == 1) {
            carouselItens[2].style.display = 'none'
            carouselItens[1].style.display = 'none'
        }
    } else {
        projects.push(projects[0], projects[1])
        runInt = setInterval(() => {
            let moveLen = projects.length - 3
            carouselNum++
            if (carouselNum > moveLen) {
                carouselNum = 0
            }
            moveCarousel()
        }, 5000);
    }

    carouselImage.forEach((i, idx) => {
        try {
            console.log(idx)
            i.src = projects[idx].imageURL
        } catch {

        }
    })

    carouselName.forEach((n, idx) => {
        try {
            n.innerText = projects[idx].name
        } catch {

        }
    })
})