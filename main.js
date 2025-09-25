const contentElement    = document.getElementById("content");
const searchInput       = document.getElementById("searchInput");
const foundElement      = document.getElementById('found');
const searchButton      = document.getElementById("searchBtn");
const positionElement   = document.getElementById('position');
const totalElement      = document.getElementById('total');
const highlightElement  = document.getElementsByClassName('highlight');
const originalString    = contentElement.innerHTML;


function highlight (element,originalString, cari) {
    if(cari.length > 0) {
        let regularExpression = new RegExp(cari.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), "gi"); //jika ada simbol karakter tambahkan replace
        let matches = originalString.match(regularExpression) || [];
        // 2. Hitung jumlah kata yang ditemukan
        console.log("Jumlah kata ditemukan:", matches.length);
        let stringBaru = originalString.replace(regularExpression, "<span class= 'highlight'>" + cari + "</span>")
        element.innerHTML = stringBaru;
    } else {
        //tidak mencari apapun
        element.innerHTML = originalString;
    }
}

function foundWord() {
    if (highlightElement.length > 0) {
        foundElement.style.display = 'inline';
        totalElement.innerText = highlightElement.length; //jumlah kata yg di temukan
        indicator(1); //default 1
    } else {
        foundElement.style.display = 'none';
    }
}

function indicator(posisiSekarang) {
    if(posisiSekarang > highlightElement.length || posisiSekarang == 0) {
        return false;  //kalau di akhir atau di awal pencarian tidak bisa next atau prev lagi
    }

    removeCurrentIndicator()

    highlightElement[posisiSekarang -1 ].id = posisiSekarang
    highlightElement[posisiSekarang -1 ].classList.add('active');
    positionElement.innerText = posisiSekarang
    window.location.hash = '#' + posisiSekarang
}

function prev() {
    indicator(parseInt(positionElement.innerText) - 1)
}

function next() {
    indicator(parseInt(positionElement.innerText) + 1)
}

function removeCurrentIndicator(posisiSekarang) {
    if(highlightElement[parseInt(positionElement.innerText) - 1]) {
        highlightElement[parseInt(positionElement.innerText) - 1].classList.remove('active');
    }
}

searchButton.addEventListener("click",function() {
    highlight(content, originalString, searchInput.value)
    foundWord() //hitung jumlah kata yang di temukan
})