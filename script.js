let field = document.querySelector(".field")
for (let i = 0; i < 450; i += 1) {
    let sell = document.createElement('div')
    sell.classList.add('sell')
    field.appendChild(sell)
}
let zalivka = false
let current_color = 'rgb(0, 0, 0)'
let defolt_color = 'rgb(62,62,62)'
let color_map = {
    'red': 'rgb(255, 0, 0)',
    'yellow': 'rgb(255, 255, 0)',
    'blue': 'rgb(0, 0, 255)',
    'black': 'rgb(0, 0, 0)',
    'white': 'rgb(255, 255, 255)'
}
let colors = [
    'rgb(255, 0, 0)', 'rgb(255, 255, 0)', 'rgb(0, 0, 255)', 'rgb(0, 0, 0)', 'rgb(255, 255, 255)'
]
let sells = document.querySelectorAll('.sell')
for (let i = 0; i < sells.length; i += 1) {
    let sell = sells[i]
    sell.addEventListener('click', function() {
        sell.style.backgroundColor = current_color
    })
    sell.addEventListener('mouseover', function() {
        if (is_click) {
            sell.style.backgroundColor = current_color
        }
    })
    sell.addEventListener('mousedown', function() {
        if (zalivka) {
            for (let j = 0; j < sells.length; j += 1) {
                sells[j].style.backgroundColor = current_color

            }

        }
        else {
            sell.style.backgroundColor = current_color
        }
    })
}
let colorsells = document.querySelectorAll('.colorsell')
for (let i = 0; i < colorsells.length; i += 1) {
    let colorsell = colorsells[i]
    colorsell.addEventListener('click', function() {
        zalivka = false
        let color_class = ''
        if (colorsell.classList.contains('red')) color_class = 'red';
        else if (colorsell.classList.contains('yellow')) color_class = 'yellow';
        else if (colorsell.classList.contains('blue')) color_class = 'blue';
        else if (colorsell.classList.contains('black')) color_class = 'black';
        else if (colorsell.classList.contains('white')) color_class = 'white';
        current_color = color_map[color_class]
        document.querySelector('.selected').classList.remove('selected')
        colorsell.classList.add('selected')
    })
}

let is_click = false
document.addEventListener('mousedown', function() {
    is_click = true
})
document.addEventListener('mouseup', function() {
    is_click = false
})

document.querySelector('.eraser').addEventListener('click', function() {
    zalivka = false 
    current_color = defolt_color
    document.querySelector('.selected').classList.remove('selected')
    this.classList.add('selected')
})

document.querySelector('.filltool').addEventListener('click', function() {
    zalivka = true
    document.querySelector('.selected').classList.remove('selected')
    this.classList.add('selected')
})

setInterval(function() {
    let result = ''
    let allsell = document.querySelectorAll('.sell')
    for (let i = 0; i < allsell.length; i += 1) {
        let sell = allsell[i]
        let color = sell.style.backgroundColor
        let color_index = '0'
        for (let j = 0; j < colors.length; j += 1) {
            if (color === colors[j]) {
                color_index = j.toString()
                break
            }

        }
        result += color_index
    }
    document.cookie = `pixsel-result = ${result}; max-age = 100000`

}, 60000)

function GetResultFromCookie() {
    let cookies = document.cookie.split('; ')
    for (let i = 0; i < cookies.length; i += 1) {
        let cookie = cookies[i].split('=')
        if (cookie[0] == 'pixsel-result') {
            return cookie[1]
        }
    }
    return ''
}

let result_from_cookie = GetResultFromCookie()
if (result_from_cookie != '') {
    let all_sells = document.querySelectorAll('.sell')
    for (let i = 0; i < 450; i += 1) {
        all_sells[i].style.backgroundColor = colors[parseInt(result_from_cookie[i])]
    }
}

document.querySelector('.save-tool').addEventListener('click', function() {
    domtoimage.toJpeg(field, {quality: 1})
    .then(function (dataUrl) {
        var img = new Image();
        img.src = dataUrl;
        let link = document.createElement('a');
        link.download = 'pixel.jpg';
        link.href = dataUrl;
        link.click();
    });
});









