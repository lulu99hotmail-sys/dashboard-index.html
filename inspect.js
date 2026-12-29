// Camera inspection box. Fills <section id="inspect">. Used by index.html and page.html.
(() => {
const T = {
ar:{title:"الفحص بالكاميرا",start:"تشغيل الكاميرا",stop:"إيقاف",go:"افحص الآن",auto:"افحص تلقائيًا عند تغيّر التمر",rows:"الصفوف",cols:"الكراتين في الصف",width:"عرض الكرتون (سم)",cam:"الكاميرا",asking:"وافق على إذن الكاميرا إذا ظهر لك.",
type:"نوع التمر",size:"الحجم",moist:"الرطوبة",bad:"الكرتون الذي فيه خلل",est:"تقدير من الصورة",len:"متوسط طول الحبة",conf:{high:"ثقة عالية",medium:"ثقة متوسطة",low:"ثقة منخفضة"},cm:"سم",box:"كرتون",none:"لا يظهر خلل",closed:"الكراتين مغلقة",unknown:"غير واضح",
hint:"افتح الكراتين وضع كل كرتون داخل مربعه. عند الفحص تُرسل الصورة إلى الذكاء الاصطناعي.",wait:"جارٍ الفحص…",nodates:"لا يظهر تمر في الصورة. قرّب الكاميرا وحسّن الإضاءة.",
e:{nokey:"مفتاح الذكاء الاصطناعي غير مضاف. أضفه ثم أعد تشغيل server.py.",ai:"تعذر الفحص. تأكد من الإنترنت والمفتاح ثم حاول مرة أخرى.",server:"الفحص يحتاج تشغيل server.py. افتح http://localhost:8000 على اللابتوب.",denied:"الكاميرا ممنوعة. اضغط رمز القفل أو الإعدادات بجانب عنوان الموقع، واسمح بالكاميرا، ثم حدّث الصفحة. وتأكد أن الجهاز يسمح للمتصفح باستخدامها.",insecure:"المتصفح لا يسمح بالكاميرا من هذا العنوان. افتح رابط https أو http://localhost:8000.",inapp:"هذا المتصفح لا يدعم الكاميرا. افتح الرابط في Chrome أو Safari مباشرة.",nocam:"لا توجد كاميرا على هذا الجهاز.",inuse:"الكاميرا مشغولة. أغلق Zoom أو Teams أو أي برنامج يستخدمها، ثم حاول مرة أخرى.",other:"تعذر تشغيل الكاميرا. حدّث الصفحة أو جرّب Chrome."}},
en:{title:"Camera inspection",start:"Start camera",stop:"Stop",go:"Inspect now",auto:"Inspect automatically when the dates change",rows:"Rows",cols:"Cartons per row",width:"Carton width (cm)",cam:"Camera",asking:"Allow the camera if the browser asks.",
type:"Date type",size:"Size",moist:"Moisture",bad:"Carton with a defect",est:"Estimated from the picture",len:"Average date length",conf:{high:"high confidence",medium:"medium confidence",low:"low confidence"},cm:"cm",box:"Carton",none:"No visible defect",closed:"Cartons are closed",unknown:"Unclear",
hint:"Open the cartons and place each one in its square. Inspecting sends the picture to the AI.",wait:"Inspecting…",nodates:"No dates visible. Move the camera closer and improve the light.",
e:{nokey:"The AI key is missing. Add it, then restart server.py.",ai:"Inspection failed. Check the internet connection and the key, then try again.",server:"Inspection needs server.py running. Open http://localhost:8000 on the laptop.",denied:"The camera is blocked. Press the lock or settings icon beside the site address, allow the camera, then reload. Also check that the device lets this browser use it.",insecure:"The browser does not allow the camera at this address. Open the https link or http://localhost:8000.",inapp:"This browser does not support the camera. Open the link directly in Chrome or Safari.",nocam:"This device has no camera.",inuse:"The camera is busy. Close Zoom, Teams or any program using it, then try again.",other:"The camera could not start. Reload the page or try Chrome."}},
ms:{title:"Pemeriksaan kamera",start:"Hidupkan kamera",stop:"Berhenti",go:"Periksa sekarang",auto:"Periksa secara automatik apabila kurma bertukar",rows:"Baris",cols:"Kotak sebaris",width:"Lebar kotak (cm)",cam:"Kamera",asking:"Benarkan kamera jika pelayar bertanya.",
type:"Jenis kurma",size:"Saiz",moist:"Kelembapan",bad:"Kotak yang rosak",est:"Anggaran daripada gambar",len:"Purata panjang kurma",conf:{high:"keyakinan tinggi",medium:"keyakinan sederhana",low:"keyakinan rendah"},cm:"cm",box:"Kotak",none:"Tiada kerosakan kelihatan",closed:"Kotak tertutup",unknown:"Tidak jelas",
hint:"Buka kotak dan letakkan setiap satu dalam petaknya. Gambar dihantar kepada AI semasa pemeriksaan.",wait:"Sedang memeriksa…",nodates:"Tiada kurma kelihatan. Dekatkan kamera dan tambah cahaya.",
e:{nokey:"Kunci AI tiada. Tambah kunci, kemudian mulakan semula server.py.",ai:"Pemeriksaan gagal. Semak internet dan kunci, kemudian cuba lagi.",server:"Pemeriksaan memerlukan server.py. Buka http://localhost:8000 pada komputer riba.",denied:"Kamera disekat. Tekan ikon kunci atau tetapan di sebelah alamat laman, benarkan kamera, kemudian muat semula. Pastikan juga peranti membenarkan pelayar ini menggunakannya.",insecure:"Pelayar tidak membenarkan kamera pada alamat ini. Buka pautan https atau http://localhost:8000.",inapp:"Pelayar ini tidak menyokong kamera. Buka pautan terus dalam Chrome atau Safari.",nocam:"Peranti ini tiada kamera.",inuse:"Kamera sedang digunakan. Tutup Zoom, Teams atau program lain, kemudian cuba lagi.",other:"Kamera tidak dapat dihidupkan. Muat semula halaman atau cuba Chrome."}}
};
const css = `.insp h3{font-size:17px;color:var(--gold2);margin-bottom:12px}
.insp .in-main{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}
.insp .in-view{position:relative;direction:ltr;background:#000;border:1px solid var(--line);border-radius:12px;overflow:hidden;aspect-ratio:4/3}
.insp video{width:100%;height:100%;object-fit:cover;display:block}
.insp .in-off{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:14px;padding:20px;text-align:center;line-height:1.7}
.insp .in-off p{max-width:420px}
.insp .in-grid{position:absolute;inset:0;display:grid}
.insp .in-grid div{border:1px solid rgba(242,220,148,.55);padding:4px 8px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000}
.insp .in-grid .bad{border:4px solid #ef4444;background:rgba(239,68,68,.28)}.insp .in-grid .ok{border:2px solid #2fd37a}
.insp .in-bar{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;align-items:end}
.insp button,.insp select,.insp input[type=number]{font:inherit;min-height:44px;border-radius:9px;border:1px solid var(--line);padding:8px 14px;background:#07140f;color:var(--tx)}
.insp button.p{background:linear-gradient(var(--gold),#a8862a);color:#1a1405;font-weight:700}.insp button{cursor:pointer}.insp button:disabled{opacity:.5;cursor:default}
.insp input[type=number]{width:90px}.insp label{font-size:13px;color:var(--mut);display:grid;gap:4px}
.insp label.ck{display:flex;align-items:center;gap:8px;min-height:44px;font-size:14px}.insp label.ck input{width:20px;height:20px}
.insp .in-res{display:grid;gap:10px;align-content:start}
.insp .in-r{border-bottom:1px solid rgba(212,175,55,.18);padding-bottom:8px}.insp .in-r span,.insp .in-r small{color:var(--mut);font-size:14px;display:block}
.insp .in-r b{font-size:24px;display:block;line-height:1.4}.insp .in-r b.r{color:#ff8b8b}.insp .in-r b.g{color:var(--em)}
.insp .in-msg{color:var(--mut);font-size:14px;line-height:1.7;margin-top:10px}.insp .in-msg.err{color:#ff8b8b}
.insp [hidden]{display:none!important}.insp :focus-visible{outline:2px solid var(--gold2);outline-offset:2px}
@media(max-width:800px){.insp .in-main{grid-template-columns:1fr}}`;
const root = document.getElementById("inspect");
root.classList.add("insp");
root.innerHTML = `<style>${css}</style><h3 data-i="title"></h3><div class="in-main"><div>
<div class="in-view"><video playsinline muted autoplay></video><div class="in-grid"></div><div class="in-off"><button class="p" id="in-big" data-i="start"></button><p id="in-offmsg" dir="auto" role="alert"></p></div></div>
<div class="in-bar"><button class="p" id="in-cam"></button><button class="p" id="in-go" data-i="go" disabled></button><label class="ck"><input type="checkbox" id="in-auto"><span data-i="auto"></span></label></div>
<div class="in-bar"><label><span data-i="rows"></span><select id="in-rows"><option>1<option>2<option selected>3</select></label>
<label><span data-i="cols"></span><select id="in-cols"><option>1<option>2<option selected>3<option>4</select></label>
<label><span data-i="width"></span><input type="number" id="in-width" min="5" max="100"></label>
<label id="in-pick" hidden><span data-i="cam"></span><select id="in-dev"></select></label></div></div>
<div class="in-res"><div class="in-r"><span data-i="type"></span><b id="in-type">–</b><small id="in-type2"></small></div>
<div class="in-r"><span data-i="size"></span><b id="in-size">–</b><small data-i="len"></small></div>
<div class="in-r"><span data-i="moist"></span><b id="in-moist">–</b><small data-i="est"></small></div>
<div class="in-r"><span data-i="bad"></span><b id="in-bad">–</b><small id="in-why"></small></div></div></div>
<p class="in-msg" role="status"></p>`;
const q = s => root.querySelector(s), video = q("video"), msg = q(".in-msg");
let lang = "ar", stream = null, starting = false, busy = false, result = null, note = ["hint"], shown = null, prev = null, still = 0, last = 0;
const rows = () => +q("#in-rows").value, cols = () => +q("#in-cols").value;

function grid() {
  const g = q(".in-grid"), r = rows(), c = cols();
  g.style.gridTemplate = `repeat(${r},1fr)/repeat(${c},1fr)`;
  g.replaceChildren(...Array.from({length: r * c}, (_, i) => {
    const d = document.createElement("div"), s = result?.cells.find(x => x.n == i + 1)?.status;
    d.textContent = i + 1;
    d.className = s == "suspect" ? "bad" : s == "ok" ? "ok" : "";
    return d;
  }));
}
function draw() {
  const t = T[lang], r = result, ok = r && r.visible;
  root.querySelectorAll("[data-i]").forEach(e => e.textContent = t[e.dataset.i]);
  q("#in-cam").textContent = stream ? t.stop : t.start;
  q(".in-off").hidden = !!stream; q(".in-grid").hidden = !stream;
  q("#in-cam").disabled = q("#in-big").disabled = starting;
  q("#in-offmsg").textContent = starting ? t.asking : note[0] == "e" ? t.e[note[1]] + (note[2] ? ` (${note[2]})` : "") : "";
  q("#in-go").disabled = !stream || busy;
  q("#in-type").textContent = ok ? r.type || t.unknown : "–";
  q("#in-type2").textContent = ok && r.type ? t.conf[r.confidence] : "";
  q("#in-size").textContent = ok ? r.length_cm ? `≈ ${r.length_cm} ${t.cm}` : t.unknown : "–";
  q("#in-moist").textContent = ok ? r.moisture ? `≈ ${r.moisture[0]}–${r.moisture[1]}%` : t.unknown : "–";
  const bad = ok ? r.cells.filter(c => c.status == "suspect") : [], seen = ok && r.cells.some(c => c.status == "ok");
  const closed = ok && r.cells.some(c => c.status == "closed");
  q("#in-bad").textContent = bad.length ? `${t.box} ${bad.map(c => c.n).join(" + ")}` : !ok ? "–" : seen ? t.none : closed ? t.closed : t.unknown;
  q("#in-bad").className = bad.length ? "r" : seen ? "g" : "";
  q("#in-why").textContent = bad.map(c => `${c.n}: ${c.reason}`).join(" · ");
  msg.className = "in-msg" + (note[0] == "e" ? " err" : "");
  msg.hidden = !stream && note[0] == "e";      // already shown inside the camera box
  msg.textContent = note[0] == "e" ? t.e[note[1]] : t[note[0]];
  grid();
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function start(id) {
  if (starting) return;
  if (!navigator.mediaDevices?.getUserMedia) { note = ["e", window.isSecureContext ? "inapp" : "insecure"]; return draw(); }
  stop(); starting = true; note = ["hint"]; draw();
  // From the best picture to "any camera at all": some laptop drivers refuse the first ones.
  const tries = [...(id ? [{deviceId: {exact: id}}] : [{width: {ideal: 1280}, facingMode: {ideal: "environment"}}, {width: {ideal: 640}}]), true];
  let err = null;
  for (const v of tries) {
    try { stream = await navigator.mediaDevices.getUserMedia({video: v, audio: false}); err = null; break; }
    catch (e) { err = e; if (["NotAllowedError", "SecurityError", "NotFoundError"].includes(e.name)) break; await wait(300); }
  }
  starting = false;
  if (err) {
    const kind = {NotAllowedError: "denied", SecurityError: "denied", NotFoundError: "nocam", NotReadableError: "inuse", AbortError: "inuse"}[err.name] || "other";
    note = ["e", kind, err.name]; return draw();
  }
  const mine = stream;
  video.srcObject = mine;
  mine.getVideoTracks()[0].onended = () => { if (stream === mine) { stop(); note = ["e", "inuse"]; draw(); } };
  draw();
  video.play().catch(() => {});               // autoplay covers browsers that refuse this call
  try {
    const cams = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind == "videoinput");
    q("#in-pick").hidden = cams.length < 2;
    const now = mine.getVideoTracks()[0].getSettings().deviceId;
    q("#in-dev").replaceChildren(...cams.map((d, i) => new Option(d.label || i + 1, d.deviceId, false, d.deviceId == now)));
  } catch {}
}
function stop() { stream?.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; result = shown = prev = null; }
// Draws exactly what the 4:3 box shows, so the squares match the picture that is sent.
function frame(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const vw = video.videoWidth, vh = video.videoHeight, k = Math.min(vw / 4, vh / 3), sw = k * 4, sh = k * 3;
  const x = c.getContext("2d", {willReadFrequently: w < 100});
  x.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h);
  return [c, x];
}
const thumb = () => frame(32, 24)[1].getImageData(0, 0, 32, 24).data;
const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - b[i]) + Math.abs(a[i+1] - b[i+1]) + Math.abs(a[i+2] - b[i+2]); return s / (a.length / 4 * 3); };
async function inspect() {
  if (!stream || busy || !video.videoWidth) return;
  busy = true; last = Date.now(); shown = thumb(); note = ["wait"]; result = null; draw();
  const r = rows(), c = cols(), [cv, x] = frame(1200, 900);
  x.strokeStyle = "#ffe600"; x.lineWidth = 3; x.font = "bold 40px sans-serif"; x.fillStyle = "#ffe600";
  for (let i = 0; i < r * c; i++) {
    const X = i % c * 1200 / c, Y = Math.floor(i / c) * 900 / r;
    x.strokeRect(X, Y, 1200 / c, 900 / r); x.fillText(i + 1, X + 10, Y + 42);
  }
  const mine = stream; let res = null, why = "server";
  try {
    const a = await fetch("api/inspect", {method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({image: cv.toDataURL("image/jpeg", .85).split(",")[1], rows: r, cols: c, width: +q("#in-width").value || null, lang})});
    if (a.headers.get("content-type")?.includes("json")) { const j = await a.json(); if (a.ok) res = j; else why = j.error == "nokey" ? "nokey" : "ai"; }
  } catch {}
  busy = false;
  if (mine === stream && r == rows() && c == cols()) { result = res; note = !res ? ["e", why] : res.visible ? ["hint"] : ["nodates"]; }
  else note = ["hint"];
  if (!res) q("#in-auto").checked = false;   // do not repeat a failing call
  draw();
}
// Automatic mode: the picture changed since the last inspection, then stayed still for a second.
setInterval(() => {
  if (!q("#in-auto").checked || !stream || busy || !video.videoWidth) return;
  const n = thumb(); still = prev && diff(n, prev) < 5 ? still + 1 : 0; prev = n;
  if (still >= 2 && Date.now() - last > 8000 && (!shown || diff(n, shown) > 12)) inspect();
}, 500);
q("#in-cam").onclick = () => { if (stream) { stop(); note = ["hint"]; draw(); } else start(); };
q("#in-big").onclick = () => start();
q("#in-go").onclick = inspect;
q("#in-dev").onchange = e => start(e.target.value);
q("#in-rows").onchange = q("#in-cols").onchange = () => { result = null; draw(); };
window.Inspect = {setLang(l) { if (l != lang) { lang = l; result = null; } draw(); }};
draw();
})();
