const $ = id => document.getElementById(id);
const canvas = $('canvas'), ctx = canvas.getContext('2d');
let current = FRAMES[0], clean = null, photo = null, category = 'Todas', request = 0, uploadRequest = 0;
let state = {zoom: 1, x: 0, y: 0, rotation: 0}, drag = null;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
function status(text) { $('status').textContent = text; }
function loadImage(url) { return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => reject(new Error('Imagem indisponível')); img.src = url; }); }
function normalize(text) { return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-·]/g, ' '); }
function maskPath(context, mask) {
 context.beginPath();
 if (mask.rx && mask.ry) context.ellipse(mask.x, mask.y, mask.rx, mask.ry, 0, 0, Math.PI * 2);
 else context.arc(mask.x, mask.y, mask.r, 0, Math.PI * 2);
}
function buildList() {
 const list = $('frameList'); list.replaceChildren();
 const terms = normalize($('search').value).trim().split(/\s+/).filter(Boolean);
 const results = FRAMES.filter(f => (category === 'Todas' || f.category === category) && terms.every(term => normalize(f.name).includes(term)));
 $('count').textContent = results.length + (results.length === 1 ? ' moldura disponível' : ' molduras disponíveis');
 for (const frame of results) {
  const button = document.createElement('button'); button.className = 'frame-card'; button.dataset.frameId = frame.id; button.setAttribute('aria-label', frame.name); button.setAttribute('aria-pressed', String(frame.id === current.id));
  const img = document.createElement('img'); img.src = frame.file; img.alt = ''; img.loading = 'lazy';
  const label = document.createElement('strong'); label.textContent = frame.name;
  button.append(img, label); button.onclick = () => selectFrame(frame); list.append(button);
 }
 if (!results.length) { const p = document.createElement('p'); p.textContent = 'Nenhuma moldura encontrada. Tente outro cargo.'; list.append(p); }
}
function updateButtons() { $('downloadBtn').disabled = !photo || !clean; $('transparentBtn').disabled = !clean; $('controls').disabled = !photo; }
async function selectFrame(frame) {
 const token = ++request; current = frame; clean = null; drag = null; buildList(); updateButtons(); render(); $('frameTitle').textContent = frame.name; status('Carregando moldura…');
 try {
  // Only the latest selection may paint the canvas, even if older loads finish later.
  const image = await loadImage(frame.file); if (token !== request) return;
  clean = document.createElement('canvas'); clean.width = clean.height = 1080;
  const c = clean.getContext('2d'); c.drawImage(image, 0, 0, 1080, 1080);
  c.globalCompositeOperation = 'destination-out'; maskPath(c, frame.mask); c.fill();
  updateButtons(); render(); status(photo ? 'Tudo pronto para baixar.' : 'Escolha uma foto para começar.');
 } catch { if (token !== request) return; status('Não foi possível carregar a moldura. Selecione-a novamente para tentar.'); }
}
function photoScale() {
 if (!photo) return 1;
 const m = current.mask;
 return Math.max((m.rx || m.r) * 2 / photo.naturalWidth, (m.ry || m.r) * 2 / photo.naturalHeight) * state.zoom;
}
function render() {
 ctx.clearRect(0, 0, 1080, 1080); ctx.fillStyle = '#101722'; ctx.fillRect(0, 0, 1080, 1080);
 const m = current.mask;
 ctx.save(); maskPath(ctx, m); ctx.clip();
 if (photo) { ctx.translate(m.x + state.x, m.y + state.y); ctx.rotate(state.rotation * Math.PI / 180); const scale = photoScale(); ctx.drawImage(photo, -photo.naturalWidth * scale / 2, -photo.naturalHeight * scale / 2, photo.naturalWidth * scale, photo.naturalHeight * scale); }
 else { ctx.fillStyle = '#26364c'; ctx.fillRect(0, 0, 1080, 1080); ctx.fillStyle = '#e7bf6a'; ctx.textAlign = 'center'; ctx.font = '38px system-ui'; ctx.fillText('Sua foto aqui', m.x, m.y + 12); }
 ctx.restore(); if (clean) ctx.drawImage(clean, 0, 0);
}
function sync() {
 $('scale').value = Math.round(state.zoom * 100); $('scaleVal').textContent = Math.round(state.zoom * 100) + '%';
 $('posX').value = Math.round(state.x); $('xVal').textContent = Math.round(state.x);
 $('posY').value = Math.round(state.y); $('yVal').textContent = Math.round(state.y);
 $('rot').value = state.rotation; $('rotVal').textContent = state.rotation + '°';
}
async function upload(file) {
 if (!file) return;
 if (!file.type.startsWith('image/')) { status('Escolha um arquivo de imagem, como JPG ou PNG.'); return; }
 if (file.size > 30 * 1024 * 1024) { status('Use uma imagem de até 30 MB.'); return; }
 const token = ++uploadRequest, url = URL.createObjectURL(file);
 try { const img = await loadImage(url); if (token !== uploadRequest) return; photo = img; reset(); updateButtons(); status('Foto carregada. Arraste para ajustar.'); }
 catch { if (token === uploadRequest) status('Não foi possível abrir essa imagem. Tente JPG, PNG ou WebP.'); }
 finally { URL.revokeObjectURL(url); $('imageUpload').value = ''; }
}
function reset() { state = {zoom: 1, x: 0, y: 0, rotation: 0}; sync(); render(); }
$('imageUpload').addEventListener('change', e => upload(e.target.files[0]));
const zone = $('dropzone');
['dragenter', 'dragover'].forEach(type => zone.addEventListener(type, e => { e.preventDefault(); zone.classList.add('dragover'); }));
['dragleave', 'drop'].forEach(type => zone.addEventListener(type, e => { e.preventDefault(); zone.classList.remove('dragover'); }));
zone.addEventListener('drop', e => upload(e.dataTransfer.files[0]));
window.addEventListener('dragover', e => e.preventDefault()); window.addEventListener('drop', e => e.preventDefault());
function point(e) { const r = canvas.getBoundingClientRect(); return {x: (e.clientX - r.left) * 1080 / r.width, y: (e.clientY - r.top) * 1080 / r.height}; }
canvas.addEventListener('pointerdown', e => { if (!photo || drag || (e.pointerType === 'mouse' && e.button !== 0)) return; canvas.setPointerCapture(e.pointerId); drag = {id: e.pointerId, p: point(e), x: state.x, y: state.y}; canvas.style.cursor = 'grabbing'; });
canvas.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const p = point(e); state.x = clamp(drag.x + p.x - drag.p.x, -540, 540); state.y = clamp(drag.y + p.y - drag.p.y, -540, 540); sync(); render(); });
['pointerup','pointercancel','lostpointercapture'].forEach(type => canvas.addEventListener(type, () => { drag = null; canvas.style.cursor = 'grab'; }));
canvas.addEventListener('wheel', e => { if (!photo) return; e.preventDefault(); state.zoom = clamp(state.zoom + (e.deltaY < 0 ? .05 : -.05), 1, 3); sync(); render(); }, {passive: false});
['scale','posX','posY','rot'].forEach(id => $(id).addEventListener('input', () => { state.zoom = +$('scale').value / 100; state.x = +$('posX').value; state.y = +$('posY').value; state.rotation = +$('rot').value; sync(); render(); }));
$('fitBtn').onclick = reset;
$('centerBtn').onclick = () => { state.x = state.y = 0; sync(); render(); };
$('search').addEventListener('input', buildList);
document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => { category = button.dataset.filter; document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button))); buildList(); });
function download(url, name) { const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); }
function exportCanvas(source, filename, type = 'image/png') {
 try { source.toBlob(blob => { if (!blob) { status('Não foi possível gerar o arquivo. Tente novamente.'); return; } const url = URL.createObjectURL(blob); download(url, filename); setTimeout(() => URL.revokeObjectURL(url), 30000); status('Arquivo preparado para download.'); }, type, .95); }
 catch { status('Não foi possível exportar. Abra o editor pelo servidor local indicado no LEIA-ME.'); }
}
$('downloadBtn').onclick = () => { if (!photo || !clean) return; render(); const format = $('format').value; exportCanvas(canvas, 'APE-' + current.id + '.' + (format === 'jpeg' ? 'jpg' : 'png'), 'image/' + format); };
$('originalBtn').onclick = () => download(current.file, current.file.split('/').pop());
$('transparentBtn').onclick = () => { if (clean) exportCanvas(clean, 'APE-' + current.id + '-centro-transparente.png'); };
sync(); selectFrame(current);
