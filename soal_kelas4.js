/* =====================================================
   BANK SOAL PAIdBP KELAS 4 SD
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
function generateKelas4(){

let soal=[];

let materi=[

/* ===== IMAN KEPADA RASUL ===== */
["Iman kepada rasul termasuk rukun iman ke-",["Ke-4","Ke-3","Ke-5","Ke-6"],0],
["Jumlah rasul yang wajib kita ketahui ada...",["25","10","5","99"],0],
["Tugas rasul adalah menyampaikan...",["Wahyu Allah","Harta","Perintah raja","Pendapat sendiri"],0],
["Rasul memiliki sifat siddiq yang berarti...",["Jujur","Bohong","Malas","Marah"],0],
["Sifat amanah pada rasul berarti...",["Dapat dipercaya","Pelupa","Keras","Pendiam"],0],
["Sifat tabligh artinya...",["Menyampaikan wahyu","Diam saja","Marah","Menulis kitab"],0],
["Sifat fathanah berarti...",["Cerdas","Lemah","Takut","Bingung"],0],

/* ===== ZAKAT ===== */
["Zakat fitrah dibayarkan pada bulan...",["Ramadan","Syawal","Muharram","Safar"],0],
["Zakat fitrah bertujuan untuk...",["Membersihkan diri","Mencari pujian","Menambah harta","Menyombongkan diri"],0],
["Zakat mal berarti zakat atas...",["Harta","Makanan","Pakaian","Rumah"],0],
["Orang yang berhak menerima zakat disebut...",["Mustahik","Muzaki","Pedagang","Guru"],0],
["Memberikan zakat termasuk sikap...",["Peduli","Sombong","Iri","Marah"],0],

/* ===== PUASA RAMADAN ===== */
["Puasa wajib dilaksanakan pada bulan...",["Ramadan","Rajab","Syawal","Rabiul Awal"],0],
["Puasa dimulai dari terbit fajar hingga...",["Terbenam matahari","Tengah malam","Subuh lagi","Siang hari"],0],
["Salah satu hikmah puasa adalah...",["Melatih sabar","Menambah marah","Menyombongkan diri","Bermalas-malasan"],0],
["Orang sakit boleh tidak berpuasa dan harus...",["Mengganti di hari lain","Membayar uang","Tidak perlu apa-apa","Berhenti selamanya"],0],

/* ===== SURAH AT-TIN ===== */
["Surah At-Tin terdiri dari ... ayat",["8","7","6","9"],0],
["Surah At-Tin menjelaskan tentang...",["Penciptaan manusia","Zakat","Puasa","Perang"],0],
["Allah menciptakan manusia dalam bentuk...",["Sebaik-baiknya","Buruk","Lemah","Biasa saja"],0],

/* ===== SURAH AL-MA'UN ===== */
["Surah Al-Ma'un menjelaskan tentang...",["Peduli sesama","Perang","Puasa","Haji"],0],
["Orang yang mendustakan agama adalah yang tidak peduli kepada...",["Anak yatim","Orang kaya","Pedagang","Guru"],0],
["Memberi makan orang miskin termasuk perbuatan...",["Terpuji","Tercela","Sombong","Malas"],0],

/* ===== AKHLAK TERPUJI ===== */
["Amanah berarti...",["Dapat dipercaya","Bohong","Curang","Marah"],0],
["Sikap santun ditunjukkan dengan...",["Berkata sopan","Berteriak","Mengejek","Memukul"],0],
["Tanggung jawab berarti...",["Melaksanakan tugas","Menghindar","Bermain terus","Menyalahkan orang"],0],
["Tolong-menolong dalam kebaikan diperintahkan dalam Surah...",["Al-Maidah ayat 2","Al-Fil","An-Nas","Al-Kafirun"],0],

/* ===== SIKAP SOSIAL ===== */
["Membantu teman yang kesulitan termasuk sikap...",["Peduli","Iri","Marah","Sombong"],0],
["Mengunjungi teman yang sakit menunjukkan sikap...",["Empati","Malas","Takut","Marah"],0],
["Berbagi makanan kepada teman termasuk sikap...",["Dermawan","Pelupa","Pendiam","Kasar"],0]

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
window.BANK_SOAL[4] = generateKelas4();
