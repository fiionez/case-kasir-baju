console.log("toko online kaos")
let trs = 0
let totalDiskon = 0
let totalpendapatan = 0
for(let i = 1; i < 2 ; i++ ) {
	trs = trs + i
let diskon = 0
const tr = ["kaos", "jaket"]
// let JenisBaju = Prompt("masukan jenis baju : " )
// let hargaSatuan = Prompt("masukan harga satuan baju : " )
// let Jumlah = Prompt("masukan jumlah barang : " )
// let SesiP = Prompt("masukan sesi pembelian : " )

 JenisBaju = "jaket"
 hargaSatuan = 75000
 Jumlah = 30
 SesiP = "malam"

const data = []
hargatotal = Jumlah * hargaSatuan;
function afterDiskon(harga,diskon) {
	let besaran = harga * (diskon / 100);
	const akhir = harga - besaran
	console.log(`harga setelah diskon = ${akhir}`)
	console.log("besaran diskon : " , besaran)

}
function prosesDiskon(Jumlah) {
	if ( Jumlah <= 10) {
		console.log("tidak mendapat diskon")
		totalpendapatan += akhir
	} else if ( Jumlah > 10 && Jumlah <= 20) {
		diskon = 5
		Jumlah -= 10
		let besaran = (hargaSatuan * 10) * 0.05;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran
		if (Jumlah > 0 ) {
		console.log("besaran diskon ", diskon)
		let besaran = (hargaSatuan * Jumlah) * 0.1;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran

		}
	} else if (Jumlah > 20) {
		Jumlah -= 10
		diskon = 7
		let besaran = (hargaSatuan * 10) * 0.07;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran
		if( Jumlah >= 10 ) {
			Jumlah -= 10
			diskon = 15
			let besaran = (hargaSatuan * 10) * 0.15;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran

			if (Jumlah > 0){
				diskon = 25
				console.log("diskon",diskon)
					let besaran = (hargaSatuan * Jumlah ) * 0.25;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran
			}
		}
	}
}

if (SesiP == "pagi") {
	prosesDiskon(Jumlah)
} else if (SesiP == "malam") {
	if ( Jumlah <= 10) {
		let besaran = (hargaSatuan * Jumlah) * 0.05;
		const akhir = hargatotal - besaran
		totalpendapatan += akhir
	} else if ( Jumlah > 10 && Jumlah <= 20) {
		diskon = 5
		Jumlah -= 10
		let besaran = (hargaSatuan * 10) * 0.05;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran
		if (Jumlah > 0 ) {
			diskon = 10
			Jumlah -= 10
		console.log("besaran diskon ", diskon)
		let besaran = (hargaSatuan * Jumlah) * 0.1;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran

		}
	} else if (Jumlah > 20) {
		if (Jumlah <= 10) {
		Jumlah = 10
		diskon = 7
		let besaran = (hargaSatuan * 10) * 0.07;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
		totalDiskon += besaran }
		else if( Jumlah >= 11 && Jumlah < 20 ) {
			Jumlah -= 10
			diskon = 15
			let besaran = (hargaSatuan * 10) * 0.15;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran

			
		}else if (Jumlah >= 20){
				diskon = 25
				console.log("diskon",diskon)
					let besaran = (hargaSatuan * Jumlah ) * 0.25;
					const akhir = hargatotal - besaran
					console.log(`harga setelah diskon = ${akhir}`)
					console.log("besaran diskon : " , besaran)
					totalpendapatan += akhir
					totalDiskon += besaran 
			}
	}
}  else if (SesiP == "siang") {
	console.log("sesi siang tidak mendapat diskon")
	totalpendapatan += Jumlah * hargaSatuan
}
console.log("jenis baju yang di beli ", JenisBaju)
console.log("harga satuan ", hargaSatuan)
console.log("harga sebelum diskon", hargatotal)
console.log("sesi : ", SesiP)



}
	
console.log("total trs ; ", trs)
console.log("total pendapatan toko : ", totalpendapatan)
console.log("total diskon toko : ", totalDiskon)
console.log("rata rata : ", totalpendapatan )