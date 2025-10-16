// DOM Elements
const openingPage = document.getElementById('opening-page');
const quranPage = document.getElementById('quran-page');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const quranContainer = document.getElementById('quran-container');

// Event Listeners
startBtn.addEventListener('click', showQuranPage);
backBtn.addEventListener('click', showOpeningPage);

// Fungsi navigasi halaman dengan animasi
function showQuranPage() {
    openingPage.style.opacity = '0';
    openingPage.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        openingPage.classList.remove('active');
        quranPage.classList.add('active');
        void quranPage.offsetWidth;
        loadTenVerses();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}

function showOpeningPage() {
    quranPage.style.opacity = '0';
    quranPage.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        quranPage.classList.remove('active');
        openingPage.classList.add('active');
        openingPage.style.opacity = '1';
        openingPage.style.transform = 'translateY(0)';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}

// Data ayat dengan Basmalah terpisah
const tenVersesAlKahfi = [
    {
        number: 1,
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَلْ لَهُ عِوَجًا ۜ",
        translation: "Segala puji bagi Allah yang telah menurunkan Kitab (Al-Quran) kepada hamba-Nya dan Dia tidak menjadikannya bengkok;"
    },
    {
        number: 2,
        arabic: "قَيِّمًا لِيُنْذِرَ بَأْسًا شَدِيدًا مِنْ لَدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا",
        translation: "sebagai bimbingan yang lurus, untuk memperingatkan akan siksa yang sangat pedih dari sisi-Nya dan memberikan kabar gembira kepada orang-orang mukmin yang mengerjakan kebajikan bahwa mereka akan mendapat balasan yang baik,"
    },
    {
        number: 3,
        arabic: "مَاكِثِينَ فِيهِ أَبَدًا",
        translation: "mereka kekal di dalamnya untuk selama-lamanya."
    },
    {
        number: 4,
        arabic: "وَيُنْذِرَ الَّذِينَ قَالُوا اتَّخَذَ اللَّهُ وَلَدًا",
        translation: "Dan untuk memperingatkan kepada orang-orang yang berkata, 'Allah mengambil seorang anak.'"
    },
    {
        number: 5,
        arabic: "مَا لَهُمْ بِهِ مِنْ عِلْمٍ وَلَا لِآبَائِهِمْ ۚ كَبُرَتْ كَلِمَةً تَخْرُجُ مِنْ أَفْوَاهِهِمْ ۚ إِنْ يَقُولُونَ إِلَّا كَذِبًا",
        translation: "Mereka sama sekali tidak mempunyai pengetahuan tentang hal itu, begitu pula nenek moyang mereka. Alangkah jeleknya kata-kata yang keluar dari mulut mereka; mereka tidak mengatakan (sesuatu) kecuali dusta."
    },
    {
        number: 6,
        arabic: "فَلَعَلَّكَ بَاخِعٌ نَفْسَكَ عَلَىٰ آثَارِهِمْ إِنْ لَمْ يُؤْمِنُوا بِهَٰذَا الْحَدِيثِ أَسَفًا",
        translation: "Maka (apakah) barangkali kamu akan membunuh dirimu karena bersedih hati setelah mereka berpaling, sekiranya mereka tidak beriman kepada keterangan ini (Al-Quran)."
    },
    {
        number: 7,
        arabic: "إِنَّا جَعَلْنَا مَا عَلَى الْأَرْضِ زِينَةً لَهَا لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًا",
        translation: "Sesungguhnya Kami telah menjadikan apa yang ada di bumi sebagai perhiasan baginya, untuk Kami menguji mereka, siapakah di antaranya yang terbaik perbuatannya."
    },
    {
        number: 8,
        arabic: "وَإِنَّا لَجَاعِلُونَ مَا عَلَيْهَا صَعِيدًا جُرُزًا",
        translation: "Dan Kami benar-benar akan menjadikan (pula) apa yang di atasnya menjadi tanah yang tandus lagi kering."
    },
    {
        number: 9,
        arabic: "أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ كَانُوا مِنْ آيَاتِنَا عَجَبًا",
        translation: "Apakah engkau mengira bahwa orang yang mendiami gua dan (yang mempunyai) raqim itu, termasuk tanda-tanda (kebesaran) Kami yang menakjubkan?"
    },
    {
        number: 10,
        arabic: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
        translation: "(Ingatlah) ketika pemuda-pemuda itu berlindung ke dalam gua lalu mereka berdoa, 'Ya Tuhan kami. Berikanlah rahmat kepada kami dari sisi-Mu dan sempurnakanlah petunjuk yang lurus bagi kami dalam urusan kami.'"
    }
];

// Intersection Observer untuk animasi scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 150);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Fungsi membuat Basmalah
function createBasmalah() {
    const basmalahDiv = document.createElement('div');
    basmalahDiv.className = 'basmalah';
    
    basmalahDiv.innerHTML = `
        <div class="basmalah-arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <div class="basmalah-translation">Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang</div>
    `;
    
    return basmalahDiv;
}

// Fungsi load 10 ayat pertama dengan Basmalah terpisah
function loadTenVerses() {
    quranContainer.innerHTML = '';

    // Tambahkan Basmalah pertama
    const basmalahElement = createBasmalah();
    quranContainer.appendChild(basmalahElement);
    observer.observe(basmalahElement);

    // Delay untuk Basmalah
    setTimeout(() => {
        basmalahElement.classList.add('visible');
    }, 300);

    // Tambahkan ayat-ayat dengan delay bertahap
    tenVersesAlKahfi.forEach((verse, index) => {
        setTimeout(() => {
            const verseElement = createVerseElement(verse);
            quranContainer.appendChild(verseElement);
            observer.observe(verseElement);
            
            setTimeout(() => {
                verseElement.classList.add('visible');
            }, 100);
        }, (index + 1) * 300); // Delay bertahap setelah Basmalah
    });
}

// Fungsi membuat element ayat
function createVerseElement(verse) {
    const verseDiv = document.createElement('div');
    verseDiv.className = 'verse';
    
    verseDiv.innerHTML = `
        <div class="verse-number">${verse.number}</div>
        <div class="arabic">${verse.arabic}</div>
        <div class="translation">${verse.translation}</div>
    `;
    
    return verseDiv;
}

// Initialize dengan animasi
document.addEventListener('DOMContentLoaded', function() {
    console.log('10 Ayat Pertama Al-Kahfi siap! Dengan Basmalah terpisah! 📖');
    
    setTimeout(() => {
        document.querySelectorAll('.virtue-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = 'slideInFromLeft 0.8s ease forwards';
            }, index * 300);
        });
    }, 500);
});