document.addEventListener("DOMContentLoaded", function () {
const form = document.querySelector(".cv-form");
const mygtukas = form.querySelector("button[type='submit']");
const isvalyti = document.getElementById("isvalyti");
isvalyti.addEventListener("click", function () {
    form.reset();
    mygtukas.disabled = true;
});
const laukeliai = form.querySelectorAll("input, textarea");
const telefonas = form.querySelector("input[name='telefonas']");
telefonas.addEventListener("input", function () {
    let skaiciai = telefonas.value.replace(/\D/g,"");
    if (skaiciai.startsWith("370")) {
        skaiciai = skaiciai.substring(3);
    }
    skaiciai = skaiciai.substring(0, 8);
    if (skaiciai.length > 3) {
        telefonas.value = "+370 " + skaiciai.substring(0,3) + " " + skaiciai.substring(3);
    } else {
        telefonas.value = "+370 " + skaiciai;
    }
});
laukeliai.forEach(function (laukelis) {
    laukelis.addEventListener("input", function (){
        if (!laukelis.checkValidity()) {
            laukelis.style.border ="1px solid red";
        } else {
            laukelis.style.border = "";
        }
    });
});
form.addEventListener("input", function () {
    mygtukas.disabled =!form.checkValidity();
});
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const vardas = document.querySelector("input[name='vardas']").value;
    const pavarde = document.querySelector("input[name='pavarde']").value;
    const email = document.querySelector("input[name='email']").value;
    const telefonas = document.querySelector("input[name='telefonas']").value;
    const adresas = document.querySelector("input[name='adresas']").value;
    const vertinimas1 = Number(document.querySelector("input[name='vertinimas1']").value);
    const vertinimas2 = Number(document.querySelector("input[name='vertinimas2']").value);
    const vertinimas3 = Number(document.querySelector("input[name='vertinimas3']").value);
    const duomenys = {
        vardas: vardas,
        pavarde: pavarde,
        email: email,
        telefonas: telefonas,
        adresas: adresas,
        vertinimas1: vertinimas1,
        vertinimas2: vertinimas2,
        vertinimas3: vertinimas3
    };
    console.log(duomenys);
    const vidurkis = (vertinimas1 + vertinimas2 + vertinimas3) / 3;
    const vidurkisSuapvalintas = vidurkis.toFixed(2);
    console.log("Vertinimų vidurkis:", vidurkis);
    let rezultatas = form.querySelector(".form-result");
    if (!rezultatas) {
        rezultatas = document.createElement("div");
        rezultatas.className = "form-result";
        form.appendChild(rezultatas);
    }
    rezultatas.innerHTML = `
    <div>Vardas: ${duomenys.vardas}</div>
    <div>Pavardė: ${duomenys.pavarde}</div>
    <div>email: ${duomenys.email}</div>
    <div>Tel. Numeris: ${duomenys.telefonas}</div>
    <div>Adresas: ${duomenys.adresas}</div>
    <div>Vertinimas 1: ${duomenys.vertinimas1}</div>
    <div>Vertinimas 2: ${duomenys.vertinimas2}</div>
    <div>Vertinimas 3: ${duomenys.vertinimas3}</div>
    <div>Vertinimų vidurkis: ${vidurkisSuapvalintas}</div>
`;
    let pranesimas = form.querySelector(".sucess-message");
    if (!pranesimas) {
        pranesimas=document.createElement("p");
        pranesimas.className = "sucess-message";
        form.appendChild(pranesimas);
    }
    pranesimas.textContent="Duomenys išsiųsti !";
    });
});