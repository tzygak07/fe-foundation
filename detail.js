function displayProductDetail() {
    const detailContainer = document.getElementById('detailContainer');
    
    if (!detailContainer) return; // Jika tidak ada container, skip
    
    // Ambil product ID dari localStorage
    const productId = localStorage.getItem('selectedProductId');
    
    if (!productId) {
        detailContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h2>Produk tidak ditemukan</h2>
                <p>Silakan pilih produk dari halaman utama.</p>
                <a href="index.html" style="color: #3498db;">Kembali ke halaman utama</a>
            </div>
        `;
        return;
    }
    
    // Cari produk berdasarkan ID
    const product = getProductById(productId);
    
    if (!product) {
        detailContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h2>Produk tidak ditemukan</h2>
                <p>Produk yang Anda cari tidak ada dalam database.</p>
                <a href="index.html" style="color: #3498db;">Kembali ke halaman utama</a>
            </div>
        `;
        return;
    }
    
    detailContainer.innerHTML = `
        <div class="detail-image">${product.emoji}</div>
        <h1 class="detail-title">${product.name}</h1>
        <p class="detail-price">${product.price}</p>
        <p class="detail-description">${product.details}</p>
        
        <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid #ddd;">
            <h3 style="margin-bottom: 1rem;">Informasi Produk</h3>
            <ul style="list-style: none; line-height: 2;">
                <li><strong>ID Produk:</strong> #${product.id}</li>
                <li><strong>Nama:</strong> ${product.name}</li>
                <li><strong>Harga:</strong> ${product.price}</li>
                <li><strong>Deskripsi Singkat:</strong> ${product.description}</li>
            </ul>
        </div>
        
        <div style="margin-top: 2rem;">
            <button class="product-button" style="width: auto; padding: 1rem 2rem; font-size: 1.1rem;">
                Beli Sekarang
            </button>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {
    displayProductDetail();
});
