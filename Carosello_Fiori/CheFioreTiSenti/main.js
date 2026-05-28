const flowers = [
    {
        name: "Ortensia", src: "./img/img01.jpeg",
        title: "L'anima dai mille volti",
        desc: "Porti dentro di te molte sfumature e non ti accontenti di essere una sola cosa. Hai la capacità rara di adattarti senza perdere te stesso, di fiorire anche nel silenzio. Chi ti conosce davvero sa che sotto la superficie si nasconde una profondità inaspettata.",
        tags: ["sensibile", "adattabile", "profondo", "sfaccettato"]
    },
    {
        name: "Loto", src: "./img/img02.jpeg",
        title: "Il cercatore di luce",
        desc: "Sei nato dall'acqua torbida eppure arrivi sempre alla luce. Conosci la fatica della trasformazione e porti le tue cicatrici con grazia. Hai una forza spirituale che spesso gli altri sentono senza saper spiegare il perché.",
        tags: ["resiliente", "spirituale", "trasformativo", "sereno"]
    },
    {
        name: "Anemone", src: "./img/img03.jpeg",
        title: "Il cuore che aspetta",
        desc: "C'è in te un'attesa silenziosa, una fedeltà rara. Ami con intensità discreta e ricordi tutto — un profumo, una luce, un momento. Sei la persona a cui gli altri tornano quando hanno bisogno di sentirsi veramente visti.",
        tags: ["fedele", "intuitivo", "nostalgico", "premuroso"]
    },
    {
        name: "Rosa", src: "./img/img04.jpeg",
        title: "L'amante della bellezza",
        desc: "Hai uno sguardo che cerca il bello in ogni cosa, anche dove gli altri non lo trovano. Sai come si crea un momento indimenticabile. Le tue spine non sono difetti — sono i confini di chi ha imparato il valore di ciò che protegge.",
        tags: ["passionale", "estetico", "protettivo", "romantico"]
    },
    {
        name: "Tulipano", src: "./img/img05.jpeg",
        title: "L'anima senza mezze misure",
        desc: "Vai dritto al centro delle cose. Non hai tempo per i giri di parole né per i sentimenti tiepidi. Quando ami, ami davvero. Quando decidi, decidi. La tua energia è contagiosa e la tua presenza lascia sempre qualcosa.",
        tags: ["diretto", "energico", "determinato", "vivace"]
    },
    {
        name: "Prunus", src: "./img/img06.jpeg",
        title: "Il custode dell'effimero",
        desc: "Hai imparato che le cose più belle durano poco, e proprio per questo le vivi con una presenza totale. Non hai paura della fine — sai che ogni ciclo ha la sua grazia. Sei una persona che insegna agli altri a rallentare.",
        tags: ["contemplativo", "presente", "malinconico", "gentile"]
    },
    {
        name: "Rosa selvatica", src: "./img/img07.jpeg",
        title: "Lo spirito libero",
        desc: "Hai radici robuste ma non ami le gabbie. Cresci dove vuoi, come vuoi, e la tua bellezza è autentica proprio perché nessuno te l'ha insegnata. Sei diffidente all'inizio, ma chi guadagna la tua fiducia riceve qualcosa di prezioso e raro.",
        tags: ["indipendente", "autentico", "istintivo", "selvaggio"]
    },
    {
        name: "Tulipano viola", src: "./img/img08.jpeg",
        title: "Il sognatore silenzioso",
        desc: "Vivi spesso dentro la tua testa — un posto fatto di idee, immagini e conversazioni immaginarie. Hai una ricchezza interiore che non sempre trovi le parole per esprimere, ma che si percepisce chiaramente nella tua presenza.",
        tags: ["introverso", "creativo", "visionario", "misterioso"]
    },
    {
        name: "Garofano", src: "./img/img09.jpeg",
        title: "La forza che non urla",
        desc: "Non hai bisogno di dimostrare niente a nessuno. Conosci il tuo valore e lo porti con una calma che disarma. Sei la persona su cui gli altri contano nelle tempeste, quella che non cede quando tutto trema.",
        tags: ["stabile", "affidabile", "coraggioso", "discreto"]
    }
];

let current = 0;
const n = flowers.length;
const stage = document.getElementById('stage');
const dotsEl = document.getElementById('dots');
const overlay = document.getElementById('overlay');

const cards = flowers.map((f, i) => {
    const el = document.createElement('div');
    el.className = 'card hidden';
    el.innerHTML = `<div class="card-label">${f.name}</div>
                    <img src="${f.src}" alt="${f.name}" loading="lazy" />`;
    stage.appendChild(el);

    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.onclick = () => go(i);
    dotsEl.appendChild(dot);

    return el;
});

function mod(x) { return ((x % n) + n) % n; }

function render() {
    const positions = ['far-left', 'left', 'center', 'right', 'far-right'];
    const offsets   = [-2, -1, 0, 1, 2];

    cards.forEach(c => { c.className = 'card hidden'; c.onclick = null; });

    offsets.forEach((o, pi) => {
        const idx = mod(current + o);
        cards[idx].className = 'card ' + positions[pi];
    });

    // frecce laterali: click → naviga
    cards[mod(current - 1)].onclick = () => go(mod(current - 1));
    cards[mod(current + 1)].onclick = () => go(mod(current + 1));

    // card centrale: click → apre il profilo
    cards[current].onclick = () => showResult(current);

    document.querySelectorAll('.dot')
    .forEach((d, i) => d.classList.toggle('active', i === current));
}

function go(idx) { current = mod(idx); render(); }

function showResult(i) {
    const f = flowers[i];
    document.getElementById('resImg').src = f.src;
    document.getElementById('resImg').alt = f.name;
    document.getElementById('resFlower').textContent = f.name;
    document.getElementById('resTitle').textContent = f.title;
    document.getElementById('resDesc').textContent = f.desc;
    const tr = document.getElementById('resTags');
    tr.innerHTML = '';
    f.tags.forEach(t => {
        const s = document.createElement('span');
        s.className = 'tag';
        s.textContent = t;
        tr.appendChild(s);
    });
    overlay.classList.add('active');
}

document.getElementById('closeBtn').onclick = () => overlay.classList.remove('active');
overlay.onclick = (e) => { if (e.target === overlay) overlay.classList.remove('active'); };
document.getElementById('prev').onclick = () => go(current - 1);
document.getElementById('next').onclick = () => go(current + 1);

render();