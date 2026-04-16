function orderProduk(namaProduk) {
    let nomor = "62859102651125";
    let pesan = "Halo, saya ingin order " + namaProduk;

    let url = "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan);
    window.open(url, "_blank");
}

function klikArtikel() {
    alert("Terima kasih sudah melihat produk kami 😄");
}