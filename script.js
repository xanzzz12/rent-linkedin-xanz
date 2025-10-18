// Ambil elemen-elemen DOM
const rentBtn = document.getElementById('rentBtn');
const rentFormContainer = document.getElementById('rentFormContainer');
const rentForm = document.getElementById('rentForm');
const notification = document.getElementById('notification');
const reportFormContainer = document.getElementById('reportFormContainer'); // Ditambahkan
const reportForm = document.getElementById('reportForm');
const reportNotification = document.getElementById('reportNotification');
const langToggle = document.getElementById('langToggle');

// --- Tambahkan elemen-elemen untuk modal panduan ---
const guideBtn = document.getElementById('guideBtn');
const guideModal = document.getElementById('guideModal');
const guideModalTitle = document.getElementById('guideModalTitle');
const guideList = document.getElementById('guideList');
const modalClose = document.querySelector('.close');
// -----------------------------------------------

// Text content for English
const enText = {
    title: "Rent LinkedIn by Xanz",
    announcementTitle: "OFFICIAL ANNOUNCEMENT – PLEASE READ CAREFULLY",
    announcementDesc: "We are opening a LinkedIn account rental service specifically for product/service marketing needs in the United States & Europe.",
    scheduleTitle: "📅 Account Collection Schedule:",
    scheduleItems: [
        "<strong>Thursday - Tuesday:</strong> <span>8:00 PM – 12:00 AM WIB (according to admin confirmation)</span>",
        "<strong>Sunday:</strong> <span>Operational holiday</span>",
        "<strong>Wednesday:</strong> <span>Payment release day (Latest Thursday Morning/Afternoon)</span>"
    ],
    termsTitle: "📌 Requirements & Terms:",
    termsList: [
        // Item 1: { text: "...", highlight: "..." }
        { text: "LinkedIn account must be at least 1 year old (new accounts are not accepted). ", highlight: "+20 Connections." },
        // Item 2: string
        "Logging in is prohibited during the rental period!",
        // Item 3: { text: "...", highlight: "...", suffix: "..." }
        { text: "Honorarium: ", highlight: "$10/week", suffix: ", transferred every Monday (latest by Thursday afternoon)." },
        // Item 4: { text: "...", highlight: "...", suffix: "..." }
        { text: "If the account gets restricted and you successfully recover it, you are entitled to a bonus of ", highlight: "$5", suffix: " on the following payment (1x only)." },
        // Item 5: string
        "No coercion – the decision to rent is entirely yours.",
        // Item 6: { text: "...", sublist: [...] }
        { text: "Security:", sublist: ["Remove profile picture & personal information."] },
        // Item 7: string
        "Payment: Bank transfer or e-wallet (Dana/OVO/ShopeePay, etc.). There will be an adjustment for the USD to IDR exchange rate."
    ],
    importantNotice: "<strong>⚠️ IMPORTANT!</strong> Do not share email & password in groups! Admin will contact you privately.",
    thanks: "Thank you for your trust and support! 🙏",
    rentBtn: "Rent Account",
    contactBtn: "Contact Admin (6282185087005)",
    formTitle: "Rent a LinkedIn Account",
    formDesc: "Please fill in your LinkedIn account details to rent.",
    labelEmail: "Email :",
    labelPassword: "Password :",
    labelConnection: "Connection (number of connections):",
    labelAge: "Age (account age in years):",
    labelCode: "Code :",
    labelStatus: "Account Type (new or unrestricted):",
    statusOptions: ["-- Select Type --", "Unrestricted Account", "New Account"],
    submitBtn: "Send Account",
    reportTitle: "Verification Report Form",
    reportDesc: "Please upload the WhatsApp chat proof and additional information.",
    labelSsChat: "Upload Chat Screenshot :",
    labelEmailLapor: "Email (from previous form):",
    labelReff: "Referral Email (if any):",
    submitReportBtn: "Send Report to WhatsApp",
    footerText: "&copy; 2024 Rent LinkedIn by Xanz. All rights reserved.",
    successMsg: "Your LinkedIn account data has been sent to WhatsApp! Please check your messages.",
    reportSuccessMsg: "Verification report successfully sent to WhatsApp! Thank you.",
    langToggle: "Ganti ke Bahasa",
    // --- Tambahkan teks untuk panduan ---
    guideTitle: "Usage Guide",
    guideSteps: [
        "Scroll down and click Rent Account",
        "Fill the rent form correctly",
        "Click the send account button, you will switch tabs or automatically go to whatsapp (don't close the browser)",
        "Wait for a reply from the foreign admin, he will ask for the code, and send the verification code.",
        "After confirmation, take a screenshot of the chat and return to the website",
        "Scroll down to the bottom and fill out the verification report form",
        "You will switch tabs again or go directly to the whatsapp app",
        "Send the proof of chat screenshot with the foreign admin, account email, and reff (if any)"
    ]
    // -----------------------------------
};

// Text content for Indonesian - PERBAIKAN UNTUK HIGHLIGHT
const idText = {
    title: "Sewa LinkedIn oleh Xanz",
    announcementTitle: "PENGUMUMAN RESMI – HARAP DIBACA SEKSAMA",
    announcementDesc: "Kami membuka layanan sewa akun LinkedIn khusus untuk kebutuhan pemasaran produk/layanan di Amerika Serikat & Eropa.",
    scheduleTitle: "📅 Jadwal Pengumpulan Akun:",
    scheduleItems: [
        "<strong>Kamis - Selasa:</strong> <span>20.00–00.00 WIB (sesuai konfirmasi admin)</span>",
        "<strong>Minggu:</strong> <span>Libur operasional</span>",
        "<strong>Rabu:</strong> <span>Hari pencairan pembayaran (Paling Lambat Kamis Pagi-Siang)</span>"
    ],
    termsTitle: "📌 Persyaratan & Ketentuan:",
    termsList: [
        // Item 1: { text: "...", highlight: "..." }
        { text: "Akun LinkedIn minimal 1 tahun (tidak menerima akun baru). ", highlight: "+20 Koneksi." },
        // Item 2: string
        "Dilarang login selama masa penyewaan!",
        // Item 3: { text: "...", highlight: "...", suffix: "..." }
        { text: "Honor: ", highlight: "$10/minggu", suffix: ", ditransfer setiap Senin (paling lambat Kamis siang)." },
        // Item 4: { text: "...", highlight: "...", suffix: "..." }
        { text: "Jika akun terkena restriksi dan Anda berhasil memulihkannya, anda berhak mendapatkan bonus ", highlight: "$5", suffix: " pada payment berikutnya (1x)." },
        // Item 5: string
        "Tanpa paksaan – keputusan sewa sepenuhnya milik Anda.",
        // Item 6: { text: "...", sublist: [...] }
        { text: "Keamanan:", sublist: ["Hapus foto profil & info personal."] },
        // Item 7: string
        "Pembayaran: Transfer bank atau e-wallet (Dana/OVO/ShopeePay, dll.). Ada penyesuaian nilai konversi USD ke IDR."
    ],
    importantNotice: "<strong>⚠️ PENTING!</strong> Jangan bagikan email & password di grup! Admin akan menghubungi Anda secara privat.",
    thanks: "Terima kasih atas kepercayaan dan dukungannya! 🙏",
    rentBtn: "Sewa Akun",
    contactBtn: "Hubungi Admin (6282185087005)",
    formTitle: "Sewa Akun LinkedIn",
    formDesc: "Silakan isi data akun LinkedIn Anda untuk disewakan.",
    labelEmail: "Email :",
    labelPassword: "Password :",
    labelConnection: "Connection (jumlah koneksi):",
    labelAge: "Umur (lama akun dalam tahun):",
    labelCode: "Code :",
    labelStatus: "Pilihan (akun new atau unrestricted):",
    statusOptions: ["-- Pilih Status --", "Unrestricted (Tidak Dibatasi)", "New (Baru)"],
    submitBtn: "Kirim Akun",
    reportTitle: "Form Laporan Verifikasi Sewa",
    reportDesc: "Silakan unggah bukti chat WhatsApp dan informasi tambahan.",
    labelSsChat: "Upload Screenshot Chat :",
    labelEmailLapor: "Email (dari form sebelumnya):",
    labelReff: "Email Reff (jika ada):",
    submitReportBtn: "Kirim Laporan ke WhatsApp",
    footerText: "&copy; 2024 Sewa LinkedIn oleh Xanz. Hak cipta dilindungi.",
    successMsg: "Data akun LinkedIn Anda telah dikirim ke WhatsApp! Silakan cek pesan Anda.",
    reportSuccessMsg: "Laporan verifikasi berhasil dikirim ke WhatsApp! Terima kasih.",
    langToggle: "Switch to English",
    // --- Tambahkan teks untuk panduan ---
    guideTitle: "Panduan Penggunaan",
    guideSteps: [
        "Scroll kebawah dan klik Sewa Akun",
        "Isi form sewa akun dengan benar",
        "Klik tombol kirim akun, anda akan berpindah tab atau langsung otomatis berpindah ke whatsapp (jangan tutup browser)",
        "tunggu balasan dari admin bule, beliau akan meminta kode, dan kirimkan kode verifikasi.",
        "setelah di konfirmasi, screenchot chat dan kembali ke website",
        "scroll ke paling bawah dan isi form lapor verifikasi sewa",
        "anda akan kembali berpindah tab atau langsung berpindah ke aplikasi whatsapp",
        "kirim bukti screenshot chat dengan admin bule, email akun, serta reff (jika ada)"
    ]
    // -----------------------------------
};

// State bahasa saat ini
let currentLang = 'en'; // Default bahasa Inggris

// Fungsi untuk mengganti teks berdasarkan bahasa
function updateTexts(lang) {
    const texts = lang === 'en' ? enText : idText;

    // Update static elements
    document.getElementById('title').textContent = texts.title;
    document.getElementById('announcement-title').textContent = texts.announcementTitle;
    document.getElementById('announcement-desc').textContent = texts.announcementDesc;
    document.getElementById('schedule-title').textContent = texts.scheduleTitle;
    document.getElementById('terms-title').textContent = texts.termsTitle;
    document.getElementById('thanks').textContent = texts.thanks;
    document.getElementById('rentBtn').textContent = texts.rentBtn;
    document.querySelector('.btn-whatsapp').textContent = texts.contactBtn;
    document.getElementById('form-title').textContent = texts.formTitle;
    document.getElementById('form-desc').textContent = texts.formDesc;
    document.getElementById('label-email').textContent = texts.labelEmail;
    document.getElementById('label-password').textContent = texts.labelPassword;
    document.getElementById('label-connection').textContent = texts.labelConnection;
    document.getElementById('label-age').textContent = texts.labelAge;
    document.getElementById('label-code').textContent = texts.labelCode;
    document.getElementById('label-status').textContent = texts.labelStatus;
    document.getElementById('submit-btn').textContent = texts.submitBtn;
    document.getElementById('report-title').textContent = texts.reportTitle;
    document.getElementById('report-desc').textContent = texts.reportDesc;
    document.getElementById('label-ssChat').textContent = texts.labelSsChat;
    document.getElementById('label-emailLapor').textContent = texts.labelEmailLapor;
    document.getElementById('label-reff').textContent = texts.labelReff;
    document.getElementById('submit-report-btn').textContent = texts.submitReportBtn;
    document.getElementById('footer-text').textContent = texts.footerText;
    document.getElementById('important-notice').innerHTML = texts.importantNotice; // Use innerHTML for HTML content

    // Update dynamic lists
    const scheduleList = document.getElementById('schedule-list');
    scheduleList.innerHTML = '';
    texts.scheduleItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.id = `schedule-item-${index + 1}`;
        li.innerHTML = item; // Use innerHTML for HTML content in list items
        scheduleList.appendChild(li);
    });

    // Update Terms List - More complex due to nested structure and HTML tags
    const termsList = document.getElementById('terms-list');
    termsList.innerHTML = '';
    texts.termsList.forEach((item, index) => {
        const li = document.createElement('li');
        li.id = `term-${index + 1}`;

        // Check if item is an object (for highlight or sublist) or a simple string
        if (typeof item === 'object') {
            if (item.highlight) {
                // Handle different structures for items with highlight
                if (item.suffix) {
                    // For items like "text <highlight> suffix." (e.g., item 3, 4 in enText/idText)
                    li.innerHTML = item.text; // Add the initial text part
                    const highlightSpan = document.createElement('span');
                    highlightSpan.className = 'highlight';
                    highlightSpan.textContent = item.highlight;
                    li.appendChild(highlightSpan); // Add the highlight span
                    li.appendChild(document.createTextNode(item.suffix)); // Add the suffix text node
                } else {
                    // For items like "text <highlight>" (e.g., item 1 in enText/idText)
                    li.innerHTML = item.text; // Set the text part first
                    const highlightSpan = document.createElement('span');
                    highlightSpan.className = 'highlight';
                    highlightSpan.textContent = item.highlight;
                    li.appendChild(highlightSpan); // Append the highlight span
                }
            } else if (item.sublist) {
                // For item 6: "text" + "sublist"
                li.innerHTML = item.text; // Set the main text first
                const subUl = document.createElement('ul');
                subUl.id = `term-${index + 1}-sublist`;
                item.sublist.forEach((subItem, subIndex) => {
                    const subLi = document.createElement('li');
                    subLi.id = `term-${index + 1}${String.fromCharCode(97 + subIndex)}`; // term-6a, term-6b, etc.
                    subLi.textContent = subItem; // Use textContent for sub-item content (no HTML tags expected here)
                    subUl.appendChild(subLi);
                });
                li.appendChild(subUl);
            }
        } else {
            // If it's a simple string, just set the text content
            li.textContent = item;
        }
        termsList.appendChild(li);
    });

    // Update select options
    const statusSelect = document.getElementById('status');
    statusSelect.innerHTML = '';
    texts.statusOptions.forEach((opt, index) => {
        const option = document.createElement('option');
        option.value = index === 0 ? "" : (index === 1 ? "unrestricted" : "new");
        option.textContent = opt;
        statusSelect.appendChild(option);
    });

    // Update button toggle text
    langToggle.textContent = texts.langToggle;

    // --- Update teks modal panduan ---
    guideModalTitle.textContent = texts.guideTitle;
    guideList.innerHTML = ''; // Kosongkan dulu list
    texts.guideSteps.forEach((step, index) => {
        const li = document.createElement('li');
        li.id = `guide-step-${index + 1}`;
        li.textContent = step;
        guideList.appendChild(li);
    });
    // -----------------------------------
}

// Tampilkan bahasa default (Inggris)
updateTexts(currentLang);

// Event listener untuk tombol toggle bahasa
langToggle.addEventListener('click', function() {
    currentLang = currentLang === 'en' ? 'id' : 'en';
    updateTexts(currentLang);
});

// Tampilkan form sewa saat tombol Rent diklik
rentBtn.addEventListener('click', function() {
    rentFormContainer.style.display = 'block';
    rentFormContainer.scrollIntoView({ behavior: 'smooth' });
});

// Fungsi untuk menampilkan notifikasi
function showNotification(element, message, isSuccess) {
    element.textContent = message;
    element.className = 'notification ' + (isSuccess ? 'success' : 'error');
    element.style.display = 'block';
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000); // Hilang setelah 5 detik
}

// Fungsi untuk membuat pesan WhatsApp berdasarkan tipe akun
function generateWhatsAppMessage(formData, isReport = false) {
    if (isReport) {
        // Pesan untuk laporan verifikasi (tetap dalam bahasa Inggris untuk admin)
        // Tambahkan instruksi manual untuk melampirkan gambar
        return `Verification Report:\n` +
               `Email: ${formData.emailLapor}\n` +
               `Referral Email: ${formData.reff || 'None'}\n` +
               `[IMPORTANT: Please attach the screenshot from the previous form now.]`;
    } else {
        // Pesan untuk sewa akun - berbeda tergantung tipe akun, tetapi format teks tetap dalam bahasa Inggris untuk admin
        const statusValue = formData.status;
        let messageHeader = "Rent a LinkedIn Account";
        let unblockedLine = "";

        if (statusValue === "unrestricted") {
            messageHeader = "Rent LinkedIn Account";
            unblockedLine = "UNRESTRICTED\n";
        } // Jika new, gunakan header default tanpa tambahan

        // Format pesan tetap dalam bahasa Inggris untuk konsistensi admin
        // Ubah "Age" di pesan ke "Years" sesuai perubahan label
        return `${messageHeader}\n${unblockedLine}` +
               `Email    : ${formData.email}\n` +
               `Password : ${formData.password}\n` +
               `Connection : ${formData.connection}\n` +
               `Age (Years) : ${formData.age}\n` +
               `Code: ${formData.code}`;
    }
}

// Fungsi untuk mengirim data ke WhatsApp
// Ganti nomor di sini sesuai permintaan
function sendToWhatsApp(data, isReport = false) {
    const phoneNumber = isReport ? '6282185087005' : '12133299206'; // Laporan -> 62821..., Sewa -> +1 213...
    const message = encodeURIComponent(generateWhatsAppMessage(data, isReport));
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// Event listener untuk form sewa
rentForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah submit default

    const formData = {
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        connection: document.getElementById('connection').value,
        age: parseFloat(document.getElementById('age').value), // Ubah ke float untuk tahun
        code: document.getElementById('code').value,
        status: document.getElementById('status').value
    };

    // Kirim data ke WhatsApp (akan ke +1 213... karena isReport = false)
    sendToWhatsApp(formData, false);

    // Tampilkan notifikasi (dalam bahasa aktif saat ini)
    const texts = currentLang === 'en' ? enText : idText;
    showNotification(notification, texts.successMsg, true);

    // Reset form
    rentForm.reset();

    // --- Tambahkan bagian ini ---
    // Tampilkan form laporan verifikasi setelah kirim form sewa
    reportFormContainer.style.display = 'block'; // Ganti dari hidden ke block
    // Scroll ke form laporan
    reportFormContainer.scrollIntoView({ behavior: 'smooth' });
    // ---------------------------

    // Scroll ke atas setelah kirim (opsional, bisa dihapus jika ingin tetap di form laporan)
    // window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Event listener untuk form laporan
reportForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah submit default

    const formData = {
        emailLapor: document.getElementById('emailLapor').value,
        reff: document.getElementById('reff').value
        // Perhatikan: ssChat (file) tidak diambil sebagai teks
    };

    // Kirim data teks laporan ke WhatsApp (akan ke 62821... karena isReport = true)
    sendToWhatsApp(formData, true); // isReport = true

    // Tampilkan notifikasi laporan (dalam bahasa aktif saat ini)
    const texts = currentLang === 'en' ? enText : idText;
    // Perbarui pesan notifikasi untuk mengingatkan user melampirkan gambar
    const updatedReportMsg = currentLang === 'en' 
        ? 'Report sent! Please manually attach the screenshot to the WhatsApp message.' 
        : 'Laporan terkirim! Silakan lampirkan screenshot secara manual ke pesan WhatsApp.';
    showNotification(reportNotification, updatedReportMsg, true);

    // Reset form laporan
    reportForm.reset();
    // Reset input file
    document.getElementById('ssChat').value = '';

    // Scroll ke atas setelah kirim
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Logika untuk Modal Panduan ---
// Fungsi untuk membuka modal
function openModal(modal) {
    modal.style.display = 'block';
    // Pastikan scroll ke atas modal saat dibuka (opsional, karena modal di tengah)
    // window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi untuk menutup modal
function closeModal(modal) {
    modal.style.display = 'none';
}

// Event listener untuk tombol panduan
guideBtn.addEventListener('click', function() {
    openModal(guideModal);
});

// Event listener untuk tombol close modal
modalClose.addEventListener('click', function() {
    closeModal(guideModal);
});

// Tutup modal jika klik di luar konten
window.addEventListener('click', function(event) {
    if (event.target === guideModal) {
        closeModal(guideModal);
    }
});
// -----------------------------------