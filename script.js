let title = document.getElementById('title')
let score = document.getElementById('score')
let catImg = document.getElementById('catImg')
let audios = document.getElementsByTagName('audio')
let audioNumber = Math.floor(Math.random() * 3)
let scoreCounter = 0

audios[0].playbackRate = 2
audios[1].playbackRate = 2
audios[2].playbackRate = 2

document.body.onclick = function () {
    audios[audioNumber].pause()
    audios[audioNumber].currentTime = 0
    audios[audioNumber].play()
    audioNumber = Math.floor(Math.random() * 3)
    let r = Math.random() * 255
    let g = Math.random() * 255
    let b = Math.random() * 255
    document.body.style.backgroundColor = 'rgb(' + r + ',' + g + ',' + b + ')'
    score.innerHTML = '67 score: ' + ++scoreCounter
    if (scoreCounter > 66) {
        catImg.style.opacity = '1'
    }

    if (scoreCounter > 67) {
        catImg.style.opacity = '0'
        scoreCounter = 0
        catImg.src = 'https://cataas.com/cat/says/hello?' + Math.random()
    }
}
