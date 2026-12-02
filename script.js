
// ===================================
// HIMPU - PETUALANGAN DUNIA HIMPUNAN
// CHATBOT GRATIS TANPA API KEY
// ===================================

// MEMULAI APLIKASI
function mulaiAplikasi() {
    const inputNama = document.getElementById("nama-siswa");
    const halamanAwal = document.getElementById("halaman-awal");
    const aplikasiUtama = document.getElementById("aplikasi-utama");
    const sapaan = document.getElementById("sapaan-pengguna");

    const nama = inputNama.value.trim();

    if (nama === "") {
        alert("Nama kamu belum diisi. Yuk, isi dulu! 😊");
        inputNama.focus();
        return;
    }

    halamanAwal.style.display = "none";
    aplikasiUtama.style.display = "block";
    sapaan.textContent = `Halo, ${nama}! Selamat belajar di HIMPU 💗`;

    localStorage.setItem("namaSiswaHIMPU", nama);
    window.scrollTo(0, 0);
}

// GANTI PENGGUNA
function gantiPengguna() {
    localStorage.removeItem("namaSiswaHIMPU");

    document.getElementById("nama-siswa").value = "";
    document.getElementById("aplikasi-utama").style.display = "none";
    document.getElementById("halaman-awal").style.display = "flex";

    window.scrollTo(0, 0);
    document.getElementById("nama-siswa").focus();
}

// DATABASE JAWABAN TEMAN BELAJAR HIMPU
function cariJawaban(pertanyaan) {
    const pesan = pertanyaan.toLowerCase();

    if (pesan.includes("apa itu himpunan") ||
        pesan.includes("pengertian himpunan")) {
        return "Himpunan adalah kumpulan objek yang memiliki ciri atau sifat yang jelas. 🌷 Contohnya, A = {2, 4, 6, 8}, yaitu himpunan bilangan genap kurang dari 10. Coba, menurutmu apakah kumpulan nama bulan termasuk himpunan?";
    }

    if (pesan.includes("anggota") || pesan.includes("elemen")) {
        return "Anggota himpunan adalah objek yang terdapat dalam suatu himpunan. Contohnya, A = {1, 2, 3}. Anggota A adalah 1, 2, dan 3. Anggota himpunan biasanya dilambangkan dengan ∈.";
    }

    if (pesan.includes("himpunan kosong")) {
        return "Himpunan kosong adalah himpunan yang tidak memiliki anggota. Lambangnya adalah ∅ atau {}. Contohnya, himpunan bilangan asli yang kurang dari 1.";
    }

    if (pesan.includes("himpunan semesta")) {
        return "Himpunan semesta adalah himpunan yang memuat semua anggota atau objek yang sedang dibicarakan. Lambangnya adalah S.";
    }

    if (pesan.includes("himpunan bagian") ||
        pesan.includes("subset")) {
        return "Himpunan bagian adalah himpunan yang semua anggotanya juga menjadi anggota himpunan lain. Contohnya, A = {1, 2} merupakan himpunan bagian dari B = {1, 2, 3}.";
    }

    if (pesan.includes("irisan")) {
        return "Irisan adalah anggota yang sama dari dua himpunan. Contoh: A = {1, 2, 3} dan B = {2, 3, 4}. Maka A ∩ B = {2, 3}. Jadi, angka yang sama adalah 2 dan 3.";
    }

    if (pesan.includes("gabungan")) {
        return "Gabungan adalah semua anggota dari dua himpunan tanpa menuliskan anggota yang sama dua kali. Contoh: A = {1, 2} dan B = {2, 3}. Maka A ∪ B = {1, 2, 3}.";
    }

    if (pesan.includes("komplemen")) {
        return "Komplemen adalah anggota himpunan semesta yang bukan anggota himpunan tertentu. Contoh: S = {1, 2, 3, 4} dan A = {1, 2}. Maka Aᶜ = {3, 4}.";
    }

    if (pesan.includes("diagram venn") ||
        pesan.includes("diagram")) {
        return "Diagram Venn adalah gambar untuk menunjukkan hubungan antarhimpunan. Biasanya menggunakan lingkaran untuk menggambarkan himpunan dan persegi panjang untuk menggambarkan himpunan semesta.";
    }

    if (pesan.includes("contoh himpunan")) {
        return "Contoh himpunan antara lain: kumpulan bilangan genap, kumpulan nama hari, dan kumpulan huruf vokal. Contoh: A = {a, i, u, e, o}.";
    }

    if (pesan.includes("bilangan genap")) {
        return "Bilangan genap adalah bilangan yang habis dibagi 2. Contohnya 2, 4, 6, 8, 10, dan seterusnya.";
    }

    if (pesan.includes("bilangan ganjil")) {
        return "Bilangan ganjil adalah bilangan yang tidak habis dibagi 2. Contohnya 1, 3, 5, 7, dan 9.";
    }

    if (pesan.includes("lambang") || pesan.includes("simbol")) {
        return "Beberapa lambang dalam Himpunan: ∈ berarti anggota, ∉ berarti bukan anggota, ∪ berarti gabungan, ∩ berarti irisan, dan ∅ berarti himpunan kosong.";
    }

    if (pesan.includes("halo") ||
        pesan.includes("hai") ||
        pesan.includes("assalamualaikum")) {
        return "Halo juga! 👋💗 Selamat datang di Teman Belajar HIMPU. Ada yang ingin kamu pelajari tentang Himpunan hari ini?";
    }

    if (pesan.includes("terima kasih") ||
        pesan.includes("makasih")) {
        return "Sama-sama! 🌷 Senang bisa menemanimu belajar. Tetap semangat, ya!";
    }

    if (pesan.includes("siapa kamu")) {
        return "Aku adalah Teman Belajar HIMPU! 🤖💗 Aku siap menemanimu memahami materi Himpunan dengan cara yang sederhana dan menyenangkan.";
    }

    if (pesan.includes("materi apa")) {
        return "Di HIMPU kita bisa belajar pengertian himpunan, anggota himpunan, himpunan kosong, himpunan semesta, himpunan bagian, diagram Venn, irisan, gabungan, dan komplemen.";
    }

    return "Terima kasih sudah bertanya! 🌸 Aku belum menemukan jawaban untuk pertanyaan itu. Coba tanyakan tentang pengertian himpunan, anggota, himpunan kosong, diagram Venn, irisan, gabungan, atau komplemen, ya!";
}

// MENGIRIM PESAN CHATBOT
function kirimPesan() {
    const input = document.getElementById("input-chat");
    const chatBox = document.getElementById("chat-box");
    const tombol = document.getElementById("tombol-kirim");

    const pesanAsli = input.value.trim();

    if (pesanAsli === "") {
        alert("Tulis pertanyaan terlebih dahulu, ya! 😊");
        return;
    }

    const pesanSiswa = document.createElement("div");
    pesanSiswa.className = "pesan-siswa";
    pesanSiswa.textContent = pesanAsli;
    chatBox.appendChild(pesanSiswa);

    input.value = "";
    tombol.disabled = true;

    const pesanBot = document.createElement("div");
    pesanBot.className = "pesan-bot";
    pesanBot.textContent = cariJawaban(pesanAsli);

    chatBox.appendChild(pesanBot);

    chatBox.scrollTop = chatBox.scrollHeight;
    tombol.disabled = false;
}

// MEMULIHKAN NAMA PENGGUNA
document.addEventListener("DOMContentLoaded", function () {
    const namaTersimpan = localStorage.getItem("namaSiswaHIMPU");

    if (namaTersimpan) {
        document.getElementById("halaman-awal").style.display = "none";
        document.getElementById("aplikasi-utama").style.display = "block";
        document.getElementById("sapaan-pengguna").textContent =
            `Halo, ${namaTersimpan}! Selamat belajar di HIMPU 💗`;
    }

    // MENGIRIM PESAN DENGAN TOMBOL ENTER
    const inputChat = document.getElementById("input-chat");

    if (inputChat) {
        inputChat.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                kirimPesan();
            }
        });
    }
});
