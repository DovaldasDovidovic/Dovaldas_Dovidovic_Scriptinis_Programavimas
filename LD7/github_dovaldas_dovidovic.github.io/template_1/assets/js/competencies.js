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
        xp: 20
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

function rodytiIgudzius() {
    const planuojama = document.getElementById("planuojama");
    const mokomasi = document.getElementById("mokomasis");
    const atlikta = document.getElementById("atlikta");

    igudziai.forEach(function (igudis) {

        const kortele = document.createElement("div");

        kortele.innerHTML = `
            <h3>${igudis.pavadinimas}</h3>
            <p>Būsena: ${igudis.busena}</p>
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
    });
}

rodytiIgudzius();
const bendriXp = igudziai.reduce(function (suma, igudis) {
    return suma + igudis.xp;;
}, 0);
console.log("Bendri XP:", bendriXp);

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
console.log("Lygis:", lygis);
console.log("Rangas:", rangas);

const lygioRezultatas = document.getElementById("lygio-rezultatas");
lygioRezultatas.innerHTML = `
<p>Dabartinis lygis: ${lygis}</p>
<p>Rangas: ${rangas}</p>
<p>Bendri XP: ${bendriXp}</p>
`;