// 1. Ambil elemen tombol berdasarkan ID yang baru dibuat
const cartBtn = document.getElementById('cart-btn');

// 2. Berikan fungsi ketika tombol diklik
cartBtn.addEventListener('click', () => {
    alert('Tombol keranjang berhasil aktif!');
    
    // Nanti di sini kamu bisa masukkan fungsi untuk membuka sidebar keranjang,
    // atau mengarahkan ke halaman checkout, misalnya:
    // window.location.href = 'checkout.html';
});

// 1. Ambil semua elemen yang dibutuhkan
const cartBtn = document.getElementById('cart-btn');      // Tombol Keranjang di Navbar
const sidebarCart = document.getElementById('sidebar-cart'); // Elemen Sidebar
const closeBtn = document.getElementById('close-btn');    // Tombol Close (X) di Sidebar

// 2. Fungsi untuk MEMBUKA sidebar ketika tombol keranjang diklik
cartBtn.addEventListener('click', () => {
    sidebarCart.classList.add('active');
});

// 3. Fungsi untuk MENUTUP sidebar ketika tombol (X) diklik
closeBtn.addEventListener('click', () => {
    sidebarCart.classList.remove('active');
});