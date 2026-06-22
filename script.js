let tamanhoFonte = 200;

function aumentarFonte(){
    tamanhoFonte += 20;
    document.getElementById("texto").style.fontSize = tamanhoFonte + "px";
}
function diminuirFonte(){
    if (tamanhoFonte > 25){
        tamanhoFonte -= 20;
        document.getElementById("texto").style.fontSize = tamanhoFonte + "px";
    }
}

function ativarContraste(){
 document.body.classList.toggle("contraste")
}