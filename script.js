function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);
document.getElementById('whatsapp-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Ganti nomor ini dengan nomor WhatsApp Anda (Gunakan kode negara, misal: 62812...)
    const phoneNumber = "628XXXXXXXXXX"; 

    // Ambil data dari form
    const name = document.getElementById('client-name').value;
    const service = document.getElementById('service-type').value;
    const time = document.getElementById('appointment-time').value;

    // Format pesan
    const message = `Halo, saya ingin menjadwalkan konsultasi hukum.%0A%0A` +
                    `*Nama:* ${name}%0A` +
                    `*Layanan:* ${service}%0A` +
                    `*Jadwal:* ${time.replace('T', ' Jam ')}%0A%0A` +
                    `Mohon konfirmasinya. Terima kasih.`;

    // Arahkan ke WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappURL, '_blank');
});