/**
 * K COFFEE & TEA - CORE JAVASCRIPT ENGINE
 * Handles: CRUD Management, Cart & Order Logic, Live Search & Filtering,
 * Input Validation, LocalStorage Persistence, QR Payment, Receipt Generation, Audio Effects.
 */

// ==========================================================================
// 1. DATA INITIALIZATION & CONSTANTS
// ==========================================================================

const STORAGE_KEYS = {
    ITEMS: 'K_COFFEE_ITEMS_V5',
    CART: 'K_COFFEE_CART_V5',
    ORDERS: 'K_COFFEE_ORDERS_V5',
    THEME: 'K_COFFEE_THEME_V3'
};

// Menu Items seeded with real images copied from Drive D:
const DEFAULT_MENU_ITEMS = [
    {
        id: 1,
        name: "Cà Phê Đen Đá K Coffee",
        category: "ca-phe",
        categoryName: "Cà phê",
        price: 25000,
        image: "images/caphedenda.jpg",
        description: "100% hạt cà phê Robusta rang mộc pha phin truyền thống, đắng đậm đà đúng chất cà phê Việt.",
        tag: "hot",
        isAvailable: true,
        rating: 5.0,
        soldCount: 420
    },
    {
        id: 2,
        name: "Cà Phê Nâu Đá (Sữa Đá)",
        category: "ca-phe",
        categoryName: "Cà phê",
        price: 28000,
        image: "images/caphenauda.jpg",
        description: "Cốt cà phê phin đậm đặc kết hợp cùng sữa đặc béo ngọt thơm ngon, khởi đầu ngày mới tỉnh táo.",
        tag: "bestseller",
        isAvailable: true,
        rating: 4.9,
        soldCount: 560
    },
    {
        id: 3,
        name: "Milo Dầm Trân Châu Đường Đen",
        category: "da-xay",
        categoryName: "Đá Xay & Milo",
        price: 35000,
        image: "images/milodamchantrauduongden.jpg",
        description: "Bột Milo nguyên chất dầm cùng sữa đặc, đá bào mát lạnh, topping trân châu đường đen dẻo dai bùi béo.",
        tag: "hot",
        isAvailable: true,
        rating: 4.9,
        soldCount: 385
    },
    {
        id: 4,
        name: "Trà Sữa Trân Châu Đường Đen",
        category: "tra",
        categoryName: "Trà & Trà Sữa",
        price: 35000,
        image: "images/trasuachanchauduongden.jpg",
        description: "Trà sữa truyền thống béo ngậy quyện cùng sốt đường nâu thơm lừng và trân châu đường đen dẻo ngọt.",
        tag: "bestseller",
        isAvailable: true,
        rating: 5.0,
        soldCount: 620
    },
    {
        id: 5,
        name: "Trà Sữa Trân Châu Hoàng Kim",
        category: "tra",
        categoryName: "Trà & Trà Sữa",
        price: 32000,
        image: "images/trasuachantrauhoangkim.jpg",
        description: "Trà sữa vị đậm đà thanh tao, kết hợp cùng trân châu hoàng kim màu vàng óng ánh dai giòn sần sật.",
        tag: "hot",
        isAvailable: true,
        rating: 4.8,
        soldCount: 340
    },
    {
        id: 6,
        name: "Trà Sữa Trân Châu Bạc Hà",
        category: "tra",
        categoryName: "Trà & Trà Sữa",
        price: 32000,
        image: "images/trasuachantraubacha.jpg",
        description: "Sự tươi mát sảng khoái của siro bạc hà xanh ngọc hòa quyện trong từng ngụm trà sữa thơm béo.",
        tag: "new",
        isAvailable: true,
        rating: 4.7,
        soldCount: 215
    },
    {
        id: 7,
        name: "Trà Xoài Trân Châu Hoàng Kim",
        category: "tra",
        categoryName: "Trà & Trà Sữa",
        price: 38000,
        image: "images/traxoaichantrauhoangkim.jpg",
        description: "Nước cốt trà hoa lài thanh nhẹ kết hợp mứt xoài nhiệt đới chua ngọt và trân châu hoàng kim thơm ngon.",
        tag: "new",
        isAvailable: true,
        rating: 4.9,
        soldCount: 280
    },
    {
        id: 8,
        name: "Cà Phê Muối K Coffee",
        category: "ca-phe",
        categoryName: "Cà phê",
        price: 32000,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        description: "Lớp kem muối béo mặn sánh mịn hòa quyện hoàn hảo cùng cà phê phin nguyên chất K Coffee.",
        tag: "hot",
        isAvailable: true,
        rating: 4.9,
        soldCount: 310
    },
    {
        id: 9,
        name: "Bạc Xỉu Sữa Dừa Ba Tầng",
        category: "ca-phe",
        categoryName: "Cà phê",
        price: 35000,
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80",
        description: "Cốt dừa Bến Tre béo bùi, sữa đặc ngọt dịu và lớp cà phê Robusta rang mộc thơm nồng nàn.",
        tag: "",
        isAvailable: true,
        rating: 4.8,
        soldCount: 290
    },
    {
        id: 10,
        name: "Chocolate Frappuccino Đá Xay",
        category: "da-xay",
        categoryName: "Đá Xay & Milo",
        price: 45000,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        description: "Sốt sô-cô-la xay cùng đá tuyết mát lạnh, phủ bông kem tươi và chip socola vụn giòn rụm.",
        tag: "",
        isAvailable: true,
        rating: 4.8,
        soldCount: 190
    },
    {
        id: 11,
        name: "Bánh Tiramisu Cacao Cổ Điển",
        category: "banh",
        categoryName: "Bánh Ngọt",
        price: 35000,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
        description: "Từng lớp bánh Savoiardi thấm đượm hương cà phê K Coffee và kem Mascarpone bồng bềnh phủ bột cacao.",
        tag: "bestseller",
        isAvailable: true,
        rating: 5.0,
        soldCount: 360
    },
    {
        id: 12,
        name: "Bánh Croissant Bơ Pháp Nướng Giòn",
        category: "banh",
        categoryName: "Bánh Ngọt",
        price: 30000,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
        description: "Bánh sừng bò ngàn lớp thơm lừng bơ Pháp cao cấp, vỏ ngoài vàng ươm giòn rụm thơm ngon.",
        tag: "",
        isAvailable: true,
        rating: 4.7,
        soldCount: 140
    }
];

// Active State
let currentFilterCategory = 'all';
let currentSortBy = 'default';
let currentPriceFilter = 'all';
let currentSearchQuery = '';
let activeCustomizingItem = null;
let appliedVoucher = null;

// ==========================================================================
// 2. STORAGE CONTROLLERS
// ==========================================================================

function getItemsFromStorage() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.ITEMS);
        if (data) {
            const parsed = JSON.parse(data);
            const isCorrupted = parsed.some(it => /[ÃÄá»]/.test(it.name || '') || /[ÃÄá»]/.test(it.description || ''));
            if (!isCorrupted && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (e) {
        console.error("Lỗi đọc Storage món nước:", e);
    }
    // Seed default if empty or corrupted
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(DEFAULT_MENU_ITEMS));
    return DEFAULT_MENU_ITEMS;
}

function saveItemsToStorage(items) {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
}

function getCartFromStorage() {
    try {
        const cart = localStorage.getItem(STORAGE_KEYS.CART);
        return cart ? JSON.parse(cart) : [];
    } catch (e) {
        return [];
    }
}

function saveCartToStorage(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartBadges();
}

function getOrdersFromStorage() {
    try {
        const orders = localStorage.getItem(STORAGE_KEYS.ORDERS);
        return orders ? JSON.parse(orders) : [];
    } catch (e) {
        return [];
    }
}

function saveOrdersToStorage(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

// ==========================================================================
// 3. UI RENDERING & MENU DISPLAY
// ==========================================================================

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

function removeVietnameseTones(str) {
    if (!str) return '';
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .toLowerCase()
        .trim();
}

function renderMenu() {
    const container = document.getElementById('menuGridContainer');
    const resultCountEl = document.getElementById('filterResultCount');
    if (!container) return;

    let items = getItemsFromStorage();

    // 1. Search Query
    if (currentSearchQuery) {
        const queryNorm = removeVietnameseTones(currentSearchQuery);
        items = items.filter(item => {
            const nameNorm = removeVietnameseTones(item.name);
            const descNorm = removeVietnameseTones(item.description);
            const catNorm = removeVietnameseTones(item.categoryName);
            return nameNorm.includes(queryNorm) || descNorm.includes(queryNorm) || catNorm.includes(queryNorm);
        });
    }

    // 2. Category Filter
    if (currentFilterCategory !== 'all') {
        items = items.filter(item => item.category === currentFilterCategory);
    }

    // 3. Price Filter
    if (currentPriceFilter === 'under35') {
        items = items.filter(item => item.price < 35000);
    } else if (currentPriceFilter === '35to50') {
        items = items.filter(item => item.price >= 35000 && item.price <= 50000);
    } else if (currentPriceFilter === 'over50') {
        items = items.filter(item => item.price > 50000);
    }

    // 4. Sort
    if (currentSortBy === 'price-asc') {
        items.sort((a, b) => a.price - b.price);
    } else if (currentSortBy === 'price-desc') {
        items.sort((a, b) => b.price - a.price);
    } else if (currentSortBy === 'name-asc') {
        items.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSortBy === 'bestseller') {
        items.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    }

    // Update result count text
    if (resultCountEl) {
        resultCountEl.textContent = `Hiển thị ${items.length} món K Coffee`;
    }

    // Empty state
    if (items.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state py-5 text-center">
                    <div class="empty-state-icon">
                        <i class="fa-solid fa-mug-hot"></i>
                    </div>
                    <h4 class="fw-bold mb-2">Không tìm thấy món phù hợp</h4>
                    <p class="text-muted mb-4">Hãy thử tìm với từ khóa khác hoặc xóa bộ lọc để xem toàn bộ thực đơn K Coffee nhé!</p>
                    <button class="btn btn-gold" onclick="resetAllFilters()">
                        <i class="fa-solid fa-rotate-left me-1"></i> Xem lại tất cả món K Coffee
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // Render Cards: Clicking anywhere or "Đặt Ngay" opens Customize Modal
    container.innerHTML = items.map(item => {
        let tagBadge = '';
        if (item.tag === 'hot') {
            tagBadge = `<span class="badge-tag badge-tag-hot"><i class="fa-solid fa-fire me-1"></i>Bán Chạy</span>`;
        } else if (item.tag === 'new') {
            tagBadge = `<span class="badge-tag badge-tag-new"><i class="fa-solid fa-sparkles me-1"></i>Mới Ra Mắt</span>`;
        } else if (item.tag === 'bestseller') {
            tagBadge = `<span class="badge-tag badge-tag-hot"><i class="fa-solid fa-crown me-1"></i>Đặc Sản K Coffee</span>`;
        }

        const outOfStockOverlay = !item.isAvailable 
            ? `<div class="out-of-stock-overlay"><i class="fa-solid fa-ban me-2"></i>Tạm Hết Hàng</div>` 
            : '';

        const actionButtonsHtml = item.isAvailable 
            ? `<button class="btn btn-sm btn-gold rounded-pill px-3 fw-bold" onclick="openCustomizeModal(${item.id})" title="Tùy chỉnh chi tiết & Đặt món">
                 <i class="fa-solid fa-bolt me-1"></i>Đặt Ngay
               </button>`
            : `<button class="btn btn-sm btn-secondary disabled rounded-pill px-3" disabled title="Tạm hết món">
                 <i class="fa-solid fa-lock me-1"></i>Tạm Hết
               </button>`;

        return `
            <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 mb-4">
                <div class="product-card">
                    ${outOfStockOverlay}
                    <div class="product-card-img-wrapper" onclick="openCustomizeModal(${item.id})" style="cursor: pointer;">
                        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="product-card-img" loading="lazy" onerror="this.src='/images/caphedenda.jpg'">
                        <div class="product-badge-group">
                            <span class="badge-tag badge-tag-category">${escapeHtml(item.categoryName || 'Đồ uống')}</span>
                            ${tagBadge}
                        </div>
                    </div>
                    <div class="product-card-body">
                        <div class="d-flex align-items-center justify-content-between mb-1">
                            <div class="small text-warning">
                                <i class="fa-solid fa-star"></i>
                                <span class="fw-bold ms-1 text-dark">${item.rating || 4.9}</span>
                            </div>
                            <span class="small text-muted"><i class="fa-solid fa-fire-burner me-1 text-secondary"></i>Đã bán ${item.soldCount || 100}+</span>
                        </div>
                        <h3 class="product-title" onclick="openCustomizeModal(${item.id})">${escapeHtml(item.name)}</h3>
                        <p class="product-desc">${escapeHtml(item.description)}</p>
                        <div class="product-footer flex-wrap gap-2">
                            <div class="product-price">
                                ${formatCurrency(item.price)}
                            </div>
                            ${actionButtonsHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ==========================================================================
// 4. MODAL TÙY CHỈNH CHI TIẾT (SIZE, ĐÁ, ĐƯỜNG, TOPPING) & ĐẶT HÀNG
// ==========================================================================

function openCustomizeModal(itemId) {
    const items = getItemsFromStorage();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    if (!item.isAvailable) {
        showToast('Món này hiện đang tạm hết hàng!', 'warning', 'fa-ban');
        return;
    }

    activeCustomizingItem = item;

    const imgEl = document.getElementById('modalItemImage');
    imgEl.src = item.image;
    imgEl.onerror = () => { imgEl.src = '/images/caphedenda.jpg'; };

    document.getElementById('modalItemName').textContent = item.name;
    document.getElementById('modalItemCategory').textContent = item.categoryName;
    document.getElementById('modalItemDesc').textContent = item.description;
    document.getElementById('modalItemPriceBase').textContent = formatCurrency(item.price);

    // Reset Form Defaults
    document.querySelector('input[name="itemSize"][value="M"]').checked = true;
    const sugarSelect = document.querySelector('select[name="itemSugar"]');
    if (sugarSelect) sugarSelect.value = '100%';
    const iceSelect = document.querySelector('select[name="itemIce"]');
    if (iceSelect) iceSelect.value = '100%';
    document.querySelectorAll('.topping-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('modalItemQty').value = 1;
    document.getElementById('modalItemNote').value = '';

    updateModalCalculatedPrice();

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('customizeItemModal'));
    modal.show();
}

function updateModalCalculatedPrice() {
    if (!activeCustomizingItem) return;

    let unitPrice = activeCustomizingItem.price;

    // Size calculation
    const selectedSize = document.querySelector('input[name="itemSize"]:checked')?.value || 'M';
    if (selectedSize === 'L') unitPrice += 10000;
    else if (selectedSize === 'S') unitPrice -= 4000;

    // Toppings calculation
    const toppings = document.querySelectorAll('.topping-checkbox:checked');
    toppings.forEach(t => {
        unitPrice += parseInt(t.getAttribute('data-price') || 0);
    });

    const qty = parseInt(document.getElementById('modalItemQty').value) || 1;
    const totalPrice = unitPrice * qty;

    const totalEl = document.getElementById('modalItemTotalPrice');
    if (totalEl) {
        totalEl.textContent = formatCurrency(totalPrice);
    }
}

function changeModalQty(delta) {
    const input = document.getElementById('modalItemQty');
    let val = parseInt(input.value) || 1;
    val += delta;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    input.value = val;
    updateModalCalculatedPrice();
}

// Add to Cart or Order Directly
function confirmAddToCart(orderImmediately = false) {
    if (!activeCustomizingItem) return;

    const selectedSize = document.querySelector('input[name="itemSize"]:checked')?.value || 'M';
    const selectedSugar = document.querySelector('select[name="itemSugar"]')?.value || '100%';
    const selectedIce = document.querySelector('select[name="itemIce"]')?.value || '100%';
    const note = document.getElementById('modalItemNote').value.trim();
    const qty = parseInt(document.getElementById('modalItemQty').value) || 1;

    let toppings = [];
    let toppingCost = 0;
    document.querySelectorAll('.topping-checkbox:checked').forEach(cb => {
        toppings.push(cb.value);
        toppingCost += parseInt(cb.getAttribute('data-price') || 0);
    });

    let unitPrice = activeCustomizingItem.price;
    if (selectedSize === 'L') unitPrice += 10000;
    if (selectedSize === 'S') unitPrice -= 4000;
    unitPrice += toppingCost;

    const cart = getCartFromStorage();

    // Check if duplicate customization exists
    const toppingKey = toppings.sort().join(',');
    const existingIndex = cart.findIndex(c => 
        c.itemId === activeCustomizingItem.id &&
        c.size === selectedSize &&
        c.sugar === selectedSugar &&
        c.ice === selectedIce &&
        c.toppingKey === toppingKey
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            cartId: Date.now() + Math.random().toString(36).substring(2, 5),
            itemId: activeCustomizingItem.id,
            name: activeCustomizingItem.name,
            image: activeCustomizingItem.image,
            basePrice: activeCustomizingItem.price,
            unitPrice: unitPrice,
            qty: qty,
            size: selectedSize,
            sugar: selectedSugar,
            ice: selectedIce,
            toppings: toppings,
            toppingKey: toppingKey,
            note: note
        });
    }

    saveCartToStorage(cart);
    playDingSound();

    // Close modal
    const modalEl = document.getElementById('customizeItemModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    if (orderImmediately) {
        showToast(`Đang mở màn hình xác nhận thanh toán...`, 'success', 'fa-bolt');
        setTimeout(() => {
            openCheckoutModal();
        }, 250);
    } else {
        showToast(`Đã thêm "${activeCustomizingItem.name}" vào giỏ K Coffee!`, 'success', 'fa-cart-plus');
    }
}

// ==========================================================================
// 5. CART DRAWER & FLOATING BAR LOGIC
// ==========================================================================

function openCartDrawer() {
    renderCartDrawer();
    const drawerEl = document.getElementById('cartOffcanvas');
    if (drawerEl) {
        const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(drawerEl);
        bsOffcanvas.show();
    }
}

function updateCartBadges() {
    const cart = getCartFromStorage();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    const b1 = document.getElementById('cartCountBadge');
    const b2 = document.getElementById('cartCountBadgeMobile');
    if (b1) b1.textContent = totalCount;
    if (b2) b2.textContent = totalCount;

    // Update Floating Cart Bar
    const floatingBar = document.getElementById('floatingCartBar');
    const floatCount = document.getElementById('floatingCartCount');
    const floatTotal = document.getElementById('floatingCartTotal');

    if (floatingBar) {
        if (totalCount > 0) {
            floatingBar.style.display = 'flex';
            if (floatCount) floatCount.textContent = `${totalCount} món`;
            if (floatTotal) floatTotal.textContent = formatCurrency(subtotal);
        } else {
            floatingBar.style.display = 'none';
        }
    }
}

function renderCartDrawer() {
    const container = document.getElementById('cartDrawerItemsContainer');
    const footerContainer = document.getElementById('cartDrawerFooter');
    if (!container) return;

    const cart = getCartFromStorage();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state py-5 text-center">
                <i class="fa-solid fa-basket-shopping empty-state-icon"></i>
                <h5 class="fw-bold mt-2">Giỏ hàng K Coffee đang trống</h5>
                <p class="text-muted small">Khám phá ngay thực đơn ngập tràn món thơm ngon nhé!</p>
                <button class="btn btn-outline-coffee btn-sm mt-2" data-bs-dismiss="offcanvas">
                    <i class="fa-solid fa-arrow-left me-1"></i> Chọn món K Coffee ngay
                </button>
            </div>
        `;
        if (footerContainer) footerContainer.style.display = 'none';
        return;
    }

    if (footerContainer) footerContainer.style.display = 'block';

    let subtotal = 0;

    container.innerHTML = cart.map(item => {
        const itemTotal = item.unitPrice * item.qty;
        subtotal += itemTotal;

        const toppingsText = item.toppings && item.toppings.length > 0
            ? `<div class="text-muted small">+ Topping: ${item.toppings.join(', ')}</div>`
            : '';

        return `
            <div class="cart-drawer-item">
                <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-thumb" onerror="this.src='/images/caphedenda.jpg'">
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start">
                        <div class="fw-bold">${escapeHtml(item.name)}</div>
                        <button class="btn btn-link text-danger p-0 ms-2" onclick="removeCartItem('${item.cartId}')" title="Xóa món">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                    <div class="small text-muted">
                        Size ${item.size} • ${item.sugar} đường • ${item.ice} đá
                    </div>
                    ${toppingsText}
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <div class="d-flex align-items-center gap-2">
                            <button class="cart-qty-btn" onclick="updateCartQty('${item.cartId}', -1)">-</button>
                            <span class="fw-bold px-1">${item.qty}</span>
                            <button class="cart-qty-btn" onclick="updateCartQty('${item.cartId}', 1)">+</button>
                        </div>
                        <div class="cart-price-line">
                            ${formatCurrency(itemTotal)}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Voucher logic
    let discount = 0;
    if (appliedVoucher) {
        if (appliedVoucher.type === 'percent') {
            discount = Math.round(subtotal * (appliedVoucher.value / 100));
        } else if (appliedVoucher.type === 'fixed') {
            discount = appliedVoucher.value;
        }
    }
    if (discount > subtotal) discount = subtotal;

    const shippingFee = subtotal > 150000 || (appliedVoucher && appliedVoucher.code === 'FREESHIP') ? 0 : 15000;
    const finalTotal = subtotal - discount + shippingFee;

    document.getElementById('cartDrawerSubtotal').textContent = formatCurrency(subtotal);
    document.getElementById('cartDrawerDiscount').textContent = discount > 0 ? '-' + formatCurrency(discount) : '0đ';
    document.getElementById('cartDrawerShipping').textContent = shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee);
    document.getElementById('cartDrawerTotal').textContent = formatCurrency(finalTotal);
}

function updateCartQty(cartId, delta) {
    const cart = getCartFromStorage();
    const item = cart.find(c => c.cartId === cartId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeCartItem(cartId);
        return;
    }
    saveCartToStorage(cart);
    renderCartDrawer();
}

function removeCartItem(cartId) {
    let cart = getCartFromStorage();
    cart = cart.filter(c => c.cartId !== cartId);
    saveCartToStorage(cart);
    renderCartDrawer();
    showToast('Đã xóa món khỏi giỏ hàng K Coffee', 'info', 'fa-trash');
}

function applyVoucherCode() {
    const input = document.getElementById('voucherInput');
    const code = input.value.trim().toUpperCase();

    if (!code) {
        showToast('Vui lòng nhập mã ưu đãi', 'warning', 'fa-circle-exclamation');
        return;
    }

    if (code === 'COFFEE10') {
        appliedVoucher = { code: 'COFFEE10', type: 'percent', value: 10, label: 'Giảm 10% tổng đơn' };
        showToast('Áp dụng mã COFFEE10 giảm 10% thành công!', 'success', 'fa-tags');
    } else if (code === 'BANME') {
        appliedVoucher = { code: 'BANME', type: 'fixed', value: 20000, label: 'Giảm 20.000đ' };
        showToast('Áp dụng mã BANME giảm 20.000đ thành công!', 'success', 'fa-tags');
    } else if (code === 'FREESHIP') {
        appliedVoucher = { code: 'FREESHIP', type: 'fixed', value: 0, label: 'Miễn phí vận chuyển' };
        showToast('Áp dụng mã FREESHIP miễn phí giao hàng!', 'success', 'fa-truck-fast');
    } else {
        showToast('Mã giảm giá không hợp lệ hoặc đã hết hạn!', 'danger', 'fa-triangle-exclamation');
        return;
    }

    renderCartDrawer();
}

// ==========================================================================
// 6. THỦ TỤC ĐẶT HÀNG & MÃ QR THANH TOÁN
// ==========================================================================

function togglePaymentQR(show) {
    const box = document.getElementById('qrPaymentBox');
    if (box) {
        box.style.display = show ? 'block' : 'none';
    }
}

function openCheckoutModal() {
    const cart = getCartFromStorage();
    if (cart.length === 0) {
        showToast('Giỏ hàng đang trống, vui lòng chọn món trước!', 'warning', 'fa-bag-shopping');
        return;
    }

    // Close offcanvas if opened
    const offcanvasEl = document.getElementById('cartOffcanvas');
    if (offcanvasEl) {
        const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (offcanvasInstance) offcanvasInstance.hide();
    }

    // Populate checkout review
    let subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    let discount = 0;
    if (appliedVoucher) {
        if (appliedVoucher.type === 'percent') discount = Math.round(subtotal * (appliedVoucher.value / 100));
        else if (appliedVoucher.type === 'fixed') discount = appliedVoucher.value;
    }
    if (discount > subtotal) discount = subtotal;
    const shippingFee = subtotal > 150000 || (appliedVoucher && appliedVoucher.code === 'FREESHIP') ? 0 : 15000;
    const total = subtotal - discount + shippingFee;

    document.getElementById('checkoutSummaryTotal').textContent = formatCurrency(total);
    document.getElementById('checkoutItemCountText').textContent = `${cart.reduce((s, i) => s + i.qty, 0)} món đồ uống`;

    // Update QR Amount
    const qrAmount = document.getElementById('qrModalAmount');
    if (qrAmount) qrAmount.textContent = formatCurrency(total);

    // Check payment selection state
    const qrRadio = document.querySelector('input[name="paymentMethod"][value="qr"]');
    togglePaymentQR(qrRadio && qrRadio.checked);

    const checkoutModalEl = document.getElementById('checkoutOrderModal');
    // Reset form khi mở lại
    const form = checkoutModalEl.querySelector('form');
    if (form) form.reset();
    togglePaymentQR(false);
    const checkoutModal = bootstrap.Modal.getOrCreateInstance(checkoutModalEl);
    checkoutModal.show();
}

function submitCustomerOrder(event) {
    event.preventDefault();

    const name = document.getElementById('orderCustomerName').value.trim();
    const phone = document.getElementById('orderCustomerPhone').value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'delivery';
    const address = document.getElementById('orderCustomerAddress').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'cash';
    const note = document.getElementById('orderCustomerNote').value.trim();

    // Validation
    if (!name || name.length < 2) {
        showToast('Vui lòng nhập họ tên hợp lệ (tối thiểu 2 ký tự)!', 'warning', 'fa-circle-exclamation');
        document.getElementById('orderCustomerName').focus();
        return;
    }

    const cleanPhone = phone.replace(/[\s\-\.]/g, '');
    if (cleanPhone.length < 9 || cleanPhone.length > 12) {
        showToast('Số điện thoại không hợp lệ (từ 9 đến 11 số)!', 'warning', 'fa-phone-slash');
        document.getElementById('orderCustomerPhone').focus();
        return;
    }

    if (orderType === 'delivery' && (!address || address.length < 4)) {
        showToast('Vui lòng nhập địa chỉ giao hàng cụ thể!', 'warning', 'fa-location-dot');
        document.getElementById('orderCustomerAddress').focus();
        return;
    }

    const cart = getCartFromStorage();
    if (cart.length === 0) return;

    let subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    let discount = 0;
    if (appliedVoucher) {
        if (appliedVoucher.type === 'percent') discount = Math.round(subtotal * (appliedVoucher.value / 100));
        else if (appliedVoucher.type === 'fixed') discount = appliedVoucher.value;
    }
    if (discount > subtotal) discount = subtotal;
    const shippingFee = (orderType === 'dine-in' || subtotal > 150000 || (appliedVoucher && appliedVoucher.code === 'FREESHIP')) ? 0 : 15000;
    const total = subtotal - discount + shippingFee;

    const orderId = 'KC-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
        orderId: orderId,
        date: new Date().toLocaleString('vi-VN'),
        timestamp: Date.now(),
        customer: {
            name: name,
            phone: phone,
            type: orderType,
            address: address || 'Tại quán (Bàn)',
            note: note
        },
        paymentMethod: paymentMethod,
        items: [...cart],
        subtotal: subtotal,
        discount: discount,
        shippingFee: shippingFee,
        total: total,
        status: 'Chờ pha chế'
    };

    // Save to storage
    const orders = getOrdersFromStorage();
    orders.unshift(newOrder);
    saveOrdersToStorage(orders);

    // Update items sold count
    const menuItems = getItemsFromStorage();
    cart.forEach(cartItem => {
        const found = menuItems.find(m => m.id === cartItem.itemId);
        if (found) {
            found.soldCount = (found.soldCount || 0) + cartItem.qty;
        }
    });
    saveItemsToStorage(menuItems);

    // Clear cart & applied voucher
    saveCartToStorage([]);
    appliedVoucher = null;

    // Close checkout modal
    const checkoutModalEl = document.getElementById('checkoutOrderModal');
    const checkoutInstance = bootstrap.Modal.getInstance(checkoutModalEl);
    if (checkoutInstance) checkoutInstance.hide();

    // Trigger Success Audio & Toast
    playDingSound();
    showToast(`Đặt món thành công tại K Coffee! Mã đơn: ${orderId}`, 'success', 'fa-circle-check');

    // Show thermal receipt
    displayPrintableReceipt(newOrder);

    // Refresh views
    renderMenu();
    renderAdminView();
}

function displayPrintableReceipt(order) {
    const container = document.getElementById('receiptContentArea');
    if (!container) return;

    const itemsHtml = order.items.map(item => `
        <tr>
            <td style="text-align: left;">
                <strong>${escapeHtml(item.name)}</strong> (Size ${item.size})
                ${item.toppings && item.toppings.length ? `<br><small>Topping: ${item.toppings.join(', ')}</small>` : ''}
            </td>
            <td style="text-align: center;">${item.qty}</td>
            <td style="text-align: right;">${formatCurrency(item.unitPrice * item.qty)}</td>
        </tr>
    `).join('');

    const qrReceiptSection = order.paymentMethod === 'qr' ? `
        <div class="text-center my-2 p-2 border border-dashed rounded bg-light">
            <div class="fw-bold small text-primary mb-1"><i class="fa-solid fa-qrcode me-1"></i>Đã thanh toán qua Mã QR Ngân Hàng</div>
            <img src="images/qr_code.webp" alt="QR Code" style="max-width: 110px; height: auto;" onerror="this.src='/images/qr_code.jpg'">
        </div>
    ` : '';

    container.innerHTML = `
        <div class="thermal-receipt">
            <div class="receipt-header">
                <div class="receipt-title">K COFFEE & TEA</div>
                <div>128 Đường Hoa Hồng, Phú Nhuận, TP.HCM</div>
                <div>Hotline: 1900 8888 • kcoffee.vn</div>
                <div class="mt-2 fw-bold">--- HÓA ĐƠN BÁN HÀNG ---</div>
            </div>
            <div class="small mb-2">
                <div><strong>Mã đơn hàng:</strong> ${order.orderId}</div>
                <div><strong>Thời gian:</strong> ${order.date}</div>
                <div><strong>Khách hàng:</strong> ${escapeHtml(order.customer.name)} (${order.customer.phone})</div>
                <div><strong>Hình thức:</strong> ${order.customer.type === 'dine-in' ? 'Uống tại quán' : 'Giao hàng tận nơi'}</div>
                <div><strong>Địa chỉ/Bàn:</strong> ${escapeHtml(order.customer.address)}</div>
                <div><strong>Thanh toán:</strong> ${order.paymentMethod === 'cash' ? 'Tiền mặt khi nhận' : 'Chuyển khoản Mã QR'}</div>
            </div>
            <table>
                <thead>
                    <tr style="border-bottom: 1px dashed #333;">
                        <th style="text-align: left;">Món</th>
                        <th style="text-align: center;">SL</th>
                        <th style="text-align: right;">T.Tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHtml}
                </tbody>
            </table>
            <div class="receipt-total">
                <div class="d-flex justify-content-between">
                    <span>Tạm tính:</span>
                    <span>${formatCurrency(order.subtotal)}</span>
                </div>
                ${order.discount > 0 ? `
                <div class="d-flex justify-content-between text-danger">
                    <span>Giảm giá:</span>
                    <span>-${formatCurrency(order.discount)}</span>
                </div>` : ''}
                <div class="d-flex justify-content-between">
                    <span>Phí giao hàng:</span>
                    <span>${order.shippingFee === 0 ? '0đ' : formatCurrency(order.shippingFee)}</span>
                </div>
                <div class="d-flex justify-content-between fs-5 mt-1 pt-1" style="border-top: 1px solid #333;">
                    <span>TỔNG CỘNG:</span>
                    <span>${formatCurrency(order.total)}</span>
                </div>
            </div>
            ${qrReceiptSection}
            <div class="text-center small mt-3">
                <p class="mb-1">Cảm ơn quý khách đã tin tưởng & lựa chọn K Coffee!</p>
                <p class="mb-0 text-muted">Wifi: KCoffeePass2026</p>
            </div>
        </div>
    `;

    const receiptModal = new bootstrap.Modal(document.getElementById('printableReceiptModal'));
    receiptModal.show();
}

function printCurrentReceipt() {
    window.print();
}

// ==========================================================================
// 7. QUẢN LÝ CRUD MÓN NƯỚC (ADMIN MANAGEMENT)
// ==========================================================================

function renderAdminView() {
    renderAdminStats();
    renderAdminItemsTable();
    renderAdminOrdersTable();
}

function renderAdminStats() {
    const items = getItemsFromStorage();
    const orders = getOrdersFromStorage();

    const totalItemsEl = document.getElementById('adminStatTotalItems');
    const totalOrdersEl = document.getElementById('adminStatTotalOrders');
    const totalRevenueEl = document.getElementById('adminStatTotalRevenue');
    const topSellerEl = document.getElementById('adminStatTopSeller');

    if (totalItemsEl) totalItemsEl.textContent = items.length;
    if (totalOrdersEl) totalOrdersEl.textContent = orders.length;

    const totalRev = orders.reduce((sum, ord) => sum + (ord.total || 0), 0);
    if (totalRevenueEl) totalRevenueEl.textContent = formatCurrency(totalRev);

    // Top seller
    if (items.length > 0) {
        const sorted = [...items].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        if (topSellerEl) topSellerEl.textContent = sorted[0].name;
    }
}

function renderAdminItemsTable() {
    const tableBody = document.getElementById('adminItemsTableBody');
    if (!tableBody) return;

    const items = getItemsFromStorage();

    if (items.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">Chưa có món nào trong thực đơn K Coffee. Hãy bấm "+ Thêm món mới"!</td></tr>`;
        return;
    }

    tableBody.innerHTML = items.map((item, index) => {
        const statusBadge = item.isAvailable 
            ? `<span class="badge bg-success-subtle text-success border border-success-subtle"><i class="fa-solid fa-circle-check me-1"></i>Đang bán</span>`
            : `<span class="badge bg-danger-subtle text-danger border border-danger-subtle"><i class="fa-solid fa-circle-xmark me-1"></i>Hết hàng</span>`;

        return `
            <tr>
                <td class="fw-bold">${index + 1}</td>
                <td>
                    <img src="${item.image}" alt="${escapeHtml(item.name)}" class="admin-item-thumb" onerror="this.src='/images/caphedenda.jpg'">
                </td>
                <td>
                    <div class="fw-bold">${escapeHtml(item.name)}</div>
                    <small class="text-muted">${escapeHtml(item.description)}</small>
                </td>
                <td>
                    <span class="badge bg-secondary-subtle text-secondary">${escapeHtml(item.categoryName || item.category)}</span>
                </td>
                <td class="fw-bold text-coffee-accent">${formatCurrency(item.price)}</td>
                <td>${statusBadge}</td>
                <td class="text-end">
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="openEditItemModal(${item.id})" title="Chỉnh sửa thông tin">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="confirmDeleteItem(${item.id})" title="Xóa món">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function renderAdminOrdersTable() {
    const tableBody = document.getElementById('adminOrdersTableBody');
    if (!tableBody) return;

    const orders = getOrdersFromStorage();

    if (orders.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">Chưa có đơn hàng nào được ghi nhận tại K Coffee.</td></tr>`;
        return;
    }

    tableBody.innerHTML = orders.map(ord => {
        let statusClass = 'bg-warning-subtle text-warning-emphasis';
        if (ord.status === 'Đang pha chế') statusClass = 'bg-info-subtle text-info-emphasis';
        if (ord.status === 'Đã hoàn thành') statusClass = 'bg-success-subtle text-success-emphasis';
        if (ord.status === 'Đã hủy') statusClass = 'bg-danger-subtle text-danger-emphasis';

        const summaryItems = ord.items.map(i => `${i.name} (x${i.qty})`).join(', ');

        return `
            <tr>
                <td class="fw-bold">${ord.orderId}</td>
                <td class="small text-muted">${ord.date}</td>
                <td>
                    <div class="fw-bold">${escapeHtml(ord.customer.name)}</div>
                    <div class="small text-muted">${ord.customer.phone} - ${ord.customer.type === 'dine-in' ? 'Tại bàn' : 'Giao tận nơi'}</div>
                </td>
                <td class="small" style="max-width: 250px;">${escapeHtml(summaryItems)}</td>
                <td class="fw-bold text-coffee-accent">${formatCurrency(ord.total)}</td>
                <td>
                    <select class="form-select form-select-sm ${statusClass} fw-bold" onchange="updateOrderStatus('${ord.orderId}', this.value)">
                        <option value="Chờ pha chế" ${ord.status === 'Chờ pha chế' ? 'selected' : ''}>Chờ pha chế</option>
                        <option value="Đang pha chế" ${ord.status === 'Đang pha chế' ? 'selected' : ''}>Đang pha chế</option>
                        <option value="Đã hoàn thành" ${ord.status === 'Đã hoàn thành' ? 'selected' : ''}>Đã hoàn thành</option>
                        <option value="Đã hủy" ${ord.status === 'Đã hủy' ? 'selected' : ''}>Đã hủy</option>
                    </select>
                </td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-secondary" onclick="viewOrderReceipt('${ord.orderId}')" title="Xem & In lại hóa đơn">
                        <i class="fa-solid fa-receipt"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrdersFromStorage();
    const order = orders.find(o => o.orderId === orderId);
    if (order) {
        order.status = newStatus;
        saveOrdersToStorage(orders);
        showToast(`Đã cập nhật trạng thái đơn ${orderId} -> ${newStatus}`, 'info', 'fa-clock-rotate-left');
        renderAdminStats();
    }
}

function viewOrderReceipt(orderId) {
    const orders = getOrdersFromStorage();
    const order = orders.find(o => o.orderId === orderId);
    if (order) {
        displayPrintableReceipt(order);
    }
}

// Open modal for Create New Item
function openAddItemModal() {
    document.getElementById('itemModalTitle').textContent = 'Thêm Món Đồ Uống Mới K Coffee';
    document.getElementById('editItemId').value = '';
    document.getElementById('itemForm').reset();
    document.getElementById('itemIsAvailable').checked = true;
    document.getElementById('itemImagePreview').src = '/images/caphedenda.jpg';

    const modal = new bootstrap.Modal(document.getElementById('itemFormModal'));
    modal.show();
}

// Open modal for Editing Item
function openEditItemModal(id) {
    const items = getItemsFromStorage();
    const item = items.find(i => i.id === id);
    if (!item) return;

    document.getElementById('itemModalTitle').textContent = 'Chỉnh Sửa Thông Tin Món K Coffee';
    document.getElementById('editItemId').value = item.id;
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemImage').value = item.image;
    document.getElementById('itemDescription').value = item.description;
    document.getElementById('itemTag').value = item.tag || '';
    document.getElementById('itemIsAvailable').checked = item.isAvailable;
    document.getElementById('itemImagePreview').src = item.image;

    const modal = new bootstrap.Modal(document.getElementById('itemFormModal'));
    modal.show();
}

// Save (Add or Update) Item
function saveItemFormSubmit(event) {
    event.preventDefault();

    const idVal = document.getElementById('editItemId').value;
    const name = document.getElementById('itemName').value.trim();
    const category = document.getElementById('itemCategory').value;
    const price = parseInt(document.getElementById('itemPrice').value);
    let image = document.getElementById('itemImage').value.trim();
    const description = document.getElementById('itemDescription').value.trim();
    const tag = document.getElementById('itemTag').value;
    const isAvailable = document.getElementById('itemIsAvailable').checked;

    // Validation
    if (!name || name.length < 2) {
        showToast('Tên món phải có ít nhất 2 ký tự!', 'warning', 'fa-triangle-exclamation');
        document.getElementById('itemName').focus();
        return;
    }
    if (isNaN(price) || price <= 0) {
        showToast('Giá bán phải là số nguyên dương hợp lệ!', 'warning', 'fa-triangle-exclamation');
        document.getElementById('itemPrice').focus();
        return;
    }
    if (!image) {
        image = '/images/caphedenda.jpg';
    }

    const categoryNames = {
        'ca-phe': 'Cà phê',
        'tra': 'Trà & Trà Sữa',
        'da-xay': 'Đá Xay & Milo',
        'banh': 'Bánh Ngọt'
    };

    let items = getItemsFromStorage();

    if (idVal) {
        // UPDATE existing
        const targetId = parseInt(idVal);
        const index = items.findIndex(i => i.id === targetId);
        if (index > -1) {
            items[index] = {
                ...items[index],
                name: name,
                category: category,
                categoryName: categoryNames[category] || 'Đồ uống',
                price: price,
                image: image,
                description: description,
                tag: tag,
                isAvailable: isAvailable
            };
            showToast(`Đã cập nhật món "${name}" thành công!`, 'success', 'fa-pen-clip');
        }
    } else {
        // CREATE new
        const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        const newItem = {
            id: newId,
            name: name,
            category: category,
            categoryName: categoryNames[category] || 'Đồ uống',
            price: price,
            image: image,
            description: description,
            tag: tag,
            isAvailable: isAvailable,
            rating: 5.0,
            soldCount: 0
        };
        items.unshift(newItem);
        showToast(`Đã thêm món mới "${name}" vào thực đơn K Coffee!`, 'success', 'fa-circle-plus');
    }

    saveItemsToStorage(items);

    // Hide Modal
    const modalEl = document.getElementById('itemFormModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    // Re-render
    renderMenu();
    renderAdminView();
}

// Delete Confirmation
let pendingDeleteId = null;

function confirmDeleteItem(id) {
    const items = getItemsFromStorage();
    const item = items.find(i => i.id === id);
    if (!item) return;

    pendingDeleteId = id;
    document.getElementById('deleteItemConfirmName').textContent = item.name;

    const modal = new bootstrap.Modal(document.getElementById('confirmDeleteModal'));
    modal.show();
}

function executeDeleteItem() {
    if (!pendingDeleteId) return;

    let items = getItemsFromStorage();
    const item = items.find(i => i.id === pendingDeleteId);
    items = items.filter(i => i.id !== pendingDeleteId);
    saveItemsToStorage(items);

    pendingDeleteId = null;

    const modalEl = document.getElementById('confirmDeleteModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    showToast(`Đã xóa món khỏi thực đơn K Coffee!`, 'danger', 'fa-trash-can');
    renderMenu();
    renderAdminView();
}

// Reset Default Seeds
function resetDefaultMenuData() {
    if (confirm('Bạn có chắc chắn muốn khôi phục toàn bộ thực đơn mẫu ban đầu của K Coffee không?')) {
        localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(DEFAULT_MENU_ITEMS));
        showToast('Đã khôi phục dữ liệu thực đơn gốc K Coffee!', 'info', 'fa-rotate-left');
        renderMenu();
        renderAdminView();
    }
}

// ==========================================================================
// 8. TÌM KIẾM, LỌC & SẮP XẾP SỰ KIỆN
// ==========================================================================

function handleLiveSearch(event) {
    currentSearchQuery = event.target.value;
    renderMenu();
}

function filterByCategory(categoryKey, clickedElement) {
    currentFilterCategory = categoryKey;

    // Toggle active chip style
    document.querySelectorAll('.category-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    if (clickedElement) {
        clickedElement.classList.add('active');
    }

    renderMenu();
}

function handlePriceFilter(selectElement) {
    currentPriceFilter = selectElement.value;
    renderMenu();
}

function handleSortOrder(selectElement) {
    currentSortBy = selectElement.value;
    renderMenu();
}

function resetAllFilters() {
    currentSearchQuery = '';
    currentFilterCategory = 'all';
    currentPriceFilter = 'all';
    currentSortBy = 'default';

    const searchInput = document.getElementById('menuSearchInput');
    if (searchInput) searchInput.value = '';

    const priceSelect = document.getElementById('filterPriceSelect');
    if (priceSelect) priceSelect.value = 'all';

    const sortSelect = document.getElementById('sortOrderSelect');
    if (sortSelect) sortSelect.value = 'default';

    document.querySelectorAll('.category-chip').forEach(chip => {
        if (chip.getAttribute('data-category') === 'all') chip.classList.add('active');
        else chip.classList.remove('active');
    });

    renderMenu();
}

// Quick Sample Images Picker for Admin
function pickSampleImage(url) {
    document.getElementById('itemImage').value = url;
    document.getElementById('itemImagePreview').src = url;
}

// ==========================================================================
// 9. CHUYỂN TAB (MENU KHÁCH HÀNG <-> ADMIN QUẢN LÝ)
// ==========================================================================

function switchMainTab(tabName) {
    const menuSec = document.getElementById('customerViewSection');
    const adminSec = document.getElementById('adminViewSection');
    const navMenu = document.getElementById('navLinkMenu');
    const navAdmin = document.getElementById('navLinkAdmin');

    if (tabName === 'admin') {
        if (menuSec) menuSec.style.display = 'none';
        if (adminSec) adminSec.style.display = 'block';
        if (navMenu) navMenu.classList.remove('active');
        if (navAdmin) navAdmin.classList.add('active');
        renderAdminView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        if (menuSec) menuSec.style.display = 'block';
        if (adminSec) adminSec.style.display = 'none';
        if (navMenu) navMenu.classList.add('active');
        if (navAdmin) navAdmin.classList.remove('active');
        renderMenu();
    }
}

// ==========================================================================
// 10. TOAST NOTIFICATIONS & AUDIO EFFECTS
// ==========================================================================

function showToast(message, type = 'info', icon = 'fa-bell') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toastId = 'toast_' + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast custom-toast toast-${type} align-items-center" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex p-2">
                <div class="toast-body d-flex align-items-center gap-2">
                    <i class="fa-solid ${icon} fs-5 text-${type}"></i>
                    <div>${escapeHtml(message)}</div>
                </div>
                <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHtml);
    const toastEl = document.getElementById(toastId);
    const bsToast = new bootstrap.Toast(toastEl, { delay: 3500 });
    bsToast.show();

    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
}

// Built-in Web Audio API synthesizer for ding sound (zero external audio dependency)
function playDingSound() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
        // Audio error ignore
    }
}

// ==========================================================================
// 11. THEME SWITCHER (DARK / LIGHT)
// ==========================================================================

function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    applyTheme(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);

    const icon = document.getElementById('themeIcon');
    if (icon) {
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun text-warning';
        } else {
            icon.className = 'fa-solid fa-moon text-warning';
        }
    }
}

// Utility: Prevent XSS
function escapeHtml(string) {
    if (!string) return '';
    return String(string)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ==========================================================================
// 12. INITIALIZATION ON DOCUMENT READY
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartBadges();
    renderMenu();

    // Image URL live preview in form
    const itemImageInput = document.getElementById('itemImage');
    if (itemImageInput) {
        itemImageInput.addEventListener('input', (e) => {
            const preview = document.getElementById('itemImagePreview');
            if (preview && e.target.value) {
                preview.src = e.target.value;
            }
        });
    }

    // Phone input live update for QR code transfer memo
    const phoneInput = document.getElementById('orderCustomerPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            const qrContent = document.getElementById('qrModalTransferContent');
            if (qrContent) {
                qrContent.textContent = 'KC ' + (e.target.value.trim() || '[Số điện thoại]');
            }
        });
    }
});
