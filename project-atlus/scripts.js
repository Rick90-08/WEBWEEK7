document.addEventListener('DOMContentLoaded', () => {

    // Fitur 1: Tombol Info (Dulu Tombol Sapa)
    const welcomeButton = document.getElementById('welcome-btn');
    welcomeButton.addEventListener('click', () => {
        alert('Selamat Datang di ATLUS Game Vault!\n\nWebsite ini adalah arsip dari seri game ikonik ATLUS. Klik pada setiap kartu game untuk melihat kutipan khasnya!');
    });

    // Fitur 2: Judul Utama Berubah Warna Saat Diklik
    const mainTitle = document.getElementById('main-title');
    const titleColors = ['#e4001c', '#ffc400', '#3d8bff', '#00a1ff', '#fff'];
    let currentTitleColorIndex = 0;
    mainTitle.addEventListener('click', () => {
        currentTitleColorIndex = (currentTitleColorIndex + 1) % titleColors.length;
        mainTitle.style.color = titleColors[currentTitleColorIndex];
    });

    // Fitur 3: Validasi Form Pendaftaran kru
    const feedbackForm = document.getElementById('feedback-form');
    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = document.getElementById('name');
        const gameInput = document.getElementById('favorite-game');

        if (nameInput.value.trim() === '' || gameInput.value.trim() === '') {
            alert('Peringatan: Semua data harus diisi untuk bergabung dengan kru!');
        } else {
            alert(`Pendaftaran Berhasil, ${nameInput.value.trim()}!\n\nLaporan misimu untuk game "${gameInput.value.trim()}" telah diterima. Selamat datang di tim!`);
            feedbackForm.reset();
        }
    });

    // FITUR BARU: Interaktivitas Kartu Game
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            const gameTitle = card.querySelector('h3').innerText;
            const gameMessage = card.dataset.message; // Mengambil pesan dari atribut data-message

            if (gameMessage) {
                alert(`[ ${gameTitle} ]\n\n"${gameMessage}"`);
            }
        });
    });
});