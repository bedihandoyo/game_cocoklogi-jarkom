document.addEventListener('DOMContentLoaded', () => {
    // Referensi ke elemen-elemen di layar awal
    const startScreen = document.getElementById('start-screen');
    const playerNameInput = document.getElementById('player-name');
    const startGameButton = document.getElementById('start-game-button');

    // Referensi ke elemen-elemen di layar game
    const gameScreen = document.getElementById('game-screen');
    const gameTitle = document.getElementById('game-title');
    const gameArea = document.getElementById('game-area');
    const scoreElement = document.getElementById('score');
    const timerElement = document.getElementById('timer');
    const restartButton = document.getElementById('restart-button');

    // Elemen Audio
    const matchSound = document.getElementById('match-sound');
    const noMatchSound = document.getElementById('nomatch-sound');
    const clickSound = document.getElementById('click-sound');
    const winSound = document.getElementById('win-sound');
    const loseSound = document.getElementById('lose-sound');

    // Daftar pasangan kata (sama seperti sebelumnya)
    const wordPairs = [
        { id: 1, indo: 'jaringan kompute', english: 'Sekumpulan komputer/perangkat yang saling terhubung untuk berbagi data/sumber daya' },
        { id: 2, indo: 'LAN', english: 'Local Area Network' },
        { id: 3, indo: 'Wan', english: 'Wide Area Network' },
        { id: 4, indo: 'Server', english: 'Menyediakan layanan untuk client' },
        { id: 5, indo: 'Client', english: 'Mengakses layanan dari server' },
        { id: 6, indo: 'Topologi jaringan', english: 'Bentuk/pola hubungan antar komputer' },
        { id: 7, indo: 'Topologi paling populer digunakan saat ini', english: 'star' },
        { id: 8, indo: 'Router', english: 'Menghubungkan jaringan berbeda dan mengatur jalur data' },
        { id: 9, indo: 'Switch', english: 'Menghubungkan perangkat dan mengirim data ke tujuan spesifik' },
        { id: 10, indo: 'Hub', english: 'Mengirim data ke semua perangkat dalam jaringan' },
        { id: 11, indo: 'Repeater', english: 'Memperkuat sinyal jaringan' },
        { id: 12, indo: 'Access Point', english: 'Menghubungkan perangkat nirkabel ke jaringan kabel' },
        { id: 13, indo: 'NIC', english: 'Network Interface Card (kartu jaringan)' },
        { id: 14, indo: 'Firewall', english: 'Melindungi jaringan dari akses ilegal' },
        { id: 15, indo: 'Modem', english: 'Mengubah sinyal digital ke analog dan sebaliknya' },
        { id: 16, indo: 'Bridge', english: 'Perangkat untuk menghubungkan dua segmen jaringan' },
        { id: 17, indo: 'Server Proxy', english: 'Menyaring, menyimpan cache, dan mengatur akses internet' },
        { id: 18, indo: 'IP Address', english: 'Alamat unik perangkat dalam jaringan' },
        { id: 19, indo: 'Mac Address', english: 'Alamat fisik unik perangkat jaringan' },
        { id: 20, indo: 'DNS', english: 'Mengubah nama domain menjadi IP Address' }
    ];

    let selectedCards = [];
    let score = 0;
    let matchesFound = 0;
    let timer;
    let timeLeft = 300;
    let isGameRunning = false;
    let playerName = '';

    // Fungsi untuk memutar suara
    function playSound(audioElement) {
        if (audioElement) {
            audioElement.currentTime = 0;
            audioElement.play().catch(e => console.log("Audio play error:", e));
        }
    }

    // Fungsi untuk mengacak array
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Fungsi untuk memulai game
    function startGame() {
        // Pindah dari layar awal ke layar game
        startScreen.classList.remove('active');
        gameScreen.classList.add('active');

        playerName = playerNameInput.value.trim();
        if (playerName === '') {
            playerName = 'Pemain'; // Nama default jika kosong
        }
        gameTitle.textContent = `Selamat Datang, ${playerName}!`;
        
        isGameRunning = true;
        score = 0;
        matchesFound = 0;
        timeLeft = 300;
        scoreElement.textContent = `Skor: ${score}`;
        timerElement.textContent = `Waktu: ${timeLeft}`;
        restartButton.style.display = 'none';
        gameArea.innerHTML = ''; // Hapus kartu lama

        createBoard();
        
        timer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = `Waktu: ${timeLeft}`;
            if (timeLeft <= 0) {
                endGame(false);
            }
        }, 1000);
    }
    
    // Fungsi untuk membuat papan game (sama seperti sebelumnya)
    function createBoard() {
        const indoWords = shuffle([...wordPairs]);
        const englishWords = shuffle([...wordPairs]);

        const indoColumn = document.createElement('div');
        indoColumn.className = 'column indo-column';
        const englishColumn = document.createElement('div');
        englishColumn.className = 'column english-column';

        indoWords.forEach(pair => {
            const card = document.createElement('div');
            card.classList.add('card', 'indo');
            card.textContent = pair.indo;
            card.dataset.id = pair.id;
            card.addEventListener('click', handleCardClick);
            indoColumn.appendChild(card);
        });

        englishWords.forEach(pair => {
            const card = document.createElement('div');
            card.classList.add('card', 'english');
            card.textContent = pair.english;
            card.dataset.id = pair.id;
            card.addEventListener('click', handleCardClick);
            englishColumn.appendChild(card);
        });

        gameArea.appendChild(indoColumn);
        gameArea.appendChild(englishColumn);
    }

    // Fungsi untuk menangani klik kartu (sama seperti sebelumnya)
    function handleCardClick(event) {
        if (!isGameRunning || selectedCards.length >= 2) return;

        const clickedCard = event.target;
        
        if (clickedCard.classList.contains('selected') || clickedCard.classList.contains('matched')) {
            return;
        }

        playSound(clickSound);
        clickedCard.classList.add('selected');
        selectedCards.push(clickedCard);

        if (selectedCards.length === 2) {
            setTimeout(checkMatch, 700);
        }
    }

    // Fungsi untuk mengecek kecocokan (sama seperti sebelumnya)
    function checkMatch() {
        const [card1, card2] = selectedCards;

        const isDifferentColumn = (card1.classList.contains('indo') && card2.classList.contains('english')) ||
                                 (card1.classList.contains('english') && card2.classList.contains('indo'));
        
        if (card1.dataset.id === card2.dataset.id && isDifferentColumn) {
            playSound(matchSound);
            card1.classList.add('matched');
            card2.classList.add('matched');
            score += 10;
            matchesFound++;
            scoreElement.textContent = `Skor: ${score}`;
            
            if (matchesFound === wordPairs.length) {
                endGame(true);
            }
        } else {
            playSound(noMatchSound);
            card1.classList.remove('selected');
            card2.classList.remove('selected');
        }
        
        selectedCards = [];
    }

    // Fungsi untuk mengakhiri game
    function endGame(isWin = false) {
        clearInterval(timer);
        isGameRunning = false;
        
        let message = '';
        if (isWin) {
            playSound(winSound);
            message = `Selamat ${playerName}! Anda berhasil menyelesaikan game dengan skor ${score}!`;
        } else {
            playSound(loseSound);
            message = `Waktu habis, ${playerName}! Permainan selesai. Skor Anda: ${score}`;
        }
        
        alert(message);
        restartButton.style.display = 'block';
    }

    // Event listener untuk tombol 'Mulai Permainan'
    startGameButton.addEventListener('click', startGame);

    // Event listener untuk tombol 'Main Lagi?'
    restartButton.addEventListener('click', () => {
        // Kembali ke layar awal untuk input nama
        gameScreen.classList.remove('active');
        startScreen.classList.add('active');
        playerNameInput.value = ''; // Kosongkan input nama
    });
});