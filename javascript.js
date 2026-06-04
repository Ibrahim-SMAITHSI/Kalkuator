// ...existing code...
var tampilan= document.getElementById("tampilan");

var angkaTombol= document.getElementsByClassName("angka");

var operatorTombol= document.getElementsByClassName("operator");

var samaDenganTombol= document.getElementsByClassName("sama-dengan");

var resetTombol= document.getElementsByClassName("reset");

var sementara= "";
var operator= "";
var angka1= null;
var angka2= null;
var hasilBaru= false;


//event angka dan titik
for(let i=0; i<angkaTombol.length; i++){
    angkaTombol[i].addEventListener("click",function(){
       if(hasilBaru) {
        sementara = "";
        hasilBaru = false;
       }
       sementara += this.textContent;
       if (tampilan) tampilan.value = sementara;
    });
}

// 2. Tombol operator
for (let i = 0; i < operatorTombol.length; i++) {
    operatorTombol[i].addEventListener("click", function() {
        if(sementara === "" && this.textContent !== "-") {
            return;
        }

        if (operator !== "") {
            return;
        }

        angka1 = parseFloat(sementara);
        operator = this.textContent;
        sementara = "";
        if (tampilan) tampilan.value = "";
    });
}

// Event tombol sama dengan
for (let k = 0; k < samaDenganTombol.length; k++) {
    samaDenganTombol[k].addEventListener("click", function() {
        // Stop proses berikutnya jika operator dan data sementara tidak ada
        if (operator === "" || sementara === "") {
            return;
        }
        angka2 = parseFloat(sementara);
        var hasil = 0;

        if(operator === "+") {
            hasil = angka1 + angka2;
        } else if (operator === "-") {
            hasil = angka1 - angka2;
        } else if (operator === "x") {
            hasil = angka1 * angka2;
        } else if (operator === "/") {
            hasil = angka1 / angka2;
        } else {
            return;
        }

        if (tampilan) tampilan.value = hasil;
        sementara = String(hasil);
        angka1 = null;
        angka2 = null;
        operator = "";
        hasilBaru = true;
    });
} 

// Event tombol reset
for (let r = 0; r < resetTombol.length; r++) {
    resetTombol[r].addEventListener("click", function() {
        if (tampilan) tampilan.value = "";
        sementara = "";
        operator = "";
        angka1 = null;
        angka2 = null;
        hasilBaru = false;
    });
}
// ...existing code...