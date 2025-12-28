// === QUẢN LÝ SẢN PHẨM ADMIN ===

// Biến toàn cục cho admin
let adminProducts = [];
let adminOrders = [];
let adminPromotions = [];
let adminCategories = [
    { id: 1, name: "Chạy bộ", code: "chay-bo", count: 0, status: "active" },
    { id: 2, name: "Bóng rổ", code: "bong-ro", count: 0, status: "active" },
    { id: 3, name: "Lifestyle", code: "lifestyle", count: 0, status: "active" },
    { id: 4, name: "Thể thao", code: "the-thao", count: 0, status: "active" }
];

let currentProductsPage = 1;
let productsPerPage = 10;
let filteredProducts = [];
let editingProductId = null;

//   TẠO TRANG ADMIN 
document.addEventListener('DOMContentLoaded', function() {
    // Kiểm tra đăng nhập admin
    checkAdminLogin();
    
    // Khởi tạo dữ liệu
    initializeAdminData();
    
    // Hiển thị dashboard mặc định
    showSection('dashboard');
    
    console.log('Nike Admin Panel đã được khởi tạo!');
});

//  KIỂM TRA ĐĂNG NHẬP ADMIN 
function checkAdminLogin() {
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
        alert('Bạn cần đăng nhập admin để truy cập trang này!');
        window.location.href = 'index.html';
        return;
    }
    
    const user = JSON.parse(adminUser);
    document.getElementById('adminUserName').textContent = user.username;
}

//   TẠO DỮ LIỆU ADMIN 
function initializeAdminData() {
    // Lấy dữ liệu từ localStorage hoặc tạo mới
    const savedProducts = localStorage.getItem('nikeStoreProducts');
    const savedOrders = localStorage.getItem('nikeStoreOrders');
    const savedPromotions = localStorage.getItem('nikeStorePromotions');
    
    if (savedProducts) {
        adminProducts = JSON.parse(savedProducts);
    } else {
        // Dữ liệu mẫu
        adminProducts = [
            {
                id: 1,
                ten: "Nike Air Max 270",
                gia: 2500000,
                hinhAnh: "images/giày 1.avif",
                danhMuc: "chay-bo",
                moTa: "Giày chạy bộ với công nghệ đệm khí Air Max mới nhất",
                danhGia: 4.5,
                kichCo: [38, 39, 40, 41, 42, 43],
                mauSac: ["Đen", "Trắng", "Xanh"],
                soLuong: 50,
                trangThai: "active",
                ngayTao: new Date().toLocaleDateString('vi-VN')
            },
            {
                id: 2,
                ten: "Nike React Infinity",
                gia: 3200000,
                hinhAnh: "images/giày 2.avif",
                danhMuc: "chay-bo",
                moTa: "Cảm giác êm ái như đi trên mây với công nghệ React",
                danhGia: 4.8,
                kichCo: [38, 39, 40, 41, 42, 43],
                mauSac: ["Trắng", "Đen", "Hồng"],
                soLuong: 30,
                trangThai: "active",
                ngayTao: new Date().toLocaleDateString('vi-VN')
            },
            {
                id: 3,
                ten: "Air Jordan 1 Retro",
                gia: 4500000,
                hinhAnh: "images/giày 3.avif",
                danhMuc: "bong-ro",
                moTa: "Phong cách cổ điển, chất lượng vượt thời gian",
                danhGia: 4.9,
                kichCo: [38, 39, 40, 41, 42, 43],
                mauSac: ["Đỏ", "Đen", "Trắng"],
                soLuong: 25,
                trangThai: "active",
                ngayTao: new Date().toLocaleDateString('vi-VN')
            }
        ];
    }
    
    // Khởi tạo đơn hàng mẫu
    if (savedOrders) {
        adminOrders = JSON.parse(savedOrders);
    } else {
        adminOrders = [
            {
                id: 1001,
                khachHang: "Nguyễn Văn A",
                sanPham: "Nike Air Max 270",
                soLuong: 1,
                tongTien: 2500000,
                trangThai: "Đang xử lý",
                ngayDat: new Date().toLocaleDateString('vi-VN')
            },
            {
                id: 1002,
                khachHang: "Trần Thị B",
                sanPham: "Nike React Infinity",
                soLuong: 2,
                tongTien: 6400000,
                trangThai: "Đã xác nhận",
                ngayDat: new Date().toLocaleDateString('vi-VN')
            }
        ];
    }
    
    // Khởi tạo khuyến mãi
    if (savedPromotions) {
        adminPromotions = JSON.parse(savedPromotions);
    } else {
        adminPromotions = [];
    }
    
    filteredProducts = [...adminProducts];
    updateCategoryCount();
    saveAdminData();
}

// === LƯU DỮ LIỆU ===
function saveAdminData() {
    localStorage.setItem('nikeStoreProducts', JSON.stringify(adminProducts));
    localStorage.setItem('nikeStoreOrders', JSON.stringify(adminOrders));
    localStorage.setItem('nikeStorePromotions', JSON.stringify(adminPromotions));
    localStorage.setItem('nikeStoreCategories', JSON.stringify(adminCategories));
}

// === NAVIGATION ===
function showSection(sectionName) {
    // Ẩn tất cả sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Bỏ active khỏi tất cả nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Hiển thị section được chọn
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Thêm active cho nav link
    const activeLink = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Cập nhật tiêu đề
    const titles = {
        'dashboard': 'Dashboard',
        'products': 'Quản lý sản phẩm',
        'orders': 'Quản lý đơn hàng',
        'promotions': 'Quản lý khuyến mãi',
        'categories': 'Quản lý danh mục'
    };
    
    document.getElementById('pageTitle').textContent = titles[sectionName] || 'Dashboard';
    
    // Load dữ liệu cho section
    switch(sectionName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'promotions':
            loadPromotions();
            break;
        case 'categories':
            loadCategories();
            break;
    }
}

// === DASHBOARD ===
function loadDashboard() {
    // Cập nhật thống kê
    document.getElementById('totalProducts').textContent = adminProducts.length;
    document.getElementById('totalOrders').textContent = adminOrders.length;
    
    const totalRevenue = adminOrders.reduce((total, order) => total + order.tongTien, 0);
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    
    const lowStockProducts = adminProducts.filter(product => product.soLuong <= 5).length;
    document.getElementById('lowStockProducts').textContent = lowStockProducts;
    
    // Hiển thị đơn hàng gần đây
    displayRecentOrders();
}

function displayRecentOrders() {
    const tbody = document.getElementById('recentOrdersTable');
    const recentOrders = adminOrders.slice(-5).reverse();
    
    tbody.innerHTML = recentOrders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.khachHang}</td>
            <td>${formatCurrency(order.tongTien)}</td>
            <td><span class="badge badge-${getStatusClass(order.trangThai)}">${order.trangThai}</span></td>
            <td>${order.ngayDat}</td>
        </tr>
    `).join('');
}

// === QUẢN LÝ SẢN PHẨM ===
function loadProducts() {
    displayProducts();
    updateProductDropdowns();
}

function displayProducts() {
    const tbody = document.getElementById('productsTable');
    const startIndex = (currentProductsPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    tbody.innerHTML = productsToShow.map(product => `
        <tr>
            <td>
                <img src="${product.hinhAnh}" alt="${product.ten}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
            </td>
            <td>
                <strong>${product.ten}</strong>
                <br>
                <small class="text-muted">${product.moTa.substring(0, 50)}...</small>
            </td>
            <td><span class="badge badge-info">${getCategoryName(product.danhMuc)}</span></td>
            <td><strong>${formatCurrency(product.gia)}</strong></td>
            <td>
                <span class="${product.soLuong <= 5 ? 'text-danger' : 'text-success'}">
                    ${product.soLuong}
                </span>
            </td>
            <td>
                <span class="badge badge-${product.soLuong > 0 ? 'success' : 'danger'}">
                    ${product.soLuong > 0 ? 'Còn hàng' : 'Hết hàng'}
                </span>
            </td>
            <td>
                <button class="btn-admin btn-info btn-sm" onclick="viewProduct(${product.id})" title="Xem chi tiết">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-admin btn-warning btn-sm" onclick="editProduct(${product.id})" title="Sửa">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-admin btn-danger btn-sm" onclick="deleteProduct(${product.id})" title="Xóa">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
    
    updateProductsPagination();
}

function updateProductsPagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const pagination = document.getElementById('productsPagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Previous button
    if (currentProductsPage > 1) {
        html += `<a href="#" class="page-btn" onclick="changeProductsPage(${currentProductsPage - 1})">‹ Trước</a>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentProductsPage) {
            html += `<span class="page-btn active">${i}</span>`;
        } else {
            html += `<a href="#" class="page-btn" onclick="changeProductsPage(${i})">${i}</a>`;
        }
    }
    
    // Next button
    if (currentProductsPage < totalPages) {
        html += `<a href="#" class="page-btn" onclick="changeProductsPage(${currentProductsPage + 1})">Sau ›</a>`;
    }
    
    pagination.innerHTML = html;
}

function changeProductsPage(page) {
    currentProductsPage = page;
    displayProducts();
}

// THÊM SẢN PHẨM 
function showAddProductModal() {
    editingProductId = null;
    document.getElementById('productModalTitle').textContent = 'Thêm sản phẩm mới';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('productModal').classList.add('show');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
    editingProductId = null;
}

// SỬA SẢN PHẨM 
function editProduct(id) {
    const product = adminProducts.find(p => p.id === id);
    if (!product) {
        showAlert('Không tìm thấy sản phẩm!', 'danger');
        return;
    }
    
    editingProductId = id;
    document.getElementById('productModalTitle').textContent = 'Sửa sản phẩm';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.ten;
    document.getElementById('productCategory').value = product.danhMuc;
    document.getElementById('productPrice').value = product.gia;
    document.getElementById('productDescription').value = product.moTa;
    document.getElementById('productStock').value = product.soLuong;
    document.getElementById('productRating').value = product.danhGia;
    document.getElementById('productSizes').value = product.kichCo.join(',');
    document.getElementById('productColors').value = product.mauSac.join(',');
    
    // Hiển thị hình ảnh hiện tại
    if (product.hinhAnh) {
        const preview = document.getElementById('imagePreview');
        preview.src = product.hinhAnh;
        preview.style.display = 'block';
    }
    
    document.getElementById('productModal').classList.add('show');
}

// XÓA SẢN PHẨM 
function deleteProduct(id) {
    const product = adminProducts.find(p => p.id === id);
    if (!product) {
        showAlert('Không tìm thấy sản phẩm!', 'danger');
        return;
    }
    
    if (confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
        adminProducts = adminProducts.filter(p => p.id !== id);
        filteredProducts = filteredProducts.filter(p => p.id !== id);
        
        saveAdminData();
        displayProducts();
        updateCategoryCount();
        
        showAlert('Đã xóa sản phẩm thành công!', 'success');
    }
}

// XEM CHI TIẾT SẢN PHẨM 
function viewProduct(id) {
    const product = adminProducts.find(p => p.id === id);
    if (!product) {
        showAlert('Không tìm thấy sản phẩm!', 'danger');
        return;
    }
    
    const modalContent = `
        <div class="admin-modal show" id="viewProductModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Chi tiết sản phẩm: ${product.ten}</h3>
                    <button class="modal-close" onclick="closeViewProductModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <img src="${product.hinhAnh}" alt="${product.ten}" style="width: 100%; border-radius: 10px;">
                        </div>
                        <div>
                            <table class="table" style="margin: 0;">
                                <tr><td><strong>ID:</strong></td><td>${product.id}</td></tr>
                                <tr><td><strong>Tên:</strong></td><td>${product.ten}</td></tr>
                                <tr><td><strong>Danh mục:</strong></td><td>${getCategoryName(product.danhMuc)}</td></tr>
                                <tr><td><strong>Giá:</strong></td><td>${formatCurrency(product.gia)}</td></tr>
                                <tr><td><strong>Số lượng:</strong></td><td>${product.soLuong}</td></tr>
                                <tr><td><strong>Đánh giá:</strong></td><td>${product.danhGia}/5 ⭐</td></tr>
                                <tr><td><strong>Kích cỡ:</strong></td><td>${product.kichCo.join(', ')}</td></tr>
                                <tr><td><strong>Màu sắc:</strong></td><td>${product.mauSac.join(', ')}</td></tr>
                                <tr><td><strong>Ngày tạo:</strong></td><td>${product.ngayTao}</td></tr>
                            </table>
                        </div>
                    </div>
                    <div style="margin-top: 1rem;">
                        <strong>Mô tả:</strong>
                        <p>${product.moTa}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalContent);
}

function closeViewProductModal() {
    const modal = document.getElementById('viewProductModal');
    if (modal) {
        modal.remove();
    }
}

//  XỬ LÝ FORM SẢN PHẨM 
document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        ten: document.getElementById('productName').value.trim(),
        danhMuc: document.getElementById('productCategory').value,
        gia: parseInt(document.getElementById('productPrice').value),
        moTa: document.getElementById('productDescription').value.trim(),
        soLuong: parseInt(document.getElementById('productStock').value),
        danhGia: parseFloat(document.getElementById('productRating').value),
        kichCo: document.getElementById('productSizes').value.split(',').map(s => parseInt(s.trim())).filter(s => !isNaN(s)),
        mauSac: document.getElementById('productColors').value.split(',').map(s => s.trim()).filter(s => s !== ''),
        hinhAnh: document.getElementById('imagePreview').src || 'https://via.placeholder.com/400x300?text=No+Image'
    };
    
    // Validation
    if (!formData.ten || !formData.danhMuc || !formData.gia || !formData.soLuong) {
        showAlert('Vui lòng điền đầy đủ thông tin bắt buộc!', 'danger');
        return;
    }
    
    if (formData.gia <= 0) {
        showAlert('Giá sản phẩm phải lớn hơn 0!', 'danger');
        return;
    }
    
    if (formData.soLuong < 0) {
        showAlert('Số lượng không được âm!', 'danger');
        return;
    }
    
    if (editingProductId) {
        // Cập nhật sản phẩm
        const productIndex = adminProducts.findIndex(p => p.id === editingProductId);
        if (productIndex !== -1) {
            adminProducts[productIndex] = {
                ...adminProducts[productIndex],
                ...formData
            };
            showAlert('Cập nhật sản phẩm thành công!', 'success');
        }
    } else {
        // Thêm sản phẩm mới
        const newProduct = {
            id: Date.now(),
            ...formData,
            trangThai: 'active',
            ngayTao: new Date().toLocaleDateString('vi-VN')
        };
        
        adminProducts.push(newProduct);
        showAlert('Thêm sản phẩm mới thành công!', 'success');
    }
    
    // Cập nhật dữ liệu
    filteredProducts = [...adminProducts];
    saveAdminData();
    displayProducts();
    updateCategoryCount();
    closeProductModal();
});

// TÌM KIẾM VÀ LỌC SẢN PHẨM 
function searchProducts() {
    const keyword = document.getElementById('searchProduct').value.toLowerCase().trim();
    filterProducts();
}

function filterProducts() {
    const keyword = document.getElementById('searchProduct').value.toLowerCase().trim();
    const category = document.getElementById('filterCategory').value;
    
    filteredProducts = adminProducts.filter(product => {
        const matchKeyword = !keyword || 
            product.ten.toLowerCase().includes(keyword) ||
            product.moTa.toLowerCase().includes(keyword);
        
        const matchCategory = !category || product.danhMuc === category;
        
        return matchKeyword && matchCategory;
    });
    
    currentProductsPage = 1;
    displayProducts();
}

// UPLOAD HÌNH ẢNH 
function previewImage(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

//  UTILITY FUNCTIONS 
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
}

function getCategoryName(code) {
    const category = adminCategories.find(cat => cat.code === code);
    return category ? category.name : code;
}

function getStatusClass(status) {
    const statusMap = {
        'Đang xử lý': 'warning',
        'Đã xác nhận': 'info',
        'Đang giao': 'primary',
        'Đã giao': 'success',
        'Đã hủy': 'danger'
    };
    return statusMap[status] || 'secondary';
}

function updateCategoryCount() {
    adminCategories.forEach(category => {
        category.count = adminProducts.filter(product => product.danhMuc === category.code).length;
    });
}

function updateProductDropdowns() {
    // Cập nhật dropdown sản phẩm trong modal khuyến mãi
    const promotionProductSelect = document.getElementById('promotionProduct');
    if (promotionProductSelect) {
        promotionProductSelect.innerHTML = '<option value="">Chọn sản phẩm</option>' +
            adminProducts.map(product => 
                `<option value="${product.id}">${product.ten}</option>`
            ).join('');
    }
}

function showAlert(message, type) {
    const alertClass = {
        'success': 'admin-alert success',
        'danger': 'admin-alert danger',
        'warning': 'admin-alert warning',
        'info': 'admin-alert info'
    };
    
    const alert = document.createElement('div');
    alert.className = alertClass[type] || 'admin-alert info';
    alert.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'danger' ? 'exclamation-triangle' : 'info-circle'}"></i>
        ${message}
    `;
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.zIndex = '9999';
    alert.style.minWidth = '300px';
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// SIDEBAR TOGGLE 
function toggleSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const main = document.getElementById('adminMain');
    
    sidebar.classList.toggle('collapsed');
    main.classList.toggle('expanded');
}

//  ===================================================ĐĂNG XUẤT ADMIN 
function logoutAdmin() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        localStorage.removeItem('adminUser');
        window.location.href = 'index.html';
    }
}

// =============================================== QUẢN LÝ ĐƠN HÀNG (CƠ BẢN) 
function loadOrders() {
    displayOrders();
}

function displayOrders() {
    const tbody = document.getElementById('ordersTable');
    tbody.innerHTML = adminOrders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.khachHang}</td>
            <td>${order.sanPham}</td>
            <td>${formatCurrency(order.tongTien)}</td>
            <td><span class="badge badge-${getStatusClass(order.trangThai)}">${order.trangThai}</span></td>
            <td>${order.ngayDat}</td>
            <td>
                <button class="btn-admin btn-info btn-sm" onclick="viewOrderDetail(${order.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <select class="form-control" style="width: auto; display: inline-block;" onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="Đang xử lý" ${order.trangThai === 'Đang xử lý' ? 'selected' : ''}>Đang xử lý</option>
                    <option value="Đã xác nhận" ${order.trangThai === 'Đã xác nhận' ? 'selected' : ''}>Đã xác nhận</option>
                    <option value="Đang giao" ${order.trangThai === 'Đang giao' ? 'selected' : ''}>Đang giao</option>
                    <option value="Đã giao" ${order.trangThai === 'Đã giao' ? 'selected' : ''}>Đã giao</option>
                    <option value="Đã hủy" ${order.trangThai === 'Đã hủy' ? 'selected' : ''}>Đã hủy</option>
                </select>
            </td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const order = adminOrders.find(o => o.id === orderId);
    if (order) {
        order.trangThai = newStatus;
        saveAdminData();
        showAlert('Cập nhật trạng thái đơn hàng thành công!', 'success');
        loadDashboard(); // Cập nhật dashboard
    }
}

function viewOrderDetail(orderId) {
    const order = adminOrders.find(o => o.id === orderId);
    if (order) {
        document.getElementById('orderDetailContent').innerHTML = `
            <div>
                <h5>Đơn hàng #${order.id}</h5>
                <p><strong>Khách hàng:</strong> ${order.khachHang}</p>
                <p><strong>Sản phẩm:</strong> ${order.sanPham}</p>
                <p><strong>Số lượng:</strong> ${order.soLuong}</p>
                <p><strong>Tổng tiền:</strong> ${formatCurrency(order.tongTien)}</p>
                <p><strong>Trạng thái:</strong> <span class="badge badge-${getStatusClass(order.trangThai)}">${order.trangThai}</span></p>
                <p><strong>Ngày đặt:</strong> ${order.ngayDat}</p>
            </div>
        `;
        document.getElementById('orderDetailModal').classList.add('show');
    }
}

function closeOrderDetailModal() {
    document.getElementById('orderDetailModal').classList.remove('show');
}

// ====================================================================QUẢN LÝ KHUYẾN MÃI (CƠ BẢN) ===
function loadPromotions() {
    displayPromotions();
}

function displayPromotions() {
    const tbody = document.getElementById('promotionsTable');
    tbody.innerHTML = adminPromotions.map(promotion => `
        <tr>
            <td>${promotion.ten}</td>
            <td>${getProductName(promotion.sanPhamId)}</td>
            <td>${promotion.phanTramGiam}%</td>
            <td>${promotion.ngayBatDau}</td>
            <td>${promotion.ngayKetThuc}</td>
            <td><span class="badge badge-${promotion.trangThai === 'active' ? 'success' : 'danger'}">${promotion.trangThai === 'active' ? 'Đang hoạt động' : 'Đã kết thúc'}</span></td>
            <td>
                <button class="btn-admin btn-warning btn-sm" onclick="editPromotion(${promotion.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-admin btn-danger btn-sm" onclick="deletePromotion(${promotion.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showAddPromotionModal() {
    document.getElementById('promotionModalTitle').textContent = 'Thêm khuyến mãi mới';
    document.getElementById('promotionForm').reset();
    document.getElementById('promotionId').value = '';
    document.getElementById('promotionModal').classList.add('show');
}

function closePromotionModal() {
    document.getElementById('promotionModal').classList.remove('show');
}

function editPromotion(id) {
    const promotion = adminPromotions.find(p => p.id === id);
    if (!promotion) return;
    
    document.getElementById('promotionModalTitle').textContent = 'Sửa khuyến mãi';
    document.getElementById('promotionId').value = promotion.id;
    document.getElementById('promotionName').value = promotion.ten;
    document.getElementById('promotionProduct').value = promotion.sanPhamId;
    document.getElementById('promotionDiscount').value = promotion.phanTramGiam;
    document.getElementById('promotionQuantity').value = promotion.soLuong || '';
    document.getElementById('promotionStartDate').value = promotion.ngayBatDau;
    document.getElementById('promotionEndDate').value = promotion.ngayKetThuc;
    document.getElementById('promotionDescription').value = promotion.moTa || '';
    
    document.getElementById('promotionModal').classList.add('show');
}

function deletePromotion(id) {
    if (confirm('Bạn có chắc muốn xóa khuyến mãi này?')) {
        adminPromotions = adminPromotions.filter(p => p.id !== id);
        saveAdminData();
        displayPromotions();
        showAlert('Đã xóa khuyến mãi thành công!', 'success');
    }
}

// ========================================================================== XỬ LÝ FORM KHUYẾN MÃI ===
document.getElementById('promotionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const promotionId = document.getElementById('promotionId').value;
    const formData = {
        ten: document.getElementById('promotionName').value.trim(),
        sanPhamId: parseInt(document.getElementById('promotionProduct').value),
        phanTramGiam: parseInt(document.getElementById('promotionDiscount').value),
        soLuong: parseInt(document.getElementById('promotionQuantity').value) || null,
        ngayBatDau: document.getElementById('promotionStartDate').value,
        ngayKetThuc: document.getElementById('promotionEndDate').value,
        moTa: document.getElementById('promotionDescription').value.trim()
    };
    
    // Validation
    if (!formData.ten || !formData.sanPhamId || !formData.phanTramGiam || !formData.ngayBatDau || !formData.ngayKetThuc) {
        showAlert('Vui lòng điền đầy đủ thông tin bắt buộc!', 'danger');
        return;
    }
    
    if (formData.phanTramGiam < 1 || formData.phanTramGiam > 100) {
        showAlert('Phần trăm giảm phải từ 1% đến 100%!', 'danger');
        return;
    }
    
    if (new Date(formData.ngayBatDau) >= new Date(formData.ngayKetThuc)) {
        showAlert('Ngày kết thúc phải sau ngày bắt đầu!', 'danger');
        return;
    }
    
    if (promotionId) {
        // Cập nhật khuyến mãi
        const promoIndex = adminPromotions.findIndex(p => p.id === parseInt(promotionId));
        if (promoIndex !== -1) {
            adminPromotions[promoIndex] = {
                ...adminPromotions[promoIndex],
                ...formData
            };
            showAlert('Cập nhật khuyến mãi thành công!', 'success');
        }
    } else {
        // Thêm khuyến mãi mới
        const newPromotion = {
            id: Date.now(),
            ...formData,
            trangThai: 'active',
            ngayTao: new Date().toLocaleDateString('vi-VN')
        };
        
        adminPromotions.push(newPromotion);
        showAlert('Thêm khuyến mãi mới thành công!', 'success');
    }
    
    saveAdminData();
    displayPromotions();
    closePromotionModal();
});

// ================================================================ QUẢN LÝ DANH MỤC ===
function loadCategories() {
    displayCategories();
}

function displayCategories() {
    const tbody = document.getElementById('categoriesTable');
    tbody.innerHTML = adminCategories.map(category => `
        <tr>
            <td>${category.name}</td>
            <td><code>${category.code}</code></td>
            <td>${category.count}</td>
            <td><span class="badge badge-${category.status === 'active' ? 'success' : 'danger'}">${category.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}</span></td>
            <td>
                <button class="btn-admin btn-warning btn-sm" onclick="editCategory(${category.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-admin btn-danger btn-sm" onclick="deleteCategory(${category.id})" ${category.count > 0 ? 'disabled' : ''}>
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showAddCategoryModal() {
    document.getElementById('categoryModalTitle').textContent = 'Thêm danh mục mới';
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryId').value = '';
    document.getElementById('categoryModal').classList.add('show');
}

function closeCategoryModal() {
    document.getElementById('categoryModal').classList.remove('show');
}

function editCategory(id) {
    const category = adminCategories.find(c => c.id === id);
    if (!category) return;
    
    document.getElementById('categoryModalTitle').textContent = 'Sửa danh mục';
    document.getElementById('categoryId').value = category.id;
    document.getElementById('categoryName').value = category.name;
    document.getElementById('categoryCode').value = category.code;
    document.getElementById('categoryDescription').value = category.description || '';
    
    document.getElementById('categoryModal').classList.add('show');
}

function deleteCategory(id) {
    const category = adminCategories.find(c => c.id === id);
    if (!category) return;
    
    if (category.count > 0) {
        showAlert('Không thể xóa danh mục có sản phẩm!', 'danger');
        return;
    }
    
    if (confirm(`Bạn có chắc muốn xóa danh mục "${category.name}"?`)) {
        adminCategories = adminCategories.filter(c => c.id !== id);
        saveAdminData();
        displayCategories();
        showAlert('Đã xóa danh mục thành công!', 'success');
    }
}

// ================================================================================== XỬ LÝ FORM DANH MỤC ===
document.getElementById('categoryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const categoryId = document.getElementById('categoryId').value;
    const formData = {
        name: document.getElementById('categoryName').value.trim(),
        code: document.getElementById('categoryCode').value.trim().toLowerCase(),
        description: document.getElementById('categoryDescription').value.trim()
    };
    
    // Validation
    if (!formData.name || !formData.code) {
        showAlert('Vui lòng điền đầy đủ tên và mã danh mục!', 'danger');
        return;
    }
    
    // Kiểm tra mã danh mục trùng
    const existingCategory = adminCategories.find(c => c.code === formData.code && c.id !== parseInt(categoryId));
    if (existingCategory) {
        showAlert('Mã danh mục đã tồn tại!', 'danger');
        return;
    }
    
    if (categoryId) {
        // Cập nhật danh mục
        const catIndex = adminCategories.findIndex(c => c.id === parseInt(categoryId));
        if (catIndex !== -1) {
            adminCategories[catIndex] = {
                ...adminCategories[catIndex],
                ...formData
            };
            showAlert('Cập nhật danh mục thành công!', 'success');
        }
    } else {
        // Thêm danh mục mới
        const newCategory = {
            id: Date.now(),
            ...formData,
            count: 0,
            status: 'active'
        };
        
        adminCategories.push(newCategory);
        showAlert('Thêm danh mục mới thành công!', 'success');
    }
    
    saveAdminData();
    displayCategories();
    closeCategoryModal();
});

// ========================================================================= LỌC ĐƠN HÀNG ===
function filterOrders() {
    const statusFilter = document.getElementById('filterOrderStatus').value;
    // Implementation for filtering orders
    displayOrders();
}

// === UTILITY FUNCTIONS ===
function getProductName(productId) {
    const product = adminProducts.find(p => p.id === productId);
    return product ? product.ten : 'Sản phẩm không tồn tại';
}

// === DRAG & DROP HÌNH ẢNH ===
document.addEventListener('DOMContentLoaded', function() {
    const imageUpload = document.querySelector('.image-upload');
    if (imageUpload) {
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            imageUpload.addEventListener(eventName, preventDefaults, false);
            document.body.addEventListener(eventName, preventDefaults, false);
        });

        // Highlight drop area when item is dragged over it
        ['dragenter', 'dragover'].forEach(eventName => {
            imageUpload.addEventListener(eventName, highlight, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            imageUpload.addEventListener(eventName, unhighlight, false);
        });

        // Handle dropped files
        imageUpload.addEventListener('drop', handleDrop, false);
    }
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function highlight(e) {
    e.target.closest('.image-upload').classList.add('dragover');
}

function unhighlight(e) {
    e.target.closest('.image-upload').classList.remove('dragover');
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const preview = document.getElementById('imagePreview');
                preview.src = e.target.result;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            showAlert('Vui lòng chọn file hình ảnh!', 'danger');
        }
    }
}

// ============================================================================ EXPORT/IMPORT DỮ LIỆU ===
function exportData() {
    const data = {
        products: adminProducts,
        orders: adminOrders,
        promotions: adminPromotions,
        categories: adminCategories,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `nike-admin-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showAlert('Đã xuất dữ liệu thành công!', 'success');
}

function importData(input) {
    const file = input.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (confirm('Bạn có chắc muốn nhập dữ liệu? Dữ liệu hiện tại sẽ bị ghi đè!')) {
                adminProducts = data.products || [];
                adminOrders = data.orders || [];
                adminPromotions = data.promotions || [];
                adminCategories = data.categories || adminCategories;
                
                filteredProducts = [...adminProducts];
                saveAdminData();
                
                // Refresh current view
                const currentSection = document.querySelector('.nav-link.active')?.getAttribute('onclick')?.match(/'(\w+)'/)?.[1] || 'dashboard';
                showSection(currentSection);
                
                showAlert('Nhập dữ liệu thành công!', 'success');
            }
        } catch (error) {
            showAlert('File dữ liệu không hợp lệ!', 'danger');
        }
    };
    reader.readAsText(file);
}

// ============================================================================= THỐNG KÊ NÂNG CAO ===
function generateReport() {
    const totalProducts = adminProducts.length;
    const totalOrders = adminOrders.length;
    const totalRevenue = adminOrders.reduce((sum, order) => sum + order.tongTien, 0);
    const lowStockProducts = adminProducts.filter(p => p.soLuong <= 5);
    
    const report = {
        tongQuan: {
            tongSanPham: totalProducts,
            tongDonHang: totalOrders,
            tongDoanhThu: totalRevenue,
            sanPhamSapHet: lowStockProducts.length
        },
        sanPhamBanChay: adminProducts
            .sort((a, b) => b.soLuongBan || 0 - a.soLuongBan || 0)
            .slice(0, 5),
        danhMucPhoBien: adminCategories
            .map(cat => ({
                ...cat,
                doanhThu: adminProducts
                    .filter(p => p.danhMuc === cat.code)
                    .reduce((sum, p) => sum + (p.gia * (p.soLuongBan || 0)), 0)
            }))
            .sort((a, b) => b.doanhThu - a.doanhThu)
    };
    
    console.log('Báo cáo thống kê:', report);
    showAlert('Đã tạo báo cáo thống kê! Kiểm tra Console để xem chi tiết.', 'info');
    
    return report;
}

// ===================================================================================NOTIFICATION SYSTEM ===
function checkLowStock() {
    const lowStockProducts = adminProducts.filter(p => p.soLuong <= 5 && p.soLuong > 0);
    const outOfStockProducts = adminProducts.filter(p => p.soLuong === 0);
    
    if (lowStockProducts.length > 0) {
        showAlert(`Cảnh báo: Có ${lowStockProducts.length} sản phẩm sắp hết hàng!`, 'warning');
    }
    
    if (outOfStockProducts.length > 0) {
        showAlert(`Cảnh báo: Có ${outOfStockProducts.length} sản phẩm đã hết hàng!`, 'danger');
    }
}

// =========================================================== AUTO SAVE ===
setInterval(() => {
    saveAdminData();
}, 30000); // Auto save every 30 seconds

// === KEYBOARD SHORTCUTS ===
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S để lưu
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveAdminData();
        showAlert('Đã lưu dữ liệu!', 'success');
    }
    
    // Esc để đóng modal
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.admin-modal.show');
        openModals.forEach(modal => {
            modal.classList.remove('show');
        });
    }
});

// ==================================================================== INITIALIZATION CHECK ===
console.log('Nike Admin Product Management System loaded successfully!');

// ================================================================= FINAL DATA SYNC ===
window.addEventListener('beforeunload', function() {
    saveAdminData();
});