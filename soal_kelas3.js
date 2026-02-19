/* =====================================================
   BANK SOAL PAIdBP KELAS 3 SD
   Semester 2 – Kurikulum Merdeka
   Total: 120 Soal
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
function generateSoalKelas3(){

let soal=[];

let materi=[

// ===== ASMAUL HUSNA =====
["Al-‘Alim artinya...",["Maha Mengetahui","Maha Mendengar","Maha Melihat"],0],
["As-Sami’ berarti...",["Maha Melihat","Maha Mendengar","Maha Kaya"],1],
["Al-Basir artinya...",["Maha Melihat","Maha Menolong","Maha Perkasa"],0],
["Al-Khabir berarti...",["Maha Mengetahui segala sesuatu","Maha Pemaaf","Maha Tinggi"],0],

// ===== SALAT =====
["Salat Subuh berjumlah ... rakaat",["2","3","4"],0],
["Salat Magrib berjumlah ... rakaat",["3","4","2"],0],
["Gerakan setelah rukuk adalah...",["Sujud","Iktidal","Duduk"],1],
["Takbiratul ihram dilakukan dengan membaca...",["Allahu Akbar","Alhamdulillah","Subhanallah"],0],

// ===== DOA HARIAN =====
["Doa sebelum makan dibaca agar...",["Mendapat berkah","Cepat kenyang","Banyak teman"],0],
["Doa sebelum tidur agar...",["Dilindungi Allah","Mimpi indah","Bangun cepat"],0],
["Sebelum belajar kita membaca doa agar...",["Ilmu bermanfaat","Cepat selesai","Disukai teman"],0],

// ===== SURAH PENDEK =====
["Surah Al-Kautsar terdiri dari ... ayat",["3","4","5"],0],
["Surah Al-‘Asr menjelaskan tentang pentingnya...",["Waktu","Harta","Kekuatan"],0],
["Surah An-Nasr menceritakan tentang...",["Pertolongan Allah","Hari kiamat","Zakat"],0],

// ===== AKHLAK TERPUJI =====
["Berkata sesuai kenyataan disebut...",["Jujur","Sombong","Malas"],0],
["Datang tepat waktu termasuk sikap...",["Disiplin","Curang","Iri"],0],
["Mengerjakan tugas sendiri menunjukkan sikap...",["Tanggung jawab","Malas","Bohong"],0],
["Mengucapkan terima kasih termasuk sikap...",["Santun","Kasih sayang","Marah"],0],
["Menolong teman yang kesulitan termasuk sikap...",["Peduli","Egois","Sombong"],0],

// ===== HORMAT ORANG TUA =====
["Kita harus berbicara kepada orang tua dengan...",["Sopan","Keras","Kasar"],0],
["Mendengarkan nasihat guru termasuk sikap...",["Hormat","Malas","Takut"],0],
["Membantu ibu di rumah termasuk perbuatan...",["Baik","Buruk","Sia-sia"],0],

// ===== KISAH NABI =====
["Nabi yang membuat kapal besar adalah...",["Nabi Nuh","Nabi Musa","Nabi Isa"],0],
["Nabi Ibrahim dikenal sebagai nabi yang...",["Taat kepada Allah","Sombong","Marah"],0],
["Nabi Musa menghadapi raja bernama...",["Fir’aun","Abrahah","Namrud"],0],

// ===== RUKUN ISLAM =====
["Rukun Islam berjumlah...",["5","4","6"],0],
["Puasa Ramadan dilaksanakan pada bulan...",["Ramadan","Syawal","Muharram"],0],

// ===== RUKUN IMAN =====
["Percaya kepada malaikat termasuk rukun iman ke...",["2","3","4"],0],
["Percaya kepada kitab Allah termasuk rukun iman ke...",["3","2","1"],0]

];

// Gandakan hingga minimal 120 soal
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
window.BANK_SOAL[3] = generateSoalKelas3();
