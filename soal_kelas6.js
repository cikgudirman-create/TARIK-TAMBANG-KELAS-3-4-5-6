/* =====================================================
   BANK SOAL PAIdBP KELAS 6 SD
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
function generateKelas6(){

let soal=[];

let materi=[

/* ===== IMAN KEPADA QADA DAN QADAR ===== */
["Percaya kepada qada dan qadar termasuk rukun iman ke-",["Ke-6","Ke-5","Ke-4","Ke-3"],0],
["Qada berarti...",["Ketetapan Allah sejak zaman azali","Pelaksanaan takdir","Perintah manusia","Keinginan pribadi"],0],
["Qadar berarti...",["Perwujudan ketetapan Allah","Nasihat guru","Hasil ujian","Cita-cita"],0],
["Contoh takdir mubram adalah...",["Kematian","Nilai ujian","Prestasi","Kemenangan lomba"],0],
["Sikap terhadap takdir adalah...",["Ikhtiar dan tawakal","Putus asa","Marah kepada Allah","Menyalahkan orang"],0],

/* ===== SURAH AL-HUJURAT ===== */
["Surah Al-Hujurat ayat 10 menjelaskan tentang...",["Persaudaraan","Zakat","Puasa","Haji"],0],
["Sesungguhnya orang mukmin itu bersaudara terdapat pada Surah...",["Al-Hujurat ayat 10","Al-Fil","Al-Kautsar","An-Nas"],0],
["Surah Al-Hujurat ayat 13 menjelaskan tentang...",["Perbedaan suku dan bangsa","Puasa","Haji","Zakat"],0],
["Manusia diciptakan bersuku-suku agar...",["Saling mengenal","Saling bermusuhan","Saling mengejek","Saling iri"],0],

/* ===== TOLERANSI ===== */
["Toleransi berarti...",["Menghargai perbedaan","Memaksa orang","Membenci","Menghina"],0],
["Contoh sikap toleransi adalah...",["Menghormati teman berbeda agama","Mengejek","Mengucilkan","Memaksa"],0],
["Kerukunan dapat tercipta jika kita...",["Saling menghargai","Berselisih","Bertengkar","Saling curiga"],0],

/* ===== KHULAFAUR RASYIDIN ===== */
["Khalifah pertama adalah...",["Abu Bakar","Umar","Utsman","Ali"],0],
["Khalifah kedua adalah...",["Umar bin Khattab","Ali","Utsman","Abu Bakar"],0],
["Khalifah ketiga adalah...",["Utsman bin Affan","Ali","Umar","Abu Bakar"],0],
["Khalifah keempat adalah...",["Ali bin Abi Thalib","Umar","Utsman","Abu Bakar"],0],
["Abu Bakar mendapat gelar...",["As-Siddiq","Al-Faruq","Dzunnurain","Karramallahu Wajhah"],0],
["Umar bin Khattab mendapat gelar...",["Al-Faruq","As-Siddiq","Dzunnurain","Al-Amin"],0],

/* ===== SIKAP ADIL & MUSYAWARAH ===== */
["Adil berarti...",["Tidak memihak","Pilih kasih","Curang","Berbohong"],0],
["Musyawarah dilakukan untuk mencapai...",["Mufakat","Pertengkaran","Permusuhan","Kekalahan"],0],
["Dalam musyawarah kita harus bersikap...",["Menghargai pendapat","Memaksakan kehendak","Marah","Diam saja"],0],

/* ===== ANTI PERUNDUNGAN ===== */
["Mengejek teman termasuk perilaku...",["Tercela","Terpuji","Baik","Wajar"],0],
["Jika melihat teman dibully kita harus...",["Menolong","Ikut mengejek","Diam saja","Menonton"],0],
["Islam mengajarkan untuk saling...",["Menyayangi","Membenci","Menghina","Menjatuhkan"],0],

/* ===== TANGGUNG JAWAB SOSIAL ===== */
["Menjaga kebersihan lingkungan termasuk...",["Tanggung jawab","Hak orang lain","Sikap malas","Perbuatan sia-sia"],0],
["Membuang sampah sembarangan termasuk perbuatan...",["Buruk","Baik","Terpuji","Santun"],0],
["Bekerja sama dalam kebaikan diperintahkan dalam Surah...",["Al-Maidah ayat 2","Al-Fil","An-Nas","Al-Kafirun"],0]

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
window.BANK_SOAL[6] = generateKelas6();
