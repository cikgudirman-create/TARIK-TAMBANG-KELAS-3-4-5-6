/* =====================================================
   BANK SOAL PAIdBP KELAS 5 SD
   Semester 2 – Kurikulum Merdeka
   Total ±120 Soal
   Otomatis Teracak Saat Game Dimulai
   ===================================================== */

/* ================= SHUFFLE ================= */
function shuffle(arr){
for(let i=arr.length-1;i>0;i--){
let j=Math.floor(Math.random()*(i+1));
[arr[i],arr[j]]=[arr[j],arr[i]];
}
return arr;
}

/* ================= ACAK JAWABAN ================= */
function acakJawaban(options, correctIndex){
let benar = options[correctIndex];
let shuffled = shuffle([...options]);
return {
options: shuffled,
correct: shuffled.indexOf(benar)
};
}

/* ================= GENERATE SOAL ================= */
function generateKelas5(){

let soal=[];

let materi=[

/* ===== IMAN KEPADA HARI AKHIR ===== */
["Percaya kepada hari akhir termasuk rukun iman ke-",["Ke-5","Ke-4","Ke-6","Ke-3"],0],
["Hari akhir disebut juga hari...",["Kiamat","Kemerdekaan","Kemenangan","Perayaan"],0],
["Salah satu tanda hari kiamat adalah...",["Matahari terbit dari barat","Hujan turun","Banyak sekolah","Panen raya"],0],
["Yaumul hisab berarti hari...",["Perhitungan amal","Kemenangan","Perjalanan","Perdagangan"],0],
["Beriman kepada hari akhir membuat kita...",["Rajin beramal","Malas","Sombong","Takut berlebihan"],0],

/* ===== IMAN KEPADA QADA DAN QADAR ===== */
["Qada dan qadar disebut juga...",["Takdir","Ibadah","Akhlak","Sunnah"],0],
["Segala ketentuan Allah disebut...",["Takdir","Harta","Nasib buruk","Keinginan"],0],
["Contoh takdir mubram adalah...",["Kematian","Belajar","Bermain","Makan"],0],
["Contoh takdir muallaq adalah...",["Keberhasilan belajar","Kematian","Kelahiran","Jenis kelamin"],0],
["Sikap terhadap takdir adalah...",["Tawakal","Putus asa","Malas","Marah"],0],

/* ===== HAJI DAN UMRAH ===== */
["Ibadah haji dilaksanakan di kota...",["Mekah","Madinah","Jeddah","Kairo"],0],
["Wukuf dilaksanakan di...",["Arafah","Mina","Muzdalifah","Mekah"],0],
["Sai dilakukan antara bukit...",["Shafa dan Marwah","Uhud dan Nur","Arafah dan Mina","Shafa dan Uhud"],0],
["Melontar jumrah dilakukan di...",["Mina","Arafah","Mekah","Madinah"],0],
["Pakaian khusus jamaah haji laki-laki disebut...",["Ihram","Gamis","Jubah","Sorban"],0],

/* ===== SURAH AL-MAIDAH AYAT 2 ===== */
["Surah Al-Maidah ayat 2 memerintahkan untuk...",["Tolong-menolong","Bertengkar","Sombong","Mengejek"],0],
["Kita dilarang tolong-menolong dalam hal...",["Dosa","Kebaikan","Ibadah","Belajar"],0],
["Tolong-menolong termasuk akhlak...",["Terpuji","Tercela","Biasa","Buruk"],0],

/* ===== AKHLAK TERPUJI ===== */
["Adil berarti...",["Tidak memihak","Pilih kasih","Curang","Berbohong"],0],
["Tanggung jawab berarti...",["Melaksanakan tugas dengan baik","Menghindar","Menyalahkan orang","Malas"],0],
["Optimis berarti...",["Percaya diri dan semangat","Putus asa","Takut mencoba","Malas"],0],
["Tawakal berarti...",["Berserah diri kepada Allah setelah berusaha","Tidak berusaha","Menyerah","Diam saja"],0],
["Menepati janji termasuk sikap...",["Amanah","Khianat","Malas","Sombong"],0],

/* ===== KISAH TELADAN NABI ===== */
["Nabi yang mendapat gelar Al-Amin adalah...",["Nabi Muhammad","Nabi Musa","Nabi Nuh","Nabi Isa"],0],
["Nabi Musa diutus kepada kaum...",["Bani Israil","Quraisy","Ad","Tsamud"],0],
["Nabi Ibrahim diuji dengan perintah...",["Menyembelih Ismail","Membangun kapal","Menaklukkan raja","Menulis kitab"],0],

/* ===== SIKAP DALAM KEHIDUPAN ===== */
["Belajar sungguh-sungguh adalah contoh usaha sebelum...",["Tawakal","Menyerah","Diam","Putus asa"],0],
["Menerima hasil ujian dengan lapang dada menunjukkan sikap...",["Beriman kepada takdir","Sombong","Marah","Iri"],0],
["Membantu korban bencana termasuk sikap...",["Peduli","Egois","Sombong","Malas"],0]

];

// Gandakan sampai minimal 120 soal
while(soal.length<120){
materi.forEach(m=>{
let hasil=acakJawaban(m[1],m[2]);
soal.push({
q:m[0],
options:hasil.options,
correct:hasil.correct
});
});
}

return shuffle(soal);
}

/* =====================================================
   SISTEM GLOBAL AMAN (TIDAK MENIMPA KELAS LAIN)
   ===================================================== */

window.BANK_SOAL = window.BANK_SOAL || {};
window.BANK_SOAL[5] = generateKelas5();
