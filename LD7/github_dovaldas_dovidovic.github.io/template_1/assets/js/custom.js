document.addEventListener("DOMContentLoaded", function () {
const form = document.querySelector(".cv-form");
const mygtukas = form.querySelector("button[type='submit']");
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