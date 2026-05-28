const flowers = [
    {
        name: "Ortensia", src: "./img/img01.jpeg",
        poemTitle: "Eterno",
        poem: "Tra un fiore colto\ne l'altro donato\nl'inesprimibile nulla.",
        author: "Ungaretti"
    },
    {
        name: "Loto", src: "./img/img02.jpeg",
        poemTitle: "Mattina",
        poem: "M'illumino\nd'immenso.",
        author: "Ungaretti"
    },
    {
        name: "Anemone", src: "./img/img03.jpeg",
        poemTitle: "Ed è subito sera",
        poem: "Ognuno sta solo\nsul cuor della terra\ntrafitto da un raggio di sole:\ned è subito sera.",
        author: "Quasimodo"
    },
    {
        name: "Rosa", src: "./img/img04.jpeg",
        poemTitle: "Felicità",
        poem: "C'è un'ape che se posa\nsu un bottone de rosa:\nlo succhia e se ne va…\nTutto sommato,\nla felicità è una piccola cosa.",
        author: "Trilussa"
    },
    {
        name: "Tulipano", src: "./img/img05.jpeg",
        poemTitle: "Soldati",
        poem: "Si sta\ncome d'autunno\nsugli alberi\nle foglie.",
        author: "Ungaretti"
    },
    {
        name: "Prunus", src: "./img/img06.jpeg",
        poemTitle: "Ed è subito sera",
        poem: "Ognuno sta solo\nsul cuor della terra\ntrafitto da un raggio di sole:\ned è subito sera.",
        author: "Quasimodo"
    },
    {
        name: "Rosa selvatica", src: "./img/img07.jpeg",
        poemTitle: "Eterno",
        poem: "Tra un fiore colto\ne l'altro donato\nl'inesprimibile nulla.",
        author: "Ungaretti"
    },
    {
        name: "Tulipano viola", src: "./img/img08.jpeg",
        poemTitle: "Mattina",
        poem: "M'illumino\nd'immenso.",
        author: "Ungaretti"
    },
    {
        name: "Garofano", src: "./img/img09.jpeg",
        poemTitle: "Felicità",
        poem: "C'è un'ape che se posa\nsu un bottone de rosa:\nlo succhia e se ne va…\nTutto sommato,\nla felicità è una piccola cosa.",
        author: "Trilussa"
    }
];

let current = 0;
const n = flowers.length;
const stage = document.getElementById('stage');
const dotsEl = document.getElementById('dots');

const wraps = flowers.map((f, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'card-wrap hidden';

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    const front = document.createElement('div');
    front.className = 'card-front';
    front.innerHTML = `
        <div class="card-label">${f.name}</div>
        <img src="${f.src}" alt="${f.name}" loading="lazy" />
    `;

    const back = document.createElement('div');
    back.className = 'card-back';
    back.innerHTML = `
        <p class="poem-title">${f.poemTitle}</p>
        <p class="poem-text">${f.poem.replace(/\n/g, '<br>')}</p>
        <p class="poem-author">— ${f.author}</p>
    `;

    inner.appendChild(front);
    inner.appendChild(back);
    wrap.appendChild(inner);
    stage.appendChild(wrap);

    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.onclick = () => go(i);
    dotsEl.appendChild(dot);

    return wrap;
});

function mod(x) { return ((x % n) + n) % n; }

function render() {
    const positions = ['far-left', 'left', 'center', 'right', 'far-right'];
    const offsets   = [-2, -1, 0, 1, 2];

    wraps.forEach(w => {
        w.className = 'card-wrap hidden';
        w.onclick = null;
        const inner = w.querySelector('.card-inner');
        inner.classList.remove('flipped');
    });

    offsets.forEach((o, pi) => {
        const idx = mod(current + o);
        wraps[idx].className = 'card-wrap ' + positions[pi];
    });

    wraps[mod(current - 1)].onclick = () => go(mod(current - 1));
    wraps[mod(current + 1)].onclick = () => go(mod(current + 1));

  // card centrale: click per girare, resta ferma sul retro
    const centerInner = wraps[current].querySelector('.card-inner');
    wraps[current].onclick = () => {
        centerInner.classList.add('flipped');
    };

    document.querySelectorAll('.dot')
    .forEach((d, i) => d.classList.toggle('active', i === current));
}

function go(idx) { current = mod(idx); render(); }

document.getElementById('prev').onclick = () => go(current - 1);
document.getElementById('next').onclick = () => go(current + 1);

render();