const flowers = [
    { name: "Ortensia",      src: "./img/img01.jpeg" },
    { name: "Loto",          src: "./img/img02.jpeg" },
    { name: "Anemone",       src: "./img/img03.jpeg" },
    { name: "Rosa",          src: "./img/img04.jpeg" },
    { name: "Tulipano",      src: "./img/img05.jpeg" },
    { name: "Prunus",        src: "./img/img06.jpeg" },
    { name: "Rosa selvatica",src: "./img/img07.jpeg" },
    { name: "Tulipano viola",src: "./img/img08.jpeg" },
    { name: "Garofano",      src: "./img/img09.jpeg" },
];

let current = 0;
const n = flowers.length;
const stage = document.getElementById('stage');
const dotsEl = document.getElementById('dots');

const cards = flowers.map((f, i) => {
    const el = document.createElement('div');
    el.className = 'card hidden';
    el.innerHTML = `<div class="card-label">${f.name}</div>
                    <img src="${f.src}" alt="${f.name}" />`;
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

    cards.forEach(c => c.className = 'card hidden');

    offsets.forEach((o, pi) => {
        const idx = mod(current + o);
        cards[idx].className = 'card ' + positions[pi];
    });

    document.querySelectorAll('.dot')
        .forEach((d, i) => d.classList.toggle('active', i === current));

    cards[mod(current - 1)].onclick = () => go(mod(current - 1));
    cards[mod(current + 1)].onclick = () => go(mod(current + 1));
    cards[current].onclick = null;
}

function go(idx) { current = mod(idx); render(); }

document.getElementById('prev').onclick = () => go(current - 1);
document.getElementById('next').onclick = () => go(current + 1);

render();