// important module
const fs = require(`fs`)
const prompt = require(`prompt-sync`)()
// fungsi untuk baca file
function bacaData() {
    const data = fs.readFileSync(`buku.json`, `utf-8`)
    return JSON.parse(data)
}

//fungsi simpan file
function simpanData(data) {
    fs.writeFileSync(`buku.json`, JSON.stringify(data, null, 2))
}

// tambah buku
function tambahBuku() {
    const data = bacaData()

    const judul = prompt("Masukan judul buku: ")

    const bukuBaru = {
        peminjam: "",
        id: Date.now(),
        judul: judul,
        dipinjam: false
    }

    data.push(bukuBaru)

    simpanData(data)

    console.log("Buku berhasil ditambahkan!")
}

//lihat buku
function lihatBuku() {
    const data =bacaData()

    console.log("\nDaftar buku: ")

    data.forEach(b => {
        console.log(
            `${b.id} - ${b.judul} (${b.dipinjam ? `Dipinjam ${b.peminjam}` : "Tersedia"}) `
        )
    });
}

//pinjam buku
function pinjamBuku() {
    const data = bacaData()

    const id = prompt("Masukan ID buku: ")

    const nama = prompt("Masukan nama peminjam: ")

    const buku = data.find(b => b.id == id)

    if (!buku) {
        console.log("Buku tidak ditemukan!")
        return
    }
    if (buku.dipinjam) {
        console.log("Buku sudah dinpinjam!, cari buku yang lain")
        return
    }

    buku.dipinjam = true
    buku.peminjam = nama
    simpanData(data)
    console.log("Buku berhasil dipinjam")
}

//kembalikan buku
function kembalikanBuku() {
    const data = bacaData()

    const id = prompt("Masukan ID buku: ")

    const buku = data.find(b => b.id == id)

    if (!buku) {
        console.log("Buku tidak ditemukan!")
        return
    }

    buku.dipinjam = false
    simpanData(data)
    console.log("Buku berhasil dikembalikan")
}

//buku tersedia
function bukuTersedia() {
    const data =bacaData()

    console.log("\nDaftar buku: ")

    const dataFilter = data.filter((b)=> !b.dipinjam)
    dataFilter.forEach(b => {
        console.log(
            `${b.id} - ${b.judul} (${b.dipinjam ? `Dipinjam ${b.peminjam}` : "Tersedia"}) `
        )
    });
}

//menu
while (true) {
    console.log("\n=== MENU ===")
    console.log("1. Tambah buku")
    console.log("2. Lihat buku")
    console.log("3. pinjam buku")
    console.log("4. kembalikan buku")
    console.log("5. buku tersedia")
    console.log("0. keluar")

    const pilih = prompt("Pilih: ")

    if (pilih === "1") tambahBuku()
    else if (pilih === "2") lihatBuku()
    else if (pilih === "3") pinjamBuku()
    else if (pilih === "4") kembalikanBuku()
    else if (pilih === "5") bukuTersedia()
    else if (pilih === "0") {
        console.log("Terimakasih sudah berkujung!")
        break
    }
    else console.log("Pilihan salah!")
}