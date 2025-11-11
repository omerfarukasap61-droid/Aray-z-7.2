// Sayfa yüklendiğinde çalışacak kodlar
document.addEventListener('DOMContentLoaded', () => {

    // 1. FİLTRE FORMU İŞLEVİ (Önceki kod, değişmedi)
    const filterForm = document.getElementById('filter-form');
    const welcomeMessage = document.querySelector('.welcome-message');

    if (filterForm) {
        filterForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Sayfanın yeniden yüklenmesini engelle
            
            if (welcomeMessage) {
                welcomeMessage.style.display = 'none';
            }
            alert('Filtreleme yapılıyor...');
            
            // Gerçek bir uygulamada burada sunucuya istek atılır
        });
    }


    // --- YENİ: MODAL İŞLEVSELLİĞİ ---

    // Modal Elemanlarını Seçme
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');

    // Linkleri Seçme
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');

    // Kapatma Düğmelerini Seçme (Tümünü seç)
    const closeButtons = document.querySelectorAll('.close-btn');

    // Linklere Tıklayınca Modalları Açma
    loginLink.addEventListener('click', (e) => {
        e.preventDefault(); // Linkin varsayılanını engelle
        loginModal.style.display = 'block';
    });

    registerLink.addEventListener('click', (e) => {
        e.preventDefault(); // Linkin varsayılanını engelle
        registerModal.style.display = 'block';
    });

    // Kapatma (X) Düğmelerine Tıklayınca Modalları Kapatma
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hangi modalın içinde olduğuna bakıp onu kapat
            btn.closest('.modal').style.display = 'none'; 
        });
    });

    // Dışarıya (Arka Plan Karartmasına) Tıklayınca Kapatma
    window.addEventListener('click', (event) => {
        if (event.target == loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target == registerModal) {
            registerModal.style.display = 'none';
        }
    });

    // Modal içindeki formların gönderilmesini engelle (sadece simülasyon)
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Giriş yapılıyor...');
        loginModal.style.display = 'none'; // Kapat
    });

    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Kayıt olunuyor...');
        registerModal.style.display = 'none'; // Kapat
    });

});
