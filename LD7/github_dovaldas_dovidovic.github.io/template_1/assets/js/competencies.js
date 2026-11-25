const igudziai = [
    {
        pavadinimas: "JavaScript įvykiai",
        busena: "Planuojama",
        xp: 40
    },
    {
        pavadinimas: "DOM valdymas",
        busena: "Planuojama",
        xp: 40
    },
    {
        pavadinimas: "HTML pagrindai",
        busena: "Mokomasi",
        xp: 30
    },
    {
        pavadinimas: "CSS stilizavimas",
        busena: "Mokomasi",
        xp: 70
    },
    {
        pavadinimas: "Formų validacija",
        busena: "Mokomasi",
        xp: 30
    },
    {
        pavadinimas: "Responsive dizainas",
        busena: "Atlikta",
        xp: 40
    },
    {
        pavadinimas: "GitHub Pages",
        busena: "Atlikta",
        xp: 20
    },
    {
        pavadinimas: "Flexbox/Grid",
        busena: "Atlikta",
        xp: 30
    }
];

function issaugotiDuomenis() {
    localStorage.setItem("igudziai", JSON.stringify(igudziai));
}
const issaugoti = localStorage.getItem("igudziai");
if (issaugoti) {
    const issaugotiIgudziai = JSON.parse(issaugoti);
    igudziai.splice(0, igudziai.length, ...issaugotiIgudziai);
}

function rodytiIgudzius() {
    const planuojama = document.getElementById("planuojama");
    const mokomasi = document.getElementById("mokomasis");
    const atlikta = document.getElementById("atlikta");
    planuojama.innerHTML = "";
    mokomasi.innerHTML = "";
    atlikta.innerHTML = "";

    igudziai.forEach(function (igudis) {

        const kortele = document.createElement("div");

        kortele.innerHTML = `
            <h3>${igudis.pavadinimas}</h3>
            <label>Būsena:</label>
            <select class="busenos-pasirinkimas">
            <option value="Planuojama" ${igudis.busena === "Planuojama" ? "selected" : ""}>Planuojama</option>
            <option value="Mokomasi" ${igudis.busena === "Mokomasi" ? "selected" : ""}>Mokomasi</option>
            <option value="Atlikta" ${igudis.busena === "Atlikta" ? "selected" : ""}>Atlikta</option>
            </select>
            <p>XP: ${igudis.xp}</p>
        `;

        if (igudis.busena === "Planuojama") {
            planuojama.appendChild(kortele);
        }

        if (igudis.busena === "Mokomasi") {
            mokomasi.appendChild(kortele);
        }

        if (igudis.busena === "Atlikta") {
            atlikta.appendChild(kortele);
        }
        const pasirinkimas = kortele.querySelector(".busenos-pasirinkimas");
        pasirinkimas.addEventListener("change", function () {
            igudis.busena = pasirinkimas.value;
            issaugotiDuomenis();
            rodytiIgudzius();
            atnaujintiStatistika();
            atnaujintiLygi();
        });
});
}

function atnaujintiStatistika() {
    const bendrasKiekis = igudziai.length;

    const atliktaKiekis = igudziai.filter(function (igudis) {
        return igudis.busena === "Atlikta";
    }).length;

    const atliktaProcentas = (atliktaKiekis / bendrasKiekis) * 100;

    document.getElementById("bendras-kiekis").textContent =
        "Bendrų įgūdžių: " + bendrasKiekis;

    document.getElementById("atlikta-kiekis").textContent =
        "Atlikta: " + atliktaKiekis;

    document.getElementById("atlikta-procentas").textContent =
        "Procentas: " + atliktaProcentas.toFixed(1) + "%";
}

rodytiIgudzius();
atnaujintiStatistika();

function atnaujintiLygi() {
const bendriXp = igudziai.reduce(function (suma, igudis) {
    if(igudis.busena === "Atlikta") {
        return suma + igudis.xp;
    }
    return suma;
}, 0);

let lygis;
let rangas;
if (bendriXp >= 300) {
    lygis = 4;
    rangas = "Profesionalas";
} else if (bendriXp >=150) {
    lygis = 3;
    rangas = "Specialistas";
} else if (bendriXp >= 50) {
    lygis = 2;
    rangas = "Praktikantas"
} else {
    lygis = 1
    rangas = "Pradedantysis";
}

const lygioRezultatas = document.getElementById("lygio-rezultatas");
lygioRezultatas.innerHTML = `
<p>Dabartinis lygis: ${lygis}</p>
<p>Rangas: ${rangas}</p>
<p>Bendri XP: ${bendriXp}</p>
`;

let progresas;
if (lygis ===1) {
    progresas = (bendriXp / 50) * 100;
} else if (lygis === 2) {
    progresas = ((bendriXp - 50) / 100) * 100;
} else if (lygis === 3) {
    progresas = ((bendriXp - 150) / 150) * 100;
} else {
    progresas = 100;
}
const progresoJuosta = document.getElementById("progreso-juosta");
const progresoTekstas = document.getElementById("progreso-tekstas");
progresoJuosta.style.width = progresas + "%";
progresoTekstas.textContent = "Progresas iki lygio " + progresas.toFixed(1) + "%";
console.log("Bendri XP:", bendriXp);
console.log("Lygis:", lygis);
console.log("Rangas:", rangas);
}
atnaujintiLygi();