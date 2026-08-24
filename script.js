function openLetter() {

    const opening = document.getElementById("opening");
    const mainContent = document.getElementById("mainContent");
    const music = document.getElementById("music");

    // Animasi halaman pembuka menghilang
    opening.style.opacity = "0";

    setTimeout(() => {

        // Sembunyikan halaman pembuka
        opening.style.display = "none";

        // Tampilkan isi website
        mainContent.style.display = "block";

        // Kembali ke bagian paling atas
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Mulai musik setelah user menekan tombol
        music.play().catch(() => {
            console.log("Musik tidak dapat diputar otomatis.");
        });

    }, 800);
}


/* =========================
   BALAS CONFESS VIA WHATSAPP
========================= */

function replyWhatsApp() {

    // GANTI DENGAN NOMOR WHATSAPP KAMU
    const nomorWhatsApp = "6288801297799";

    const pesan =
        "Aku sudah baca confes dari kamu \n\n" +
        "(masukan ucapan seperti makasih sudah mengungkapkan ini itu)\n\n" +
        "Jawabanku: ";

    const link =
        "https://wa.me/" +
        nomorWhatsApp +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(link, "_blank");
}