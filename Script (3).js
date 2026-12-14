document.getElementById("demo").innerHTML = "Pedrão";

    function Aumentar() {
        document.getElementById("demo").style.fontSize = "35px";
    }
    function Diminuir() {
        document.getElementById("demo").style.fontSize = "15px";
    }

    function desligar() {
        document.getElementById("lampada").src= "Img/Lampadaapagada.avif";
    }
    function ligar() {
        document.getElementById("lampada").src= "Img/Lampadaacesa.avif";
    }