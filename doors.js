/* ==========================================
   Al Umer Doors - doors.js (all design data)
   To add designs: change the numbers below.
   ========================================== */

// ---------- Helpers ----------
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const pad = (n) => String(n).padStart(3, '0');

// ---------- Fiber designs (EW series) ----------
// FIBER_EXTRA = how many extra designs after EW-073 (starts at EW-077)
const FIBER_EXTRA = 30;

const FIBER_NUMBERS = [
    10, 12, 14, 15, 16, 17, 18, 21, 22,
    ...range(23, 30),
    ...range(32, 35),
    ...range(37, 47),
    53,
    ...range(55, 73),
    ...range(77, 76 + FIBER_EXTRA)
];

// ---------- Build the full list ----------
// Image names: ew010.png, tk1.png, ml1.png, mz1.png, pvc1.png, bd1.png, ff1.png
const DESIGNS = [];

FIBER_NUMBERS.forEach((n) => {
    DESIGNS.push({ name: 'EW-' + pad(n), img: 'ew' + pad(n) + '.png', cats: ['fiber'] });
});

// add(categories, label, image prefix, how many designs)
const add = (cats, label, prefix, count) => {
    range(1, count).forEach((i) => {
        DESIGNS.push({ name: label + ' ' + i, img: prefix + i + '.png', cats: cats });
    });
};

add(['turkish'], 'Turkish', 'tk', 9);
add(['melamine'], 'Melamine', 'ml', 1);
add(['malaysian', 'zrk'], 'Malaysian / ZRK', 'mz', 1);
add(['pvc'], 'PVC', 'pvc', 3);
add(['beading'], 'Beading', 'bd', 6);
add(['frame'], 'Fiber Frame', 'ff', 3);

// ---------- Filter buttons on Doors page ----------
const FILTERS = [
    ['all', 'All'],
    ['fiber', 'Fiber'],
    ['turkish', 'Turkish'],
    ['malaysian', 'Malaysian'],
    ['zrk', 'ZRK'],
    ['melamine', 'Melamine'],
    ['pvc', 'PVC'],
    ['beading', 'Beading'],
    ['frame', 'Fiber Frame']
];

// ---------- Home page: door category cards (dc1.png ...) ----------
const CATEGORY_CARDS = [
    ['fiber', 'Fiber Doors', 'dc1.png'],
    ['turkish', 'Turkish Doors', 'dc2.png'],
    ['melamine', 'Melamine Doors', 'dc3.png'],
    ['zrk', 'ZRK Doors', 'dc4.png'],
    ['malaysian', 'Malaysian Doors', 'dc5.png'],
    ['pvc', 'PVC Doors', 'dc6.png']
];

// ---------- Home page: services cards (se1.png ...) ----------
const SERVICES = [
    ['Door Manufacturing', 'Custom doors made in our own workshop in every size.', 'se1.png'],
    ['Iron Gate & Door Manufacturing', 'Strong iron gates and doors, welded and finished to order.', 'se2.png'],
    ['Door Polish', 'Fresh glossy polish for new and old doors.', 'se3.png'],
    ['Door Fitting', 'Neat, level fitting by trained fitters at your site.', 'se4.png']
];

// ---------- Home page: top designs (names must exist above) ----------
const TOP_DESIGNS = ['EW-010', 'EW-016', 'EW-023', 'EW-040', 'Turkish 1', 'Turkish 2', 'PVC 1', 'Melamine 1'];

// ---------- Reviews (replace with real customer reviews) ----------
const REVIEWS_HOME = [
    ['Muhammad Ali', 'Bhalwal', 'Doors were delivered on time and the fitting was perfect.'],
    ['Usman Tariq', 'Sargodha', 'Fiber doors look premium and the price was fair.'],
    ['Haji Rafique', 'Sillanwali', 'Very honest work. Polish quality is excellent.'],
    ['Bilal Ahmed', 'Lahore', 'Ordered 8 doors on WhatsApp. Smooth delivery.']
];

const REVIEWS_FEEDBACK = [
    ['Imran Shah', 'Faisalabad', 'Best door workshop in the area. Highly recommended.'],
    ['Zeeshan Malik', 'Bhalwal', 'Iron gate came out strong and neat.'],
    ['Adnan Raza', 'Mandi Bahauddin', 'Great designs and a very cooperative team.'],
    ['Fahad Hussain', 'Jhang', 'The fiber door has no problem even in the bathroom.']
];
