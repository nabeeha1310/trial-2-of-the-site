const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const IMG = 'https://nabeeha1310.github.io/website/';
const SCHOLAR = 'https://scholar.google.com/citations?user=9KFQFK8AAAAJ&hl=en';

const social = [
  ['Google Scholar', SCHOLAR, '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>'],
  ['LinkedIn', 'https://in.linkedin.com/in/gurumurthy-s-c-4947bb167', '<b>in</b>'],
  ['ResearchGate', 'https://www.researchgate.net/profile/Gurumurthy-S-C', '<b>RG</b>'],
  ['Email', 'mailto:gurumurthy.sc@manipal.edu', '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>']
];
$$('[data-socials]').forEach(el => el.innerHTML = social.map(([n, u, i]) =>
  `<a href="${u}" aria-label="${n}" title="${n}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${i}</a>`).join(''));

const years = [[2009,1],[2011,5],[2014,2],[2019,1],[2020,1],[2021,8],[2022,5],[2023,11],[2024,19],[2025,21],[2026,12]];
const total = years.reduce((s, y) => s + y[1], 0);
const peak = Math.max(...years.map(y => y[1]));
const doi = 'https://doi.org/';
// [title, journal, link]. Add missing papers here, under their year.
const papers = {
  2009: [['Electrical behaviour of discontinuous silver films on softened polystyrene and poly(4-vinylpyridine) blends', 'J. Materials Science: Materials in Electronics']],
  2011: [
    ['Morphological changes in nanoparticulate silver films due to electron beam irradiation of polystyrene substrates', 'Nuclear Instruments and Methods B', 'https://www.sciencedirect.com/science/article/abs/pii/S0168583X11004642'],
    ['Depth distribution of silver particulate films in softened polystyrene, studied through RBS', 'Rutherford backscattering study', 'https://www.osti.gov/biblio/22036696-depth-distribution-silver-particulate-films-deposited-softened-polystyrene-substrates-studied-through-rutherford-backscattering-spectrometry']
  ],
  2020: [['Effect of silane/amine-based dopants on polymer-metal interaction of sub-surface silver nanoparticulate films', 'J. Materials Science: Materials in Electronics', doi + '10.1007/s10854-020-04995-z']],
  2021: [['CuAg and AuAg bimetallic nanoparticles for catalytic and heat transfer applications', 'Clean Technologies and Environmental Policy', doi + '10.1007/s10098-021-02120-0']],
  2022: [
    ['Mono- and bimetallic nanoparticles for catalytic degradation of organic dyes and antibacterial applications', 'ACS Omega'],
    ['Flexible, large-area, multi-layered graphene/cellulose composite for dye filtration', 'Materials Today Communications']
  ],
  2023: [['Clitoria ternatea extract biopolymer composite triboelectric nanogenerator as a self-powered smart counter', 'Surfaces and Interfaces', 'https://www.sciencedirect.com/science/article/abs/pii/S2468023023007393']],
  2024: [
    ['Surface functionalized multi-wall carbon nanotubes for degradation of organic dyes', 'Materials Chemistry and Physics'],
    ['Synthesis techniques and the catalytic properties of Ni-doped titania', 'Materials Science and Engineering: B'],
    ['Silver nanoparticles in PVA:NaBr polymer electrolyte films via fast neutron irradiation', 'Radiation Physics and Chemistry'],
    ['Reduced graphene oxide embedded PVDF flexible film humidity sensor', 'Sensors and Actuators A'],
    ['Enhanced bactericidal effects and drug delivery with gentamicin-conjugated nanoparticles', 'Journal of Cluster Science']
  ],
  2025: [
    ['Flexible PVA/Ag₂S nanohybrid films for UV shielding and nonlinear optics', 'Materials Science in Semiconductor Processing', doi + '10.1016/j.mssp.2025.110227'],
    ['Iodide-infused nickel-enhanced MXene composite for sodium ion hybrid capacitors', 'Materials Research Express', doi + '10.1088/2053-1591/ada51f']
  ],
  2026: [
    ['Ag-Ag₂S decorated F-MWCNTs nanofluids for heat transfer', 'Materials Science and Engineering: B', doi + '10.1016/j.mseb.2025.119177'],
    ['Controlled sulfidation of silver for short-term synaptic emulation', 'Materials Advances', doi + '10.1039/D5MA01446H'],
    ['Green-synthesized Ag-Ag₂S heterostructures for remediation of 4-nitrophenol', 'Materials Research Bulletin'],
    ['Polymer dispersants and the thermal performance of ZnO nanofluids', 'Polymer-Plastics Technology and Materials', doi + '10.1080/25740881.2025.2602182'],
    ['Reusable ZnO/g-C₃N₄ thin film photocatalysts for dye removal', 'Materials Today Communications', doi + '10.1016/j.mtcomm.2026.115132']
  ]
};
$('#bars').innerHTML = years.map(([y, n], i) =>
  `<button data-year="${y}" aria-label="${y}: ${n} publications"><b>${n}</b><span class="track"><i class="fill" style="--w:${n / peak * 100}%;--d:${i * .06}s"></i></span><small>’${String(y).slice(2)}</small></button>`).join('');
const showYear = year => {
  const n = years.find(y => y[0] === year)[1];
  const list = papers[year] || [];
  $('#detail').innerHTML = `<h3>${year}</h3><p class="note">${n} of ${total} publications (${(n / total * 100).toFixed(1)}%). ${list.length} title${list.length === 1 ? '' : 's'} shown here.</p><ul class="papers">` +
    list.map(([t, jr, u]) => `<li><a href="${u || SCHOLAR}" target="_blank" rel="noopener">${t}</a><small>${jr}</small></li>`).join('') +
    '</ul>' + (list.length < n ? '<p class="note">See Google Scholar for the other titles.</p>' : '');
  $$('#bars button').forEach(b => { const on = +b.dataset.year === year; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
};
$$('#bars button').forEach(b => b.onclick = () => showYear(+b.dataset.year));
showYear(2026);

const person = ([file, name, info]) =>
  `<article class="person glass reveal"><img loading="lazy" src="${IMG}${file}.jpg" alt="${name}"><b>${name}</b><span>${info}</span></article>`;
$('#members').innerHTML = [
  ['n0','Ms. Nanditha T K','Bimetallic nanomaterials, since 2023'],
  ['n1','Mrs. Namitha B','Synaptic devices, since 2024'],
  ['n2','Mr. Bhuvan Bander T A','PhD scholar'],
  ['n3','Ms. Shreepooja Bhat','Memristors, since 2023'],
  ['n4','Ms. Khushi G K Jain','Supercapacitors, since 2025'],
  ['n5','Ms. Varsha P Angadi','Joined 2026'],
  ['n6','Mr. Shivakumar J S','Nanofluids, since 2021'],
  ['n7','Mrs. Nanditha Nair','Perovskites, since 2023'],
  ['n8','Mr. Saideep S Bhat','Thin films, since 2022'],
  ['n9','Ms. Mahi Varza','B.Tech student']
].map(person).join('');
$('#alumni').innerHTML = [
  ['p1','Dr. Shilpa M P','PhD scholar'],
  ['a0','Mr. Madhu Sarthi J','M.Sc, 2022–24'],
  ['a1','Ms. Shreya','M.Sc, 2021–22. Intern, CeNS'],
  ['a2','Mr. Desmond Gracian','M.Sc, 2022–23. Straive'],
  ['a3','Ms. Sangeetha','M.Sc, 2017–19. Assistant Professor, Yenepoya'],
  ['a4','Ms. Anjana Uday','M.Sc, 2016–17. University of Cologne'],
  ['a5','Ms. Indira','M.Sc, 2019–20. Lecturer, Hubli'],
  ['a6','Ms. Anusha Dsouza','M.Sc, 2019–20. CeNS'],
  ['a7','Ms. Anju Jolly','M.Sc, 2016–17. Coventry University'],
  ['p2','Mr. Vedanth Prabhu','B.Tech'],
  ['p3','Mr. Nigel Chris Fernandes','B.Tech'],
  ['p4','Mr. Akarsh M Arjun','M.Sc'],
  ['p5','Mr. Mithun','M.Tech, 2020–21'],
  ['p6','Ms. Vishwashree','Research intern, 2023–24'],
  ['p7','Ms. Vasavi Prasuna Silaparasetti','B.Tech project, 2020–22']
].map(person).join('');

$('#kit').innerHTML = [
  ['f1','Joule heated sputter system'],['f2','Photocatalytic chamber'],['f3','Dip coating unit'],
  ['f4','Hydrothermal reactor'],['f5','Spin coater'],['f6','IV probe station'],['e0','pH meter'],
  ['e1','Hot air oven'],['e2','Ultrasonicator'],['e3','Muffle furnace'],['e4','UV irradiation chamber'],
  ['e5','Centrifuge REMI PR-24'],['e6','Fume hood']
].map(([f, n]) => `<figure class="tool glass reveal"><img loading="lazy" src="${IMG}${f}.jpg" alt="${n}"><figcaption>${n}</figcaption></figure>`).join('');

document.documentElement.classList.add('js');
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); seen.unobserve(e.target); }
  }), { threshold: 0.08 });
  $$('.reveal').forEach(el => seen.observe(el));
  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));
} else {
  $$('.reveal').forEach(el => el.classList.add('visible'));
}

const menu = $('.menu'), nav = $('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);

$('#form').onsubmit = e => {
  e.preventDefault();
  $('#status').textContent = 'This form is a preview and does not send yet. Please email gurumurthy.sc@manipal.edu.';
};
$('#year').textContent = new Date().getFullYear();
