/* ====== ISI KONTEN: ubah bagian ini untuk mengganti materi ====== */
const ORGAN=[
 {n:"Variabel",f:"Huruf pengganti bilangan yang belum diketahui.",d:"Variabel biasanya ditulis dengan huruf kecil seperti x, y, atau n. Contoh: jika Ibu membeli x buah apel, maka x mewakili banyak apel yang belum kita ketahui. Dalam PLSV hanya ada satu variabel.",t:["Huruf pengganti","Nilai belum diketahui"]},
 {n:"Persamaan",f:"Kalimat terbuka yang memakai tanda sama dengan (=).",d:"Persamaan linear satu variabel (PLSV) adalah persamaan yang hanya memiliki satu variabel dengan pangkat tertinggi 1. Bentuk umumnya ax + b = c dengan a tidak sama dengan 0. Contoh: x + 5 = 12 dan 2x − 3 = 9. Bentuk x² + 1 = 10 bukan PLSV karena pangkatnya 2.",t:["Memakai tanda =","Pangkat variabel 1","Bentuk ax + b = c"]},
 {n:"Sifat kesetaraan",f:"Aturan agar persamaan tetap seimbang.",d:"Persamaan seperti timbangan seimbang. Jika kedua ruas ditambah, dikurangi, dikali, atau dibagi dengan bilangan yang sama (bukan nol untuk dikali atau dibagi), persamaan tetap benar. Inilah alasan di balik langkah 'pindah ruas'.",t:["Tambah/kurang sama","Kali/bagi sama","Kedua ruas"]},
 {n:"Langkah penyelesaian",f:"Mencari nilai variabel yang membuat persamaan benar.",d:"Contoh 3x + 4 = 19. Kurangi kedua ruas dengan 4 sehingga 3x = 15. Bagi kedua ruas dengan 3 sehingga x = 5. Periksa: 3(5) + 4 = 19, benar. Jadi penyelesaiannya x = 5.",t:["Kurangi 4","Bagi 3","Periksa hasil"]},
 {n:"Soal cerita",f:"Mengubah situasi nyata menjadi persamaan.",d:"Tiga langkah: (1) tentukan apa yang dicari dan beri nama x, (2) tulis persamaannya, (3) selesaikan dan periksa. Contoh: 5 tahun lagi umur Ali 17 tahun. Modelnya x + 5 = 17, sehingga x = 12. Jadi umur Ali sekarang 12 tahun.",t:["Misalkan x","Tulis model","Selesaikan","Periksa"]}
];
const PAIR=[["x + 7 = 15","x = 8"],["x − 4 = 9","x = 13"],["5x = 35","x = 7"],["2x + 3 = 11","x = 4"],["3x − 6 = 12","x = 6"]];
const SOAL=[
 {q:"Manakah yang merupakan persamaan linear satu variabel?",o:["2x + 5 = 11","x² + 3 = 12","x + y = 7","3x + 2"],a:0,e:"2x + 5 = 11 punya satu variabel berpangkat 1 dan tanda sama dengan. x² berpangkat 2, x + y punya dua variabel, dan 3x + 2 tidak memiliki tanda sama dengan."},
 {q:"Penyelesaian dari x + 9 = 21 adalah ...",o:["x = 10","x = 11","x = 12","x = 30"],a:2,e:"Kurangi kedua ruas dengan 9: x = 21 − 9 = 12."},
 {q:"Penyelesaian dari 4x = 28 adalah ...",o:["x = 6","x = 7","x = 24","x = 32"],a:1,e:"Bagi kedua ruas dengan 4: x = 28 ÷ 4 = 7."},
 {q:"Penyelesaian dari 2x − 5 = 9 adalah ...",o:["x = 2","x = 4","x = 7","x = 14"],a:2,e:"Tambah kedua ruas dengan 5 sehingga 2x = 14. Bagi kedua ruas dengan 2 sehingga x = 7."},
 {q:"Pada persamaan 2x + 6 = 20, jika kedua ruas dikurangi 6, hasilnya adalah ...",o:["2x = 26","2x = 14","x = 14","8x = 20"],a:1,e:"Ruas kiri 2x + 6 − 6 = 2x, ruas kanan 20 − 6 = 14. Jadi 2x = 14."}
];
const KASUS=[
 {s:"Rina membeli 3 pensil berharga sama dan sebuah penghapus Rp2.000. Total yang ia bayar Rp14.000. Berapa harga satu pensil?",o:["3x + 2.000 = 14.000, sehingga x = 4.000","3x − 2.000 = 14.000, sehingga x ≈ 5.333","x + 3 = 14.000 − 2.000, sehingga x = 11.997"],a:0,e:"Misalkan harga satu pensil x. Harga 3 pensil adalah 3x, ditambah penghapus 2.000 sama dengan 14.000. Maka 3x = 12.000 dan x = 4.000. Periksa: 3 × 4.000 + 2.000 = 14.000."},
 {s:"Umur Dito sekarang x tahun. Enam tahun lagi umurnya 19 tahun. Berapa umur Dito sekarang?",o:["x + 6 = 19, sehingga x = 13","x − 6 = 19, sehingga x = 25","6x = 19, sehingga x ≈ 3"],a:0,e:"Kata 'enam tahun lagi' berarti umur sekarang ditambah 6. Maka x + 6 = 19 dan x = 13. Periksa: 13 + 6 = 19."},
 {s:"Pak Budi memagari kebun berbentuk persegi. Panjang pagar yang mengelilingi kebun seluruhnya 48 meter. Berapa panjang satu sisi kebun?",o:["4x = 48, sehingga x = 12","x + 4 = 48, sehingga x = 44","x² = 48, sehingga x ≈ 6,9"],a:0,e:"Keliling persegi adalah 4 kali panjang sisi, sehingga 4x = 48 dan x = 12. Periksa: 4 × 12 = 48."}
];
const TABS=["🎯 Masalah","📖 Materi","🧩 Studi kasus","✏️ Latihan","🏆 Kuis","ℹ️ Tentang"];
/* ================================================================ */

const $=id=>document.getElementById(id);
let cur=0,done=new Set([0]);

/* Navigasi tab */
const tabs=$("tabs");
TABS.forEach((t,i)=>{
  const b=document.createElement("button");
  b.textContent=t;b.role="tab";b.onclick=()=>go(i);
  tabs.appendChild(b);
});
function go(i){
  cur=i;done.add(i);
  document.querySelectorAll("section").forEach((s,k)=>s.classList.toggle("on",k===i));
  [...tabs.children].forEach((b,k)=>b.setAttribute("aria-selected",k===i));
  setProg();window.scrollTo({top:0});
}
function setProg(){
  const p=Math.round((done.size-1)/(TABS.length-1)*100);
  $("prog").style.width=Math.min(p,100)+"%";
  $("prog").parentNode.setAttribute("aria-valuenow",Math.min(p,100));
}

/* Materi */
const flow=$("flow");
ORGAN.forEach((o,i)=>{
  if(i){const s=document.createElement("span");s.textContent="›";flow.appendChild(s)}
  const b=document.createElement("button");
  b.textContent=o.n;b.onclick=()=>showOrgan(i);
  flow.appendChild(b);
});
function showOrgan(i){
  const o=ORGAN[i];
  [...flow.querySelectorAll("button")].forEach((b,k)=>b.setAttribute("aria-pressed",k===i));
  $("detail").innerHTML=`<h3>${o.n}</h3><p><b>Inti konsep:</b> ${o.f}</p><p>${o.d}</p>${o.t.map(x=>`<span class="tag">${x}</span>`).join("")}`;
}
showOrgan(0);

/* Studi kasus */
function renderKasus(){
  $("kasus").innerHTML=KASUS.map((k,i)=>`<div style="margin-bottom:22px"><div class="q-meta">Soal cerita ${i+1}</div><strong>${k.s}</strong>${k.o.map((t,j)=>`<button class="opt" data-k="${i}" onclick="pickK(${i},${j},this)">${t}</button>`).join("")}<div id="kf${i}" aria-live="polite"></div></div>`).join("");
}
function pickK(i,j,el){
  const k=KASUS[i],bs=document.querySelectorAll(`[data-k="${i}"]`);
  bs.forEach((b,x)=>{b.disabled=true;if(x===k.a)b.classList.add("ok")});
  const r=j===k.a;if(!r)el.classList.add("no");
  $("kf"+i).innerHTML=`<div class="fb ${r?"ok":"no"}"><b>${r?"Tepat.":"Belum tepat."}</b> ${k.e}</div>`;
}
renderKasus();

/* Latihan mencocokkan */
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function renderMatch(){
  const opts=shuffle(PAIR.map(p=>p[1]));
  $("match").innerHTML=PAIR.map((p,i)=>`<div class="pair"><b>${p[0]}</b><select id="m${i}" aria-label="Penyelesaian ${p[0]}"><option value="">Pilih penyelesaian...</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select></div>`).join("");
  $("matchFb").style.display="none";
}
function checkMatch(){
  let n=0;
  PAIR.forEach((p,i)=>{
    const s=$("m"+i),ok=s.value===p[1];
    if(ok)n++;
    s.className=s.value?(ok?"ok":"no"):"";
  });
  const f=$("matchFb");f.style.display="block";
  f.className="fb "+(n===PAIR.length?"ok":"no");
  f.textContent=n===PAIR.length
    ?"Semua benar. Kamu sudah lancar menyelesaikan PLSV sederhana."
    :`${n} dari ${PAIR.length} benar. Perbaiki pilihan yang bertanda merah, lalu periksa lagi.`;
}
renderMatch();

/* Kuis */
let qi=0,score=0,answered=false;
function renderQ(){
  const s=SOAL[qi];answered=false;
  $("quiz").innerHTML=`<div class="q-meta">Soal ${qi+1} dari ${SOAL.length}</div><strong>${s.q}</strong>`+
   s.o.map((t,i)=>`<button class="opt" onclick="pick(${i})">${t}</button>`).join("")+`<div id="qfb" aria-live="polite"></div>`;
}
function pick(i){
  if(answered)return;answered=true;
  const s=SOAL[qi],btns=$("quiz").querySelectorAll(".opt");
  btns.forEach((b,k)=>{b.disabled=true;if(k===s.a)b.classList.add("ok")});
  const right=i===s.a;
  if(right)score++;else btns[i].classList.add("no");
  $("qfb").innerHTML=`<div class="fb ${right?"ok":"no"}"><b>${right?"Benar.":"Belum tepat."}</b> ${s.e}</div><div class="row"><button class="btn" onclick="next()">${qi<SOAL.length-1?"Soal berikutnya":"Lihat hasil"}</button></div>`;
}
function next(){qi++;qi<SOAL.length?renderQ():result()}
function result(){
  const p=Math.round(score/SOAL.length*100);
  const msg=p>=80?"Pemahamanmu sudah kuat. Lanjutkan dengan materi berikutnya.":p>=60?"Cukup baik. Ulangi bagian Materi untuk soal yang masih salah.":"Pelajari lagi bagian Materi, lalu coba kuis sekali lagi.";
  $("quiz").innerHTML=`<div class="q-meta">Hasil kuis</div><p class="score">${p}</p><p>${score} dari ${SOAL.length} soal benar. ${msg}</p><div class="row"><button class="btn" onclick="qi=0;score=0;renderQ()">Ulangi kuis</button><button class="btn alt" onclick="go(1)">Buka materi</button></div>`;
}
renderQ();
go(0);