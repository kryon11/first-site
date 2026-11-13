const userName = prompt("Как вас зовут?")
const newParagraphHTML = 
    `<p class="gon">Привет, ${userName}!</p>`;
firstPar.insertAdjacentHTML('beforebegin', newParagraphHTML);
