/* =====================================================================
   1. CẤU HÌNH THÔNG TIN NHÀ THUỐC (BẠN CÓ THỂ TỰ SỬA TẠI ĐÂY)
   ===================================================================== */
const PHARMACY_CONFIG = {
    name: "Nhà Thuốc Tâm An",
    phoneDisplay: "0909.123.456",
    zaloPhone: "0909123456", // Nhập số điện thoại đăng ký Zalo viết liền không dấu cách
    address: "123 Đường Nguyễn Trãi, Phường Bến Thành, Quận 1, TP.HCM"
};

// Cập nhật thông tin nhà thuốc lên giao diện
document.getElementById('header-pharmacy-name').textContent = PHARMACY_CONFIG.name;
document.getElementById('footer-pharmacy-name').textContent = PHARMACY_CONFIG.name;
document.getElementById('banner-phone').textContent = PHARMACY_CONFIG.phoneDisplay;
document.getElementById('footer-phone').textContent = PHARMACY_CONFIG.phoneDisplay;
document.getElementById('footer-address').textContent = PHARMACY_CONFIG.address;
document.querySelectorAll('.pharmacy-name-inline').forEach(el => el.textContent = PHARMACY_CONFIG.name);

/* =====================================================================
   2. DỮ LIỆU SẢN PHẨM MẪU (KÈM HÌNH ẢNH VECTOR SVG MINH HỌA SẮC NÉT)
   ===================================================================== */
function createPlaceholderSVG(bgColor, iconText, label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">
        <rect width="400" height="250" fill="${bgColor}"/>
        <circle cx="200" cy="105" r="45" fill="rgba(255,255,255,0.85)"/>
        <text x="200" y="120" font-size="40" text-anchor="middle" fill="#0284c7" font-family="Arial">${iconText}</text>
        <text x="200" y="185" font-size="18" font-weight="bold" text-anchor="middle" fill="#1e293b" font-family="Arial">${label}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const DEFAULT_PRODUCTS = [
    {
        id: 1,
        name: "Panadol Extra (Đỏ)",
        price: 25000,
        pack: "Vỉ 12 viên nén",
        category: "Thuốc không kê đơn",
        desc: "Giảm đau nhanh các triệu chứng đau đầu, đau nửa đầu, đau răng, đau nhức cơ bắp và hạ sốt.",
        image: createPlaceholderSVG("#e0f2fe", "💊", "PANADOL EXTRA")
    },
    {
        id: 2,
        name: "Sủi Berocca Performance",
        price: 85000,
        pack: "Tuýp 10 viên sủi",
        category: "Vitamin & Khoáng chất",
        desc: "Bổ sung Vitamin nhóm B, Vitamin C, Canxi và Magie giúp tỉnh táo, giảm mệt mỏi, tăng đề kháng.",
        image: createPlaceholderSVG("#fef3c7", "🍊", "BEROCCA C + B")
    },
    {
        id: 3,
        name: "Siro Ho Prospan Đức",
        price: 78000,
        pack: "Chai 100ml",
        category: "Thuốc không kê đơn",
        desc: "Chiết xuất lá thường xuân giúp tiêu nhầy, giảm co thắt phế quản, trị ho cho cả người lớn và trẻ nhỏ.",
        image: createPlaceholderSVG("#dcfce7", "🌿", "SIRO HO PROSPAN")
    },
    {
        id: 4,
        name: "Men Vi Sinh Enterogermina",
        price: 165000,
        pack: "Hộp 20 ống x 5ml",
        category: "Thực phẩm chức năng",
        desc: "Bổ sung lợi khuẩn đường ruột, hỗ trợ điều trị rối loạn tiêu hóa, tiêu chảy do dùng kháng sinh.",
        image: createPlaceholderSVG("#e0e7ff", "🧬", "ENTEROGERMINA")
    },
    {
        id: 5,
        name: "Nước Muối Sinh Lý Natri Clorid 0.9%",
        price: 12000,
        pack: "Chai 500ml",
        category: "Thiết bị y tế",
        desc: "Dùng súc miệng họng, rửa vết thương ngoài da, làm sạch dịch mũi hàng ngày an toàn.",
        image: createPlaceholderSVG("#f1f5f9", "💧", "NATRI CLORID 0.9%")
    },
    {
        id: 6,
        name: "Dầu Cá Omega-3 Fish Oil 1000mg",
        price: 240000,
        pack: "Lọ 100 viên nang mềm",
        category: "Thực phẩm chức năng",
        desc: "Hỗ trợ sức khỏe tim mạch, sáng mắt, tăng cường trí nhớ và giảm cholesterol trong máu.",
        image: createPlaceholderSVG("#ffedd5", "🐟", "OMEGA-3 FISH OIL")
    },
    {
        id: 7,
        name: "Nhiệt Kế Điện Tử Đầu Mềm Omron",
        price: 115000,
        pack: "Hộp 1 chiếc",
        category: "Thiết bị y tế",
        desc: "Đo nhiệt độ cơ thể chính xác sau 60 giây, đầu đo mềm an toàn cho trẻ sơ sinh, có còi báo.",
        image: createPlaceholderSVG("#fae8ff", "🌡️", "NHIỆT KẾ OMRON")
    },
    {
        id: 8,
        name: "Kẽm Hữu Cơ Zinc Gluconate",
        price: 95000,
        pack: "Hộp 30 viên",
        category: "Vitamin & Khoáng chất",
        desc: "Tăng cường hệ miễn dịch, kích thích ăn ngon miệng, hỗ trợ làm lành vết thương và đẹp da.",
        image: createPlaceholderSVG("#ccfbf1", "🛡️", "ZINC GLUCONATE")
    }
];

/* =====================================================================
   3. KHỞI TẠO TRẠNG THÁI & LOCALSTORAGE
   ===================================================================== */
let products = JSON.parse(localStorage.getItem('pharmacy_products')) || DEFAULT_PRODUCTS;
let cart = JSON.parse(localStorage.getItem('pharmacy_cart')) || [];
let currentCategory = "Tất cả";
let currentSearch = "";
let uploadedImageBase64 = "";

function saveProducts() {
    localStorage.setItem('pharmacy_products', JSON.stringify(products));
}

function saveCart() {
    localStorage.setItem('pharmacy_cart', JSON.stringify(cart));
    updateCartBadge();
}

/* =====================================================================
   4. TIỆN ÍCH ĐỊNH DẠNG TIỀN TỆ & TÌM KIẾM KHÔNG DẤU
   ===================================================================== */
function formatVND(amount) {
    return amount.toLocaleString('vi-VN') + ' đ';
}

function removeVietnameseTones(str) {
    return str.normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/đ/g, 'd').replace(/Đ/g, 'D')
              .toLowerCase();
}

/* =====================================================================
   5. HIỂN THỊ DANH SÁCH SẢN PHẨM & LỌC
   ===================================================================== */
function renderProducts() {
    const grid = document.getElementById('productGrid');
    const normalizedSearch = removeVietnameseTones(currentSearch.trim());

    const filtered = products.filter(p => {
        const matchCat = currentCategory === "Tất cả" || p.category === currentCategory;
        const matchSearch = !normalizedSearch || 
            removeVietnameseTones(p.name).includes(normalizedSearch) ||
            removeVietnameseTones(p.desc).includes(normalizedSearch) ||
            removeVietnameseTones(p.category).includes(normalizedSearch);
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
            Không tìm thấy thuốc phù hợp với từ khóa của bạn. Vui lòng thử lại!
        </div>`;
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <button class="delete-product-btn" title="Xóa sản phẩm này" onclick="deleteProduct(${product.id})">✕</button>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-cat">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-pack">Quy cách: ${product.pack}</div>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">${formatVND(product.price)}</span>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        + Thêm vào giỏ
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderProducts();
});

document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.cat;
        renderProducts();
    });
});

function resetFilters() {
    currentCategory = "Tất cả";
    currentSearch = "";
    document.getElementById('searchInput').value = "";
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.cat-btn[data-cat="Tất cả"]').classList.add('active');
    renderProducts();
}

/* =====================================================================
   6. QUẢN LÝ ĐĂNG BÁN THUỐC MỚI & XÓA SẢN PHẨM
   ===================================================================== */
function openAddModal() {
    document.getElementById('addProductForm').reset();
    document.getElementById('imagePreview').style.display = 'none';
    uploadedImageBase64 = "";
    document.getElementById('addProductModal').classList.add('active');
}

function previewUploadedImage(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedImageBase64 = e.target.result;
        const preview = document.getElementById('imagePreview');
        preview.src = uploadedImageBase64;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

document.getElementById('addProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('pName').value.trim();
    const price = parseInt(document.getElementById('pPrice').value);
    const pack = document.getElementById('pPack').value.trim();
    const category = document.getElementById('pCategory').value;
    const desc = document.getElementById('pDesc').value.trim();

    const finalImage = uploadedImageBase64 || createPlaceholderSVG("#e0f2fe", "💊", name.toUpperCase());

    const newProduct = {
        id: Date.now(),
        name,
        price,
        pack,
        category,
        desc,
        image: finalImage
    };

    products.unshift(newProduct);
    saveProducts();
    renderProducts();
    closeModal('addProductModal');
    alert(`Đã đăng bán "${name}" thành công!`);
});

function deleteProduct(id) {
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi danh sách bán không?")) {
        products = products.filter(p => p.id !== id);
        cart = cart.filter(item => item.id !== id);
        saveProducts();
        saveCart();
        renderProducts();
    }
}

/* =====================================================================
   7. GIỎ HÀNG & ĐẶT HÀNG
   ===================================================================== */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }
    saveCart();
    
    const badge = document.getElementById('cartCount');
    badge.style.transform = 'scale(1.3)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function updateCartBadge() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = totalQty;
}

function openCartModal() {
    backToCart();
    renderCartItems();
    document.getElementById('cartModal').classList.add('active');
}

function renderCartItems() {
    const listEl = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartTotalAmount');
    const checkoutBtn = document.getElementById('proceedCheckoutBtn');

    if (cart.length === 0) {
        listEl.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 24px 0;">Giỏ hàng của bạn đang trống.</p>`;
        totalEl.textContent = "0 đ";
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = "0.5";
        return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = "1";

    let totalAmount = 0;
    listEl.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.qty;
        totalAmount += itemTotal;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${formatVND(item.price)} x ${item.qty} = ${formatVND(itemTotal)}</div>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span><strong>${item.qty}</strong></span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="qty-btn" style="color: var(--danger-color); margin-left: 4px;" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `;
    }).join('');

    totalEl.textContent = formatVND(totalAmount);
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    renderCartItems();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCartItems();
}

function showCheckoutForm() {
    document.getElementById('cartModalTitle').textContent = "📦 Thông Tin Giao Hàng";
    document.getElementById('cartStep1').style.display = 'none';
    document.getElementById('cartStep2').style.display = 'block';
    document.getElementById('cartStep3').style.display = 'none';
}

function backToCart() {
    document.getElementById('cartModalTitle').textContent = "🛒 Giỏ Hàng Của Bạn";
    document.getElementById('cartStep1').style.display = 'block';
    document.getElementById('cartStep2').style.display = 'none';
    document.getElementById('cartStep3').style.display = 'none';
}

document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const note = document.getElementById('custNote').value.trim() || "Không có";

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsListText = cart.map(i => `- ${i.name} (SL: ${i.qty}) - ${formatVND(i.price * i.qty)}`).join('\n');

    document.getElementById('orderSummaryBox').innerHTML = `
        <p><strong>Khách hàng:</strong> ${name} - ${phone}</p>
        <p><strong>Địa chỉ:</strong> ${address}</p>
        <p><strong>Ghi chú:</strong> ${note}</p>
        <hr style="margin: 8px 0; border: 0; border-top: 1px dashed #cbd5e1;">
        <p><strong>Chi tiết đơn thuốc:</strong></p>
        <pre style="font-family: inherit; white-space: pre-wrap; margin: 4px 0;">${itemsListText}</pre>
        <p style="margin-top: 8px; color: var(--primary-dark); font-size: 1rem;"><strong>Tổng thanh toán: ${formatVND(totalAmount)}</strong></p>
    `;

    const zaloMessage = `ĐƠN ĐẶT THUỐC MỚI - ${PHARMACY_CONFIG.name.toUpperCase()}\n` +
                        `👤 Khách hàng: ${name}\n` +
                        `📞 SĐT: ${phone}\n` +
                        `📍 Địa chỉ: ${address}\n` +
                        `📝 Ghi chú: ${note}\n` +
                        `------------------\n` +
                        `${itemsListText}\n` +
                        `------------------\n` +
                        `💰 TỔNG CỘNG: ${formatVND(totalAmount)}`;

    document.getElementById('sendZaloBtn').onclick = function() {
        navigator.clipboard?.writeText(zaloMessage);
        const zaloUrl = `https://zalo.me/${PHARMACY_CONFIG.zaloPhone}?text=${encodeURIComponent(zaloMessage)}`;
        window.open(zaloUrl, '_blank');
    };

    document.getElementById('cartModalTitle').textContent = "✅ Hoàn Tất Đơn Hàng";
    document.getElementById('cartStep2').style.display = 'none';
    document.getElementById('cartStep3').style.display = 'block';

    cart = [];
    saveCart();
    document.getElementById('checkoutForm').reset();
});

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Khởi chạy ban đầu
renderProducts();
updateCartBadge();
