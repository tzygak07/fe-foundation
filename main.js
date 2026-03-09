const dummyProducts = [
    {
        id: 1,
        name: "Laptop Pro",
        description: "Laptop berkinerja tinggi untuk profesional",
        price: "Rp 15.000.000",
        emoji: "💻",
        details: "Laptop dengan prosesor terbaru, RAM 16GB, SSD 512GB. Sempurna untuk coding, design, dan video editing."
    },
    {
        id: 2,
        name: "Smartphone X",
        description: "Smartphone flagship dengan teknologi terkini",
        price: "Rp 8.000.000",
        emoji: "📱",
        details: "Smartphone dengan layar AMOLED 6.7 inch, kamera 108MP, baterai 5000mAh. Performa super cepat dengan 5G."
    },
    {
        id: 3,
        name: "Headphone Wireless",
        description: "Headphone premium dengan noise cancellation",
        price: "Rp 2.500.000",
        emoji: "🎧",
        details: "Headphone wireless dengan active noise cancellation, audio Hi-Fi, baterai 30 jam. Nyaman dipakai lama."
    },
    {
        id: 4,
        name: "Tablet Pro",
        description: "Tablet layar besar untuk hiburan dan produktivitas",
        price: "Rp 6.000.000",
        emoji: "📱",
        details: "Tablet dengan layar 12.9 inch, stylus support, prosesor powerful. Cocok untuk desain dan penulisan."
    },
    {
        id: 5,
        name: "Smartwatch",
        description: "Jam tangan pintar dengan fitur kesehatan lengkap",
        price: "Rp 3.500.000",
        emoji: "⌚",
        details: "Smartwatch dengan monitor detak jantung, GPS, water resistant. Tracking aktivitas dan tidur yang akurat."
    },
    {
        id: 6,
        name: "Power Bank",
        description: "Power bank kapasitas besar 20000mAh",
        price: "Rp 800.000",
        emoji: "🔋",
        details: "Power bank fast charging, 20000mAh, bisa charge 3 device sekaligus. Compact dan portable."
    }
];

function displayProducts() {
    const productsContainer = document.getElementById('productsContainer');

    if (!productsContainer) return;

    productsContainer.innerHTML = dummyProducts.map(product => `
        <div class="product-card" onclick="goToDetail(${product.id})">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">${product.price}</p>
                <button class="product-button" onclick="goToDetail(${product.id}, event)">Lihat Detail</button>
            </div>
        </div>
    `).join('');
}

function goToDetail(productId, event) {
    if (event) {
        event.stopPropagation();
    }
    localStorage.setItem('selectedProductId', productId);
    window.location.href = 'detail.html';
}

document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
});

function getProductById(id) {
    return dummyProducts.find(product => product.id === parseInt(id));
}
