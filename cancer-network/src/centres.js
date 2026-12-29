// The four centres, as rooms, doors and furniture. All of them are invented: no real hospital's plan, name or size was
// used. What each level does follows the published sources on the page; how it is laid out is our own drawing.
import { centre, C } from './kit.js';

const PT = C.yellow === '#EADF4A' ? '#E9A23B' : C.yellow; // other patients wear amber; the visitor is the yellow one

// ------------------------------------------------------------------ level 4: screening and early diagnosis, close to home
function l4() {
  const W = 14, D = 10, k = centre({ id: 'l4', W, D }), { K, room, door, box, cyl } = k;
  room('oral', 'Mouth check', 0, 3.4, 0, 3.8); room('women', "Women's screening", 3.4, 7.2, 0, 3.8, 'vinyl', { short: "Women's screening" }); room('talk', 'Results and video call', 7.2, 10.4, 0, 3.8, 'oak', { short: 'Results, video' });
  room('store', 'Store and power', 10.4, 12, 0, 3.8, 'tile', { short: 'Store' }); room('toilet', 'Accessible toilet', 12, 14, 0, 3.8, 'tile', { short: 'Toilet' });
  room('corridor', 'Corridor', 0, W, 3.8, 5.6, 'oak', { zone: 'hall' }); room('waiting', 'Registration and waiting', 0, 9.4, 5.6, D, 'oak', { zone: 'hall', win: 'tall' }); room('home', 'Home care team', 9.4, W, 5.6, D, 'vinyl');
  door(3.2, D, 1.9, { glass: true }); door(2.4, 3.8, 1.1, { c: C.teal }); door(6.2, 3.8, 1.1, { c: C.coral }); door(9.4, 3.8, 1.1, { c: C.violet }); door(11.3, 3.8, 1, { shut: true }); door(13.1, 3.8, 1, { shut: true, c: C.sky }); door(10.6, 5.6, 1.1, { c: C.leaf, park: 'b' }); door(W, 8.6, 1.1, { shut: true, c: C.leafD });
  k.structure(); k.stage = 'furniture';
  K.reception(1.3, 7.7, 'e', 2.6); box(0.24, 0.46, 0, 1.9, 5.9, 6.7, C.timberD);
  K.seats(5, 9.4, 6, 'n'); K.seats(5, 6.3, 5, 's'); box(8.3, 9.3, 0, 0.012, 7.3, 8.6, C.sky); K.plant(4.4, 9.4); K.person(5.6, 6.3, PT, 'sit', 's'); K.person(6.8, 9.4, C.coral, 'sit', 'n'); K.person(7.4, 9.4, PT, 'sit', 'n');
  K.wallScreen(9.28, 6.5, 'w', 1.0, 1.3, 0.7, 'token');
  // mouth check: a chair that leans back, a lamp, a tray
  k.as('clinical', () => { const b = k.loc(1.45, 1.7, 's'); b(-0.3, 0.3, 0.42, 0.55, -0.3, 0.35, C.teal); b.tilt(-0.3, 0.3, 0.5, 1.2, -0.6, -0.46, C.teal, 0.75); b.tilt(-0.26, 0.26, 0.3, 0.4, 0.32, 1.0, C.teal, 0.2); b(-0.25, 0.25, 0, 0.42, -0.25, 0.25, C.greyD); cyl(0.7, 1.2, 0.18, 0, 0.04, C.steel); cyl(0.7, 1.2, 0.02, 0.04, 1.85, C.steel, { keep: 1 }); box(0.7, 1.35, 1.82, 1.86, 1.18, 1.22, C.steel, { keep: 1 }); cyl(1.4, 1.2, 0.13, 1.72, 1.82, C.white, { keep: 1 }); cyl(1.4, 1.2, 0.1, 1.71, 1.72, C.yellow, { m: 'glow', keep: 1 }); });
  K.stool(2.25, 1.5); K.person(2.25, 1.5, C.teal, 'sit', 'w'); K.bench(0.3, 0.8, 2.3, 3.4); K.basinAt(2.9, 0.45, 's'); K.bin(3.1, 1.1); K.table(1.9, 3.1, 0.25, 0.7); K.screen(2.2, 0.45, 's');
  // women's screening: couch behind a curtain, lamp, basin
  K.couch(4.4, 1.5, 's', C.coral); K.curtain(3.6, 5.3, 2.75, 2.8); K.curtain(5.35, 5.4, 0.4, 2.0); k.as('clinical', () => { cyl(4.4, 2.6, 0.18, 0, 0.04, C.steel); cyl(4.4, 2.6, 0.02, 0.04, 1.3, C.steel); cyl(4.4, 2.6, 0.1, 1.2, 1.34, C.white); });
  K.basinAt(6.8, 0.45, 's'); K.bin(6.95, 1.1); K.desk(6.75, 2.1, 'w', 1.2); K.stool(5.1, 1.0); K.person(6.0, 1.35, C.coral, 'stand');
  // results: a round talk, with a specialist on the wall
  K.table(8.2, 9.4, 1.25, 2.05, 0.75, C.timber); K.chair(7.85, 1.65, 'e', C.violet); K.person(7.85, 1.65, C.violet, 'sit', 'e'); K.chair(9.75, 1.4, 'w'); K.chair(9.75, 2.05, 'w', C.yellow); K.wallScreen(8.8, 0.26, 's', 1.5, 1.0, 0.85, 'video');
  // home care team: bags packed and ready, a table for the day's round
  K.shelf(9.55, 9.95, 6.6, 9.6, 6); K.table(11.2, 12.8, 7.2, 8.1); K.chair(11.5, 6.85, 's'); K.chair(12.4, 8.5, 'n', C.violet); K.person(11.5, 6.85, C.leaf, 'sit', 's'); K.person(12.9, 6.6, C.leafD, 'stand'); for (let i = 0; i < 4; i++) { box(10.4 + i * 0.5, 10.75 + i * 0.5, 0, 0.32, 9.35, 9.6, [C.coral, C.teal, C.violet, C.coral][i]); box(10.48 + i * 0.5, 10.67 + i * 0.5, 0.32, 0.38, 9.45, 9.5, C.dark); } k.as('clinical', () => { box(11.4, 11.9, 0.75, 0.95, 7.4, 7.7, C.coral); box(12.1, 12.6, 0.75, 0.82, 7.4, 7.8, C.white); });
  K.shelf(10.55, 10.95, 0.4, 2.2, 4); K.rack(11.65, 0.55, 's'); K.battery(11.7, 1.2); K.toilet(13.3, 0.95, 's'); K.basinAt(12.4, 2.9, 'e');
  k.network(0.4, W - 0.4, 3.98, [[2.2, 0.45, 0.8], [6.75, 2.3, 0.8], [8.8, 0.3, 1.9], [11.65, 0.6, 1.6], [1.3, 7.05, 1.05], [9.25, 6.5, 2.0]]);
  k.outside({ door: 3.2, wide: 2.2, sign: 6 }); k.planters(9.6, 13.6); k.tree(-1.7, 9.4, 1); k.tree(-1.6, 1.4, 0.9); k.tree(15.9, 1.6, 0.95); k.van(15.75, 8.4, 's', C.white, C.leaf);
  k.roof();
  k.stop('arrive', [3.2, D + 5], [3.2, 1.5, D], { r: 9.5, az: 24, el: 22, t: [3.6, 1.1, D + 0.6] });
  k.stop('register', [2.75, 8.2], [1.2, 0.85, 7.7], { r: 6.6, az: 42, el: 47, t: [1.9, 0.9, 7.6] }, { pin: [1.6, 7.7] });
  k.stop('mouth', [2.55, 2.75], [1.4, 0.8, 1.6], { r: 6, az: 24, el: 52, t: [1.7, 0.7, 1.8] });
  k.stop('women', [5.9, 2.8], [4.5, 0.8, 1.5], { r: 6.2, az: 20, el: 54, t: [5.2, 0.7, 1.8] });
  k.stop('results', [9.4, 2.75], [8.5, 1.2, 0.6], { r: 6, az: -14, el: 50, t: [8.8, 0.8, 1.7] });
  k.stop('home', [10.7, 6.7], [12.0, 0.7, 8.2], { r: 7.2, az: 30, el: 48, t: [12.3, 0.7, 7.9] }, { staff: 1 });
  return k.done();
}

// ------------------------------------------------------------------ level 3: day care near a district hospital
function l3() {
  const W = 27.8, D = 18, k = centre({ id: 'l3', W, D }), { K, room, door, box, cyl } = k;
  const bk = room('radio', 'Radiotherapy room', 0, 9.2, 0, 8.2, 'tile', { short: 'Radiotherapy', win: false }); room('plan', 'Treatment planning', 9.2, 12.4, 0, 3.6, 'vinyl', { short: 'Planning' }); room('control', 'Control room', 9.2, 12.4, 3.6, 8.2, 'vinyl', { short: 'Control' });
  room('day', 'Day care chemotherapy', 12.4, 22.4, 0, 8.2, 'vinyl', { win: 'tall' }); room('drug', 'Drug preparation', 22.4, W, 0, 4, 'vinyl', { short: 'Drug room' }); room('pharm', 'Pharmacy store', 22.4, W, 4, 8.2, 'tile', { short: 'Pharmacy' });
  room('corridor', 'Corridor', 0, W, 8.2, 10.4, 'oak', { zone: 'hall' }); room('ct', 'CT for planning', 0, 5.6, 10.4, D, 'vinyl', { short: 'Planning CT' }); room('biopsy', 'Ultrasound and biopsy', 5.6, 9.8, 10.4, 14.4, 'vinyl', { short: 'Biopsy' });
  room('wc1', 'Accessible toilet 1', 5.6, 9.8, 14.4, 16.2, 'tile', { short: 'Toilet' }); room('wc2', 'Accessible toilet 2', 5.6, 9.8, 16.2, D, 'tile', { short: 'Toilet' }); room('waiting', 'Registration and waiting', 9.8, 19.4, 10.4, D, 'oak', { zone: 'hall', win: 'tall' }); room('side', 'Side corridor', 19.4, 21, 10.4, D, 'oak', { zone: 'hall', short: '' });
  room('consult1', 'Consulting room 1', 21, 24.4, 10.4, 14, 'vinyl', { short: 'Consulting 1' }); room('consult2', 'Consulting room 2', 24.4, W, 10.4, 14, 'vinyl', { short: 'Consulting 2' }); room('theatre', 'Minor theatre', 21, W, 14, D, 'vinyl');
  K.bunker(bk, 1.0, { side: 'x1' });
  door(14.6, D, 2.6, { glass: true }); door(bk.gate, 8.2, 1.3, { shut: false, c: C.dark }); door(11.4, 8.2, 1.1, { c: C.violet }); door(10.8, 3.6, 1.1, { c: C.violet }); door(17.4, 8.2, 1.7, { c: C.teal, park: 'b' }); door(24.2, 8.2, 1.1, { c: C.leaf, park: 'b' }); door(23.4, 4, 1.1, { c: C.leaf, park: 'b' }); door(4.6, 10.4, 1.3, { c: C.sky }); door(8.7, 10.4, 1.2, { c: C.coral }); door(9.8, 15.3, 1, { shut: true, c: C.sky }); door(9.8, 17.1, 1, { shut: true, c: C.sky }); door(21.75, 10.4, 1.1, { c: C.violet, park: 'b' }); door(25.15, 10.4, 1.1, { c: C.violet, park: 'b' }); door(21, 16.2, 1.4, { c: C.teal });
  k.structure(); k.stage = 'furniture';
  // registration and waiting
  K.reception(11.3, 13.6, 'e', 3.4); K.seats(16, 11.9, 6, 's'); K.seats(16, 13.8, 6, 's'); K.seats(16.9, 17.35, 4, 'n'); box(16, 17.2, 0, 0.012, 15, 16.3, C.sky); K.plant(13, 17.4, 1.2); K.plant(10.4, 17.4); for (const [x, z, d] of [[16.6, 11.9, 's'], [18.4, 13.8, 's'], [17.5, 17.35, 'n'], [17.2, 13.8, 's']]) K.person(x, z, d === 'n' ? C.coral : PT, 'sit', d); K.wallScreen(10.0, 11.4, 'e', 1.1, 1.3, 0.7, 'token');
  // consulting rooms and minor theatre
  K.exam(21, 10.4, C.violet, { flip: true }); K.exam(24.4, 10.4, C.teal, { flip: true });
  K.theatre(24.6, 15.9, 'w', PT); K.bench(21.4, 23.4, 17.35, 17.75); K.basinAt(27.3, 14.5, 's'); K.person(24.3, 16.75, C.teal, 'stand'); K.person(24.9, 15.05, C.teal, 'stand');
  // imaging: ultrasound and biopsy, planning CT
  K.couch(7.0, 13.1, 'e'); K.ultrasound(7.4, 12.2, 'e'); K.mammo(6.15, 11.4, 'e'); K.stool(7.95, 12.35); K.person(7.95, 12.35, C.coral, 'sit', 's'); K.basinAt(9.4, 13.9, 'w'); K.bin(9.5, 13.2);
  K.scanner(2.7, 12.3, 's'); K.table(4.3, 5.4, 16.6, 17.4); K.curtain(0.3, 1.7, 16.2, 16.25); K.stool(1, 17.2); K.toilet(6.4, 15.3, 'e'); K.basinAt(8.2, 14.75, 's'); K.toilet(6.4, 17.1, 'e'); K.basinAt(8.2, 16.55, 's');
  // the drug room and the day care hall
  K.cabinet(25.4, 0.62, 's'); K.stool(25.4, 1.35); K.person(25.4, 1.35, C.leafD, 'sit', 'n'); K.fridge(27.2, 1.6, 'w'); K.shelf(22.6, 23.0, 0.5, 2.6, 5); K.shelf(27.2, 27.6, 4.4, 7.8, 7); K.table(24.6, 26.4, 4.6, 5.2); K.bin(26.6, 0.7, C.violet); K.shelf(22.6, 23.0, 5.0, 7.6, 5);
  for (let i = 0; i < 4; i++) K.recliner(13.5 + i * 2.35, 1.25, 's', i % 2 ? C.violet : C.teal, [PT, null, C.coral, PT][i]); for (const [i, x] of [13.5, 15.4, 19.7, 21.3].entries()) K.recliner(x, 6.9, 'n', i % 2 ? C.teal : C.violet, [null, PT, C.sky, null][i]);
  K.desk(18, 3.9, 's', 1.9); K.chair(18, 3.35, 's', C.dark); K.person(18, 3.35, C.teal, 'sit', 's'); K.person(14.55, 2.3, C.teal, 'stand'); K.plant(12.9, 4.1); K.plant(22, 4.1);
  // radiotherapy
  K.linac(3.6, 3.2, 's'); K.person(4.7, 4.6, C.violet, 'stand'); K.shelf(1.2, 1.55, 5.0, 6.8, 4); K.desk(10.2, 5.6, 'w', 1.6); K.chair(10.8, 5.6, 'w', C.dark); K.person(10.8, 5.6, C.violet, 'sit', 'w'); K.wallScreen(9.34, 5.6, 'e', 1.8, 1.25, 0.8, 'cctv'); K.table(9.45, 11.9, 0.35, 1.05); K.screen(10, 0.6, 's'); K.screen(10.9, 0.6, 's'); K.chair(10.4, 1.5, 'n', C.dark); K.person(10.4, 1.5, C.leaf, 'sit', 'n');
  k.as('clinical', () => { box(bk.gate - 0.3, bk.gate + 0.3, 2.3, 2.45, 8.27, 8.33, C.dark, { keep: 1 }); box(bk.gate - 0.26, bk.gate + 0.26, 2.33, 2.42, 8.33, 8.335, C.yellow, { m: 'glow', keep: 1 }); });
  K.rack(27.35, 6.0 - 1.9, 'w'); 
  k.network(0.4, W - 0.4, 8.42, [[10.2, 5.6, 0.8], [10, 0.5, 0.8], [18.4, 3.9, 0.8], [23.8, 13.2, 0.8], [27.2, 13.2, 0.8], [11.3, 12.7, 1.05]]);
  k.outside({ door: 14.6, wide: 3.2, sign: 18.4 }); k.planters(0.6, 11.6); k.planters(22.4, 27.4); k.tree(-1.7, 16.6, 1.25); k.tree(-1.6, 3, 1.1); k.tree(29.6, 2.4, 1.2); k.van(29.5, 14.4, 's', C.white, C.coral);
  k.roof();
  k.stop('arrive', [14.6, D + 5], [14.6, 1.5, D], { r: 13, az: 24, el: 22, t: [15, 1.1, D] });
  k.stop('consult', [21.9, 12.6], [23.5, 0.85, 11.7], { r: 6.6, az: 200, el: 56, t: [22.8, 0.8, 12.3] });
  k.stop('biopsy', [8.75, 11.6], [7.1, 0.8, 12.9], { r: 6.8, az: 150, el: 54, t: [7.7, 0.8, 12.4] });
  k.stop('drug', [23.55, 3.1], [25.4, 1.1, 0.8], { r: 7, az: -24, el: 54, t: [25, 0.9, 1.9] }, { staff: 1 });
  k.stop('chemo', [17.0, 5.5], [15.0, 0.7, 1.6], { r: 11.5, az: 10, el: 48, t: [17.4, 0.6, 3.9] });
  k.stop('radio', [4.9, 6.2], [3.6, 1.2, 3.0], { r: 11, az: 32, el: 52, t: [5.6, 0.9, 4.6] });
  k.stop('theatre', [22.4, 16.2], [24.6, 1.0, 15.8], { r: 8, az: -30, el: 50, t: [24.2, 0.9, 16] });
  return k.done();
}

// ------------------------------------------------------------------ level 2: a comprehensive cancer hospital
function l2() {
  const W = 40, D = 24.4, k = centre({ id: 'l2', W, D, storeys: 3, fine: false }), { K, room, door, box } = k;
  const bk = room('radio', 'Radiotherapy room', 0, 9.2, 0, 8.6, 'tile', { short: 'Radiotherapy', win: false }); room('control', 'Control room', 0, 9.2, 8.6, 11, 'vinyl', { short: 'Control' }); room('pet', 'PET-CT', 9.2, 15.6, 0, 7, 'vinyl', { win: false }); room('petc', 'Scan control', 9.2, 12.4, 7, 11, 'vinyl', { short: 'Scan control' }); room('rest', 'Quiet room before the scan', 12.4, 15.6, 7, 11, 'vinyl', { short: 'Quiet room' });
  room('ot1', 'Theatre 1', 15.6, 22.6, 0, 7, 'vinyl', { win: false }); room('ot2', 'Theatre 2', 22.6, 29.6, 0, 7, 'vinyl', { win: false }); room('recovery', 'Recovery', 15.6, 29.6, 7, 11, 'vinyl'); room('ward', 'Ward', 29.6, W, 0, 11, 'oak');
  room('corridor', 'Corridor', 0, W, 11, 13.4, 'oak', { zone: 'hall' }); room('day', 'Day care chemotherapy', 0, 10, 13.4, 20.4, 'vinyl', { short: 'Day care' }); room('drug', 'Drug preparation', 0, 4.6, 20.4, D, 'vinyl', { short: 'Drug room' }); room('pharm', 'Pharmacy', 4.6, 10, 20.4, D, 'tile'); room('lobby', 'Registration and waiting', 10, 24, 13.4, D, 'oak', { zone: 'hall', win: 'tall' }); room('side', 'Side corridor', 24, 26, 13.4, D, 'oak', { zone: 'hall', short: '' });
  room('board', 'Tumour board room', 26, 33.6, 13.4, 18.4, 'oak', { short: 'Tumour board' }); room('path', 'Pathology lab', 33.6, W, 13.4, 18.4, 'vinyl', { short: 'Pathology' }); room('side2', 'Clinic corridor', 26, W, 18.4, 20.4, 'oak', { zone: 'hall', short: '' }); for (let i = 0; i < 4; i++) room('consult' + (i + 1), 'Consulting room ' + (i + 1), 26 + i * 3.5, 29.5 + i * 3.5, 20.4, D, 'vinyl', { short: 'Consulting ' + (i + 1) });
  K.bunker(bk, 1.1, { side: 'x1' });
  door(17, D, 3.2, { glass: true }); door(bk.gate, 8.6, 1.3, { c: C.dark }); door(bk.gate, 11, 1.4, { c: C.violet }); door(10.8, 11, 1.1, { shut: true }); door(14, 11, 1.3, { c: C.sky, park: 'b' }); door(14.4, 7, 1.3, { c: C.sky }); door(17.2, 11, 1.7, { c: C.teal, park: 'b' }); door(17.4, 7, 1.7, { c: C.teal, park: 'b' }); door(27.9, 7, 1.7, { c: C.teal }); door(34.8, 11, 1.8, { c: C.leaf }); door(7, 13.4, 1.6, { c: C.teal }); door(2.6, 20.4, 1.1, { c: C.leaf }); door(10, 22.4, 1.2, { shut: true, c: C.leaf }); door(26, 16, 1.4, { c: C.violet }); door(35.4, 13.4, 1.3, { c: C.coral, park: 'b' }); for (let i = 0; i < 4; i++) door(26.75 + i * 3.5, 20.4, 1.1, { c: [C.violet, C.teal, C.coral, C.leaf][i], park: 'b' });
  k.structure(); k.stage = 'furniture';
  K.reception(12.4, 17.6, 'e', 4); for (const z of [15.2, 17.1, 19, 20.9]) { K.seats(18.9, z, 7, 's'); K.person(18.9 + 0.6 * ((z * 7) % 5 | 0), z, PT, 'sit', 's'); } K.person(21.9, 19, C.coral, 'sit', 's'); K.plant(14.4, 23.6, 1.4); K.plant(11, 23.6, 1.4); K.plant(23.2, 23.6, 1.4); K.wallScreen(10.12, 15, 'e', 1.5, 1.2, 0.9, 'token'); K.shelf(9.4, 9.8, 20.8, 21.7, 2);
  for (let i = 0; i < 4; i++) K.exam(26 + i * 3.5, 20.4, [C.violet, C.teal, C.coral, C.leafD][i], { flip: true, w: 3.5, d: 4 });
  // radiotherapy
  K.linac(3.6, 3.4, 's'); K.person(4.8, 4.9, C.violet, 'stand'); K.shelf(1.35, 1.7, 5.2, 7, 4); K.table(0.8, 5.2, 8.95, 9.6); for (const x of [1.6, 2.8, 4.2]) K.screen(x, 9.2, 's'); K.chair(2.2, 10.1, 'n', C.dark); K.chair(4.2, 10.1, 'n', C.dark); K.person(2.2, 10.1, C.violet, 'sit', 'n'); K.person(4.2, 10.1, C.leaf, 'sit', 'n');
  // PET-CT and its quiet room
  K.scanner(10.8, 3.2, 'e', { deep: 1.7, c: C.coral }); K.recliner(13.3, 8.0, 's', C.violet); K.person(12.6, 4.9, C.coral, 'stand'); K.table(9.5, 12.1, 7.35, 8.0); K.screen(10.2, 7.6, 's'); K.screen(11.3, 7.6, 's'); K.chair(10.8, 8.5, 'n', C.dark); K.person(10.8, 8.5, C.coral, 'sit', 'n'); K.bench(9.5, 10.1, 5.4, 6.6);
  // theatres, recovery
  K.theatre(19.4, 3.7, 's', PT); K.person(18.7, 3.9, C.teal, 'stand'); K.person(20.15, 3.2, C.teal, 'stand'); K.person(20.1, 2.0, C.sky, 'stand'); K.bench(15.95, 16.35, 1, 4.4); K.wallScreen(22.44, 3.4, 'w', 1.6, 1.2, 0.95, 'scan'); K.theatre(26, 3.7, 's'); K.bench(28.95, 29.35, 1, 4.2); for (const [i, x] of [19.9, 22.1, 24.3, 26.2].entries()) K.bed(x, 8.4, 's', [PT, null, C.coral, null][i], { monitor: true, c: C.teal }); K.person(21, 9.4, C.teal, 'stand');
  // ward
  for (const [i, z] of [1.6, 4.1, 6.6, 9.1].entries()) K.bed(38.7, z, 'w', [PT, C.coral, null, C.sky][i], { monitor: i < 2 }); for (const [i, z] of [1.6, 4.1, 6.6].entries()) K.bed(30.9, z, 'e', [null, PT, C.coral][i]); K.desk(34.8, 3.2, 's', 2); K.chair(34.8, 2.6, 's', C.dark); K.person(34.8, 2.6, C.leaf, 'sit', 's'); K.person(37, 4.9, C.leaf, 'stand'); K.plant(30.2, 10.4, 1.2); K.chair(37.2, 8.2, 'e', C.yellow);
  // day care and the drug room
  for (let i = 0; i < 4; i++) K.recliner(1.3 + i * 2.2, 19.1, 'n', i % 2 ? C.violet : C.teal, [PT, null, C.coral, PT][i] && i !== 0 ? [PT, null, C.coral, PT][i] : null); for (const z of [14.8, 16.8]) K.recliner(1.2, z, 'e', C.violet, z > 16 ? PT : null); K.desk(4.4, 16, 'e', 1.6); K.chair(3.85, 16, 'e', C.dark); K.person(3.85, 16, C.teal, 'sit', 'e'); K.cabinet(1.2, 23.7, 'n'); K.stool(1.2, 22.9); K.person(1.2, 22.9, C.leafD, 'sit', 's'); K.fridge(4.1, 23.6, 'n'); K.shelf(5, 5.4, 20.9, 23.9, 6); K.shelf(6.6, 7, 21.4, 23.9, 6); K.table(7.8, 9.4, 23.3, 23.9);
  // tumour board room and pathology
  K.table(28.2, 31.6, 15.4, 16.6, 0.75, C.timber); for (let i = 0; i < 4; i++) { K.chair(28.7 + i * 0.82, 15.0, 's', C.violet); K.chair(28.7 + i * 0.82, 17.0, 'n', C.violet); } for (const [x, z, c, d] of [[28.7, 15, C.violet, 's'], [30.34, 15, C.teal, 's'], [31.16, 15, C.coral, 's'], [29.52, 17, C.leafD, 'n'], [31.16, 17, C.violet, 'n']]) K.person(x, z, c, 'sit', d); K.wallScreen(33.45, 15.9, 'w', 3, 0.95, 1.4, 'board'); K.plant(26.7, 18, 1);
  K.bench(36.8, 39.7, 13.75, 14.35); K.bench(39.1, 39.7, 14.6, 18); K.bench(33.9, 37.6, 17.6, 18.15); K.analyser(37.4, 14.05, 's'); K.analyser(38.5, 14.05, 's', 0.9); K.microscope(34.6, 17.85, 'n'); K.microscope(35.8, 17.85, 'n'); K.tubes(36.8, 17.85); K.stool(34.6, 17.1); K.person(34.6, 17.1, C.coral, 'sit', 's'); K.fridge(38.5, 17.7, 'n'); K.analyser(39.4, 15.6, 'w');
  K.rack(8.7, 21.0, 's');
  k.network(0.4, W - 0.4, 11.22, [[2.8, 9.1, 0.8], [11.3, 7.5, 0.8], [35.2, 3.2, 0.8], [33.4, 15.9, 2.3], [38.5, 14, 1.4], [28.9, 23.4, 0.8], [35.9, 23.4, 0.8]]);
  k.outside({ door: 17, wide: 4, sign: 22.6 }); k.planters(0.6, 13.4); k.planters(28.6, 39.6); k.tree(-1.8, 22, 1.5); k.tree(-1.8, 5, 1.3); k.tree(41.9, 3, 1.4); k.van(41.7, 18.6, 's', C.white, C.coral);
  k.roof({ upper: { x0: 9.4, x1: W, z0: 0, z1: D, c: C.teal } });
  k.stop('arrive', [17, D + 5.4], [17, 1.6, D], { r: 17, az: 24, el: 22, t: [17.6, 1.6, D - 0.5] });
  k.stop('path', [35.6, 16], [37.6, 1.1, 14.2], { r: 8, az: 20, el: 52, t: [36.9, 0.8, 16] });
  k.stop('pet', [14.4, 5.3], [11.4, 1.0, 3.2], { r: 9.5, az: 34, el: 54, t: [12.5, 0.9, 4.3] });
  k.stop('board', [27.3, 15.9], [33.4, 1.4, 15.9], { r: 9, az: -34, el: 46, t: [30.2, 0.9, 16] });
  k.stop('theatre', [17.4, 5.5], [19.4, 1.1, 3.6], { r: 10, az: -20, el: 50, t: [19.4, 1, 4] });
  k.stop('ward', [34.8, 7.4], [38.4, 0.7, 4.4], { r: 13, az: 8, el: 50, t: [34.8, 0.6, 5.4] });
  k.stop('radio', [5.1, 6.4], [3.6, 1.2, 3.2], { r: 11.5, az: 28, el: 52, t: [4.8, 0.9, 5] });
  return k.done();
}

// ------------------------------------------------------------------ level 1: the apex centre
function l1() {
  const W = 54, D = 32, k = centre({ id: 'l1', W, D, storeys: 6, fine: false }), { K, room, door, box, cyl } = k;
  const b1 = room('radio', 'Radiotherapy room 1', 0, 9.4, 0, 8.8, 'tile', { short: 'Radiotherapy 1', win: false }), b2 = room('radio2', 'Radiotherapy room 2', 9.4, 18.8, 0, 8.8, 'tile', { short: 'Radiotherapy 2', win: false }); room('change', 'Changing room', 0, 4, 8.8, 12, 'tile', { short: 'Changing' }); room('control', 'Control room', 4, 14.8, 8.8, 12, 'vinyl', { short: 'Control' }); room('plan', 'Treatment planning', 14.8, 18.8, 8.8, 12, 'vinyl', { short: 'Planning' });
  room('theatre', 'Complex surgery theatre', 18.8, 28.8, 0, 8.4, 'vinyl', { short: 'Complex surgery', win: false }); room('scrub', 'Scrub and preparation', 18.8, 28.8, 8.4, 12, 'vinyl', { short: 'Scrub' }); room('icu', 'Intensive care', 28.8, 41.8, 0, 12, 'vinyl');
  for (let i = 0; i < 3; i++) room('iso' + (i + 1), 'Isolation room ' + (i + 1), 41.8 + i * 4.0667, 41.8 + (i + 1) * 4.0667, 0, 5.6, 'vinyl', { short: 'Isolation ' + (i + 1) }); room('gal1', 'Transplant unit', 41.8, 44.8, 5.6, 8.6, 'vinyl', { zone: 'gal', short: '' }); room('gal2', 'Transplant unit gallery', 44.8, W, 5.6, 12, 'vinyl', { zone: 'gal', short: 'Transplant unit' }); room('lock', 'Air lock', 41.8, 44.8, 8.6, 12, 'tile');
  room('corridor', 'Main corridor', 0, W, 12, 14.6, 'oak', { zone: 'hall' }); room('lab', 'Genomics and pathology', 0, 13, 14.6, 22.8, 'vinyl', { short: 'Genomics lab' }); room('nuclear', 'Nuclear medicine', 0, 13, 22.8, D, 'vinyl'); room('west', 'West corridor', 13, 15.4, 14.6, D, 'oak', { zone: 'hall', short: '' });
  room('command', 'Command centre', 15.4, 23.6, 14.6, 21.8, 'vinyl'); room('gap', 'Passage', 23.6, 26.4, 14.6, 21.8, 'oak', { zone: 'hall', short: '' }); room('board', 'Tumour board hall', 26.4, 36, 14.6, 21.8, 'oak', { short: 'Tumour board' }); room('lobby', 'Registration and waiting', 15.4, 36, 21.8, D, 'oak', { zone: 'hall', win: 'tall' }); room('east', 'East corridor', 36, 38.4, 14.6, D, 'oak', { zone: 'hall', short: '' });
  room('train', 'Training and skills lab', 38.4, W, 14.6, 22.8, 'oak', { short: 'Training' }); room('trials', 'Day care and clinical trials', 38.4, W, 22.8, D, 'vinyl', { short: 'Day care, trials' });
  K.bunker(b1, 1.1, { side: 'x1' }); K.bunker(b2, 1.1, { side: 'x0' });
  door(25, D, 4, { glass: true }); door(b1.gate, 8.8, 1.3, { c: C.dark }); door(b2.gate, 8.8, 1.3, { c: C.dark, park: 'b' }); door(9.4, 12, 1.7, { c: C.violet }); door(2.6, 12, 1.1, { shut: true, c: C.sky }); door(16.8, 12, 1.1, { shut: true, c: C.leaf }); door(21.4, 12, 1.8, { c: C.teal, park: 'b' }); door(21.4, 8.4, 1.8, { c: C.teal, park: 'b' }); door(35.3, 12, 2, { c: C.coral }); door(43.3, 12, 1.3, { c: C.violet }); door(44.8, 10.2, 1.3, { c: C.violet, side: 1 }); for (let i = 0; i < 3; i++) door(41.8 + i * 4.0667 + 3.1, 5.6, 1.2, { c: C.glass, side: 1 });
  door(10.4, 14.6, 1.4, { c: C.coral }); door(13, 27.6, 1.4, { c: C.sky }); door(20.6, 21.8, 1.6, { c: C.violet }); door(26.4, 18.2, 1.7, { c: C.violet }); door(38.4, 19.8, 1.6, { c: C.leaf }); door(38.4, 27.4, 1.6, { c: C.teal });
  k.structure(); k.stage = 'furniture';
  // lobby
  K.reception(18, 26.6, 'e', 4.4); for (const z of [23.6, 25.6, 27.6, 29.6]) { K.seats(28.4, z, 11, 's', 0.62); for (const i of [(z | 0) % 4, 5 + ((z | 0) % 3), 9]) K.person(28.4 + i * 0.62, z, i === 9 ? C.coral : PT, 'sit', 's'); } K.plant(16.4, 31, 1.7); K.plant(21.6, 31, 1.7); K.plant(28.2, 31.1, 1.7); K.plant(35.2, 31.1, 1.7); K.wallScreen(31, 21.92, 's', 2.4, 1.1, 1.1, 'token');
  // radiotherapy
  K.linac(3.7, 3.4, 's'); K.linac(15.1, 3.4, 's'); K.person(4.9, 4.9, C.violet, 'stand'); K.person(15.1, 4.2, PT, 'lie', 'n', 0.97); K.shelf(1.35, 1.7, 5.2, 7, 4); K.shelf(17.1, 17.45, 5.2, 7, 4); K.table(5, 8.2, 11.1, 11.8); K.table(10.8, 14.4, 11.1, 11.8); for (const x of [5.6, 6.8, 11.6, 12.8, 13.9]) K.screen(x, 11.5, 'n'); K.chair(6.2, 10.6, 's', C.dark); K.chair(12.2, 10.6, 's', C.dark); K.person(6.2, 10.6, C.violet, 'sit', 's'); K.person(12.2, 10.6, C.violet, 'sit', 's'); K.table(15.1, 18.5, 9.1, 9.7); K.screen(16, 9.3, 's'); K.screen(17.4, 9.3, 's'); K.chair(16.6, 10.1, 'n', C.dark); K.person(16.6, 10.1, C.leaf, 'sit', 'n'); K.stool(1, 9.8); K.curtain(0.3, 2, 10.6, 10.65);
  // complex theatre, with an instrument robot, its console and an imaging arm
  K.theatre(23.6, 4.2, 's', PT); K.robot(22.0, 4.7, 'e'); K.console(27.3, 2.2, 'w'); K.person(26.7, 2.2, C.violet, 'sit', 'e'); K.person(24.4, 4.6, C.teal, 'stand'); K.person(24.6, 3.4, C.teal, 'stand'); K.person(24.4, 2.2, C.sky, 'stand'); K.bench(19.2, 19.6, 1, 6); K.wallScreen(28.64, 5.4, 'w', 2.4, 1.05, 1.2, 'scan'); for (const x of [24.2, 25.4, 26.6]) K.basinAt(x, 8.95, 's'); K.bench(27.2, 28.5, 11.1, 11.7);
  // intensive care
  for (const [i, x] of [30.3, 32.8, 35.3, 37.8, 40.3].entries()) K.bed(x, 1.45, 's', [PT, C.coral, null, PT, C.sky][i], { monitor: true, c: C.violet }); for (const z of [5.4, 8.4]) { K.bed(30.2, z, 'e', z < 6 ? PT : null, { monitor: true, c: C.violet }); K.bed(40.4, z, 'w', z < 6 ? null : C.coral, { monitor: true, c: C.violet }); } K.desk(34.4, 6.2, 's', 1.7); K.desk(36.3, 6.2, 's', 1.7); K.chair(34.4, 5.6, 's', C.dark); K.chair(36.3, 5.6, 's', C.dark); K.person(34.4, 5.6, C.teal, 'sit', 's'); K.person(36.3, 5.6, C.teal, 'sit', 's'); K.person(33.9, 3.2, C.violet, 'stand'); K.person(38.4, 8.2, C.teal, 'stand');
  // transplant unit
  for (let i = 0; i < 3; i++) { const x = 41.8 + i * 4.0667; K.bed(x + 1.6, 1.4, 's', [PT, C.coral, null][i], { monitor: true, c: C.sky }); K.chair(x + 3.4, 1.0, 'w', C.yellow); K.basinAt(x + 3.7, 2.6, 'w'); k.as('clinical', () => { box(x + 0.7, x + 2.5, 2.55, 2.75, 0.3, 2.5, C.white, { keep: 0 }); }); } K.desk(49.4, 9.2, 'n', 2); K.chair(49.4, 9.8, 'n', C.dark); K.person(49.4, 9.8, C.violet, 'sit', 'n'); K.shelf(53.3, 53.7, 7, 11, 6); K.basinAt(42.3, 9.4, 'e'); K.shelf(44.2, 44.6, 11.2, 11.9, 1); K.fridge(52.4, 11.5, 'n'); K.bench(46, 48, 11.2, 11.8);
  // genomics and pathology
  K.bench(0.4, 1.1, 15.2, 22.3); for (const z of [16, 17.4, 18.8, 20.2, 21.5]) K.analyser(0.75, z, 'e', 0.9); K.bench(3.2, 8.4, 17.3, 18.3); K.bench(3.2, 8.4, 20.2, 21.2); for (const x of [3.8, 5.2, 6.6]) { K.microscope(x, 17.8, 's'); K.tubes(x + 0.7, 17.8); K.analyser(x + 0.2, 20.7, 's', 0.8); } K.stool(4.2, 18.8); K.person(4.2, 18.8, C.coral, 'sit', 'n'); K.person(6.4, 19.4, C.coral, 'stand'); K.stool(6.8, 16.8); K.person(6.8, 16.8, C.teal, 'sit', 's'); for (const x of [9.6, 10.5, 11.4]) K.fridge(x, 22.35, 'n'); K.rack(12.5, 21.2, 'w'); K.rack(12.5, 20.6, 'w'); K.cabinet(12.4, 18.2, 'w');
  // nuclear medicine
  K.scanner(2.6, 27.4, 'e', { deep: 1.8, c: C.coral }); K.bench(0.6, 3.6, 23.1, 23.7); K.cabinet(6, 23.45, 's'); K.person(6, 24.3, C.leafD, 'stand'); K.recliner(9.6, 24.2, 's', C.violet, PT); K.recliner(11.7, 24.2, 's', C.teal); K.table(8.4, 11.4, 30.9, 31.6); K.screen(9.3, 31.3, 'n'); K.screen(10.5, 31.3, 'n'); K.chair(9.9, 30.4, 's', C.dark); K.person(9.9, 30.4, C.coral, 'sit', 's');
  // command centre: rows of desks in front of a wall of screens
  for (let i = 0; i < 3; i++) K.wallScreen(17.1 + i * 2.4, 14.78, 's', 2.3, 0.95, 1.4, ['map', 'queue', 'map'][i]); for (const z of [17.2, 19.2]) for (let i = 0; i < 3; i++) { const x = 17.1 + i * 2.4; K.desk(x, z, 'n', 1.7); K.chair(x, z + 0.6, 'n', C.dark); if ((i + z) % 2 < 1.5) K.person(x, z + 0.6, [C.violet, C.teal, C.coral][i], 'sit', 'n'); }
  // tumour board hall: a table, and rows for people who listen and learn
  K.wallScreen(35.85, 18.2, 'w', 4.2, 0.8, 1.9, 'board'); k.stage = 'furniture'; K.table(31.6, 34, 16.9, 19.5, 0.75, C.timber); for (let i = 0; i < 4; i++) { K.chair(31.95 + i * 0.6, 16.5, 's', C.violet); K.chair(31.95 + i * 0.6, 19.9, 'n', C.violet); } for (const [x, z, c, d] of [[31.95, 16.5, C.violet, 's'], [33.15, 16.5, C.teal, 's'], [32.55, 19.9, C.coral, 'n'], [33.75, 19.9, C.leafD, 'n']]) K.person(x, z, c, 'sit', d); for (const x of [28.2, 29.3]) { K.seats(x, 15.4, 3, 'e'); K.seats(x, 19.6, 3, 'e'); K.person(x, 15.4 + (x > 29 ? 0.6 : 0), C.sky, 'sit', 'e'); K.person(x, 20.2, C.leaf, 'sit', 'e'); }
  // training
  for (const x of [41.2, 44.2]) { K.bed(x, 16.0, 's', x < 42 ? C.sky : null, { c: C.leaf }); K.person(x + 0.85, 16.6, [C.leaf, C.teal][x > 42 ? 1 : 0], 'stand'); } K.person(42.2, 17.6, C.violet, 'stand'); K.wallScreen(53.84, 18.7, 'w', 2.8, 1.0, 1.3, 'video'); k.stage = 'furniture'; for (const x of [47.4, 48.6, 49.8]) { K.seats(x, 17.2, 6, 'e'); K.person(x, 17.8, C.leaf, 'sit', 'e'); K.person(x, 19.6, C.teal, 'sit', 'e'); } K.person(52.6, 17, C.violet, 'stand');
  // day care and trials
  for (let i = 0; i < 6; i++) K.recliner(40.4 + i * 2.35, 30.6, 'n', i % 2 ? C.violet : C.teal, [PT, null, C.coral, PT, null, C.sky][i]); for (let i = 0; i < 4; i++) K.recliner(43.2 + i * 2.5, 24.2, 's', i % 2 ? C.teal : C.violet, [null, PT, null, C.coral][i]); K.desk(46.6, 27.4, 'w', 2); K.chair(47.2, 27.4, 'w', C.dark); K.person(47.2, 27.4, C.teal, 'sit', 'w'); K.person(43, 29.2, C.teal, 'stand');
  k.network(0.4, W - 0.4, 12.22, [[6.8, 11.6, 0.8], [17.4, 9.2, 0.8], [36.7, 6.2, 0.8], [49.4, 9.2, 0.8], [19.5, 14.7, 2.3], [35.9, 18.2, 2.6], [12.5, 20.9, 1.6]]);
  k.outside({ door: 25, wide: 5, sign: 31 }); k.planters(0.6, 20.6); k.planters(40.4, 53.6); k.tree(-1.9, 29, 1.7); k.tree(-1.9, 18, 1.5); k.tree(-1.9, 6, 1.6); k.tree(56, 3, 1.6); k.tree(56, 13, 1.5); k.van(55.7, 25, 's', C.white, C.coral);
  k.roof({ upper: { x0: 18.8, x1: W, z0: 0, z1: 21.8, c: C.violet } });
  k.stop('arrive', [25, D + 5.6], [25, 2, D], { r: 22, az: 24, el: 22, t: [25.4, 2, D - 1] });
  k.stop('command', [20.6, 20.6], [19.5, 1.5, 14.8], { r: 11, az: 14, el: 46, t: [19.5, 1, 17.8] });
  k.stop('board', [27.4, 18.2], [35.8, 1.6, 18.2], { r: 11.5, az: -36, el: 44, t: [31.4, 1, 18.2] });
  k.stop('genomics', [9.6, 19.2], [4, 1, 18.4], { r: 12, az: 30, el: 50, t: [6, 0.8, 18.8] });
  k.stop('nuclear', [8, 27.6], [3, 1, 27.4], { r: 12, az: 32, el: 50, t: [6.4, 0.8, 27.2] });
  k.stop('theatre', [21.4, 6.9], [23.7, 1.2, 4], { r: 11.5, az: -20, el: 48, t: [23.6, 1, 4.4] });
  k.stop('icu', [35.3, 9.2], [35, 0.8, 2], { r: 15, az: 8, el: 50, t: [35.3, 0.6, 5.4] });
  k.stop('transplant', [48.9, 4.5], [47.2, 0.8, 1.5], { r: 12, az: 16, el: 54, t: [47.6, 0.6, 5] });
  k.stop('training', [45.2, 19.6], [41.4, 0.8, 16], { r: 14, az: 10, el: 48, t: [46, 0.7, 18.4] });
  return k.done();
}

export const CENTRES = { l1, l2, l3, l4 };
