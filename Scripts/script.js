
// DỮ LIỆU SẢN PHẨM MẪU 
const duLieuSanPham = [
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
        soLuong: 50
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
        soLuong: 30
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
        soLuong: 25
    },
    {
        id: 4,
        ten: "Nike Dunk Low",
        gia: 2800000,
        hinhAnh: "images/giày 4.avif",
        danhMuc: "lifestyle",
        moTa: "Phong cách street wear với thiết kế năng động",
        danhGia: 4.3,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Trắng", "Xanh", "Đen"],
        soLuong: 40
    },
    {
        id: 5,
        ten: "Nike Air Force 1",
        gia: 2300000,
        hinhAnh: "images/giày 5.avif",
        danhMuc: "lifestyle",
        moTa: "Biểu tượng của Nike với thiết kế bất hủ",
        danhGia: 4.7,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Trắng", "Đen"],
        soLuong: 60
    },
    {
        id: 6,
        ten: "Nike Zoom Freak",
        gia: 3800000,
        hinhAnh: "images/giày 6.avif",
        danhMuc: "bong-ro",
        moTa: "Giày bóng rổ chuyên nghiệp với độ bám cao",
        danhGia: 4.6,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Xanh", "Đen", "Vàng"],
        soLuong: 20
    },
     {
        id: 7,
        ten: "Nike Tatum 3 PF",
        gia: 2200000,
        hinhAnh: "images/giày 7.avif",
        danhMuc: "bong-ro",
        moTa: "Bám chắc, hỗ trợ tốt khi thi đấu",
        danhGia: 4.6,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Xanh", "Đỏ", "Vàng"],
        soLuong: 40
    },
         {
        id: 8,
        ten: "Zion 4 PF",
        gia: 1000000,
        hinhAnh: "images/giày 8.avif",
        danhMuc: "the-thao",
        moTa: "Êm chân, bám sân cực tốt",
        danhGia: 4.6,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Xanh", "Đỏ", "Trắng"],
        soLuong: 30
    },
    {
        id: 9,
        ten: "Air Jordan 1 Low",
        gia: 800000,
        hinhAnh: "images/giày 9.avif",
        danhMuc: "the-thao",
        moTa: "Linh hoạt, kiểm soát tốt khi di chuyển",
        danhGia: 4.6,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Đen", "Vàng", "Trắng"],
        soLuong: 10
    },
    {
        id: 10,
        ten: "Nike Luka 4 PF",
        gia: 1800000,
        hinhAnh: "images/giày 10.avif",
        danhMuc: "the-thao",
        moTa: "Thiết kế cổ thấp, phong cách cổ điển",
        danhGia: 4.6,
        kichCo: [38, 39, 40, 41, 42, 43],
        mauSac: ["Xanh", "Đỏ", "Trắng"],
        soLuong: 4
    }
    

];

// BIẾN TOÀN CỤC 
let gioHang = [];
let sanPhamHienThi = [...duLieuSanPham];
let trangHienTai = 1;
let sanPhamMoiTrang = 6;
let slideHienTai = 0;
let nguoiDungDangNhap = null;
let cheDoToi = false;

// KHỞI TẠO WEBSITE 
document.addEventListener('DOMContentLoaded', function() {
    // Khởi tạo AOS animation
    AOS.init({
        duration: 1000,
        once: true
    });

    // Tải dữ liệu từ localStorage
    taiDuLieuTuLocalStorage();
        
    // Khởi động slideshow
    batDauSlideshow();
    
    // Thiết lập sự kiện scroll
    thietLapSuKienScroll();
    
    // Cập nhật giao diện giỏ hàng
    capNhatGioHang();
    console.log('Website Nike Store đã được khởi tạo thành công!');
});


// ĐỊNH DẠNG TIỀN 
function dinhdangTien(gia) {
    return gia.toLocaleString('vi-VN') + ' VNĐ';
}

// THÊM VÀO GIỎ HÀNG 
function themVaoGioHang(idSanPham) {
    const sanPham = duLieuSanPham.find(sp => sp.id === idSanPham);
    
    if (!sanPham) {
        hienThiThongBao('Không tìm thấy sản phẩm!', 'error');
        return;
    }
    
    // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
    const sanPhamTrongGio = gioHang.find(item => item.id === idSanPham);
    
    if (sanPhamTrongGio) {
        if (sanPhamTrongGio.soLuong < sanPham.soLuong) {
            sanPhamTrongGio.soLuong++;
            hienThiThongBao(`Đã tăng số lượng ${sanPham.ten}!`, 'success');
        } else {
            hienThiThongBao('Số lượng sản phẩm không đủ!', 'warning');
            return;
        }
    } else {
        gioHang.push({
            ...sanPham,
            soLuong: 1
        });
        hienThiThongBao(`Đã thêm ${sanPham.ten} vào giỏ hàng!`, 'success');
    }
    
    capNhatGioHang();
    luuDuLieuVaoLocalStorage();
    
    // Hiệu ứng animation cho nút giỏ hàng
    const nutGioHang = document.getElementById('nut-gio-hang');
    nutGioHang.classList.add('animate__animated', 'animate__bounce');
    setTimeout(() => {
        nutGioHang.classList.remove('animate__animated', 'animate__bounce');
    }, 1000);
}

// CẬP NHẬT GIỎ HÀNG 
function capNhatGioHang() {
    const soLuongSpan = document.getElementById('so-luong-gio-hang');
    const noiDung = document.getElementById('noi-dung-gio-hang');
    const tongTien = document.getElementById('tong-tien-gio-hang');
    
    // Cập nhật số lượng
    const tongSoLuong = gioHang.reduce((tong, item) => tong + item.soLuong, 0);
    soLuongSpan.textContent = tongSoLuong;
    
    // Cập nhật nội dung giỏ hàng
    if (gioHang.length === 0) {
        noiDung.innerHTML = `
            <div class="text-center p-4">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <p class="text-muted">Giỏ hàng của bạn đang trống</p>
            </div>
        `;
    } else {
        noiDung.innerHTML = gioHang.map(item => `
            <div class="cart-item" id="item-gio-hang-${item.id}">
                <img src="${item.hinhAnh}" alt="${item.ten}">
                <div class="flex-grow-1">
                    <h6 class="mb-1">${item.ten}</h6>
                    <small class="text-muted">${dinhdangTien(item.gia)}</small>
                    <div class="d-flex align-items-center mt-2">
                        <button class="btn btn-sm btn-outline-secondary" onclick="giamSoLuong(${item.id})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2 fw-bold">${item.soLuong}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="tangSoLuong(${item.id})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger ms-2" onclick="xoaKhoiGioHang(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Cập nhật tổng tiền
    const tongGia = gioHang.reduce((tong, item) => tong + (item.gia * item.soLuong), 0);
    tongTien.textContent = dinhdangTien(tongGia);
}
//  SLIDESHOW 
function batDauSlideshow() {
    const slides = document.querySelectorAll('.slide');
    
    if (slides.length === 0) return;
    
    // Tự động chuyển slide
    setInterval(() => {
        chuyenSlide(1);
    }, 5000);
}

function chuyenSlide(huong) {
    const slides = document.querySelectorAll('.slide');
    
    if (slides.length === 0) return;
    
    slides[slideHienTai].classList.remove('active');
    
    slideHienTai += huong;
    
    if (slideHienTai >= slides.length) {
        slideHienTai = 0;
    } else if (slideHienTai < 0) {
        slideHienTai = slides.length - 1;
    }
    
    slides[slideHienTai].classList.add('active');
}

// CHỨC NĂNG ĐĂNG NHẬP/ĐĂNG KÝ 
function xuLyDangNhap(event) {
    event.preventDefault();
    
    const email = document.getElementById('email-dang-nhap').value;
    const matKhau = document.getElementById('mat-khau-dang-nhap').value;
    
    // Validation cơ bản
    if (!kiemTraEmail(email)) {
        hienThiThongBao('Email không hợp lệ!', 'error');
        return;
    }
    
    if (matKhau.length < 6) {
        hienThiThongBao('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
        return;
    }
    
    // Giả lập đăng nhập thành công
    nguoiDungDangNhap = {
        email: email,
        hoTen: 'Người dùng Nike'
    };
    
    // Cập nhật giao diện
    capNhatGiaoDienDangNhap();
    
    // Đóng modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('modal-dang-nhap'));
    modal.hide();
    
    hienThiThongBao('Đăng nhập thành công!', 'success');
    luuDuLieuVaoLocalStorage();
}

function xuLyDangKy(event) {
    event.preventDefault();
    
    const hoTen = document.getElementById('ho-ten-dang-ky').value;
    const email = document.getElementById('email-dang-ky').value;
    const soDienThoai = document.getElementById('so-dien-thoai-dang-ky').value;
    const matKhau = document.getElementById('mat-khau-dang-ky').value;
    const xacNhanMatKhau = document.getElementById('xac-nhan-mat-khau').value;
    
    // Validation
    if (hoTen.length < 2) {
        hienThiThongBao('Họ tên phải có ít nhất 2 ký tự!', 'error');
        return;
    }
    
    if (!kiemTraEmail(email)) {
        hienThiThongBao('Email không hợp lệ!', 'error');
        return;
    }
    
    if (!kiemTraSoDienThoai(soDienThoai)) {
        hienThiThongBao('Số điện thoại không hợp lệ!', 'error');
        return;
    }
    
    if (matKhau.length < 6) {
        hienThiThongBao('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
        return;
    }
    
    if (matKhau !== xacNhanMatKhau) {
        hienThiThongBao('Mật khẩu xác nhận không khớp!', 'error');
        return;
    }
    
    // Giả lập đăng ký thành công
    nguoiDungDangNhap = {
        email: email,
        hoTen: hoTen,
        soDienThoai: soDienThoai
    };
    
    // Cập nhật giao diện
    capNhatGiaoDienDangNhap();
    
    // Đóng modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('modal-dang-nhap'));
    modal.hide();
    
    hienThiThongBao('Đăng ký thành công!', 'success');
    luuDuLieuVaoLocalStorage();
}

//  VALIDATION 
function kiemTraEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function kiemTraSoDienThoai(soDienThoai) {
    const regex = /^[0-9]{10,11}$/;
    return regex.test(soDienThoai.replace(/\s/g, ''));
}

// CẬP NHẬT GIAO DIỆN ĐĂNG NHẬP 
function capNhatGiaoDienDangNhap() {
    const nutDangNhap = document.getElementById('nut-dang-nhap');
    
    if (nguoiDungDangNhap) {
        nutDangNhap.innerHTML = `
            <i class="fas fa-user-circle"></i> ${nguoiDungDangNhap.hoTen}
        `;
        nutDangNhap.onclick = dangXuat;
    } else {
        nutDangNhap.innerHTML = `
            <i class="fas fa-user"></i> Đăng Nhập
        `;
        nutDangNhap.onclick = () => {
            const modal = new bootstrap.Modal(document.getElementById('modal-dang-nhap'));
            modal.show();
        };
    }
}

// ĐĂNG XUẤT
function dangXuat() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        nguoiDungDangNhap = null;
        capNhatGiaoDienDangNhap();
        hienThiThongBao('Đã đăng xuất thành công!', 'success');
        luuDuLieuVaoLocalStorage();
    }
}

// THANH TOÁN 
function thanhToan() {
    if (gioHang.length === 0) {
        hienThiThongBao('Giỏ hàng trống!', 'warning');
        return;
    }
    
    if (!nguoiDungDangNhap) {
        hienThiThongBao('Vui lòng đăng nhập để thanh toán!', 'warning');
        return;
    }
    
    // Tạo tóm tắt đơn hàng
    const tomTat = document.getElementById('tom-tat-don-hang');
    const tongTien = gioHang.reduce((tong, item) => tong + (item.gia * item.soLuong), 0);
    
    tomTat.innerHTML = `
        <div class="mb-2">
            <strong>Sản phẩm:</strong>
        </div>
        ${gioHang.map(item => `
            <div class="d-flex justify-content-between mb-1">
                <span>${item.ten} x${item.soLuong}</span>
                <span>${dinhdangTien(item.gia * item.soLuong)}</span>
            </div>
        `).join('')}
        <hr>
        <div class="d-flex justify-content-between mb-2">
            <span>Phí vận chuyển:</span>
            <span class="text-success">Miễn phí</span>
        </div>
        <div class="d-flex justify-content-between">
            <strong>Tổng cộng:</strong>
            <strong class="text-primary">${dinhdangTien(tongTien)}</strong>
        </div>
    `;
    
    // Đóng sidebar giỏ hàng
    dongGioHang();
    
    // Hiển thị modal thanh toán
    const modal = new bootstrap.Modal(document.getElementById('modal-thanh-toan'));
    modal.show();
}

// XỬ LÝ THANH TOÁN 
function xuLyThanhToan(event) {
    event.preventDefault();
    
    const hoTen = document.getElementById('ho-ten-giao-hang').value;
    const soDienThoai = document.getElementById('so-dien-thoai-giao-hang').value;
    const diaChi = document.getElementById('dia-chi-giao-hang').value;
    const phuongThuc = document.querySelector('input[name="phuong-thuc-thanh-toan"]:checked').value;
    
    // Validation
    if (!hoTen || !soDienThoai || !diaChi) {
        hienThiThongBao('Vui lòng điền đầy đủ thông tin giao hàng!', 'error');
        return;
    }
    
    // Tạo đơn hàng
    const donHang = {
        id: Date.now(),
        sanPham: [...gioHang],
        thongTinGiaoHang: {
            hoTen,
            soDienThoai,
            diaChi
        },
        phuongThucThanhToan: phuongThuc,
        tongTien: gioHang.reduce((tong, item) => tong + (item.gia * item.soLuong), 0),
        trangThai: 'Đang xử lý',
        ngayDat: new Date().toLocaleDateString('vi-VN'),
        nguoiDung: nguoiDungDangNhap.email
    };
    
    // Lưu đơn hàng
    let donHangDaLuu = JSON.parse(localStorage.getItem('donHangNike') || '[]');
    donHangDaLuu.push(donHang);
    localStorage.setItem('donHangNike', JSON.stringify(donHangDaLuu));
    
    // Xóa giỏ hàng
    gioHang = [];
    capNhatGioHang();
    luuDuLieuVaoLocalStorage();
    
    // Đóng modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('modal-thanh-toan'));
    modal.hide();
    
    // Hiển thị thông báo thành công
    hienThiThongBaoThanhCong(donHang);
}

// HIỂN THỊ THÔNG BÁO THÀNH CÔNG 
function hienThiThongBaoThanhCong(donHang) {
    const thongBao = `
        <div class="alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-5" 
             style="z-index: 9999; width: 90%; max-width: 500px;">
            <h5><i class="fas fa-check-circle"></i> Đặt hàng thành công!</h5>
            <p class="mb-2"><strong>Mã đơn hàng:</strong> #${donHang.id}</p>
            <p class="mb-2"><strong>Tổng tiền:</strong> ${dinhdangTien(donHang.tongTien)}</p>
            <p class="mb-0">Cảm ơn bạn đã mua hàng tại Nike Store!</p>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', thongBao);
    
    // Tự động ẩn sau 5 giây
    setTimeout(() => {
        const alert = document.querySelector('.alert-success');
        if (alert) {
            alert.remove();
        }
    }, 5000);
}

// CHẾ ĐỘ TỐI 
function chuyenDoiCheDoToi() {
    cheDoToi = !cheDoToi;
    const body = document.body;
    const nutCheDoToi = document.getElementById('nut-che-do-toi');
    
    if (cheDoToi) {
        body.classList.add('che-do-toi');
        nutCheDoToi.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.classList.remove('che-do-toi');
        nutCheDoToi.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    luuDuLieuVaoLocalStorage();
}

function cuonLenDau() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

//SỰ KIỆN SCROLL 
function thietLapSuKienScroll() {
    const navbar = document.getElementById('thanh-dieu-huong-chinh');
    const nutCuonLen = document.getElementById('nut-cuon-len');
    
    window.addEventListener('scroll', function() {
        // Sticky navbar effect
        if (window.scrollY > 100) {
            navbar.classList.add('cuon-xuong');
            nutCuonLen.style.display = 'block';
        } else {
            navbar.classList.remove('cuon-xuong');
            nutCuonLen.style.display = 'none';
        }
    });
}

// ĐÓNG THÔNG BÁO 
function dongThongBao() {
    const thongBao = document.getElementById('thong-bao-khuyen-mai');
    if (thongBao) {
        thongBao.style.display = 'none';
    }
}

// HIỂN THỊ THÔNG BÁO 
function hienThiThongBao(thongDiep, loai = 'info') {
    const mauLoai = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    };
    
    const bieuTuong = {
        'success': 'fas fa-check-circle',
        'error': 'fas fa-exclamation-triangle',
        'warning': 'fas fa-exclamation-circle',
        'info': 'fas fa-info-circle'
    };
    
    const thongBao = document.createElement('div');
    thongBao.className = `alert ${mauLoai[loai]} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
    thongBao.style.zIndex = '9999';
    thongBao.style.minWidth = '300px';
    thongBao.innerHTML = `
        <i class="${bieuTuong[loai]}"></i> ${thongDiep}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(thongBao);
    
    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        if (thongBao.parentNode) {
            thongBao.remove();
        }
    }, 3000);
}

// LƯU/TẢI DỮ LIỆU LOCAL STORAGE
function luuDuLieuVaoLocalStorage() {
    const duLieu = {
        gioHang: gioHang,
        nguoiDungDangNhap: nguoiDungDangNhap,
        cheDoToi: cheDoToi
    };
    localStorage.setItem('nikeStoreData', JSON.stringify(duLieu));
}

function taiDuLieuTuLocalStorage() {
    const duLieuDaLuu = localStorage.getItem('nikeStoreData');
    
    if (duLieuDaLuu) {
        const duLieu = JSON.parse(duLieuDaLuu);
        gioHang = duLieu.gioHang || [];
        nguoiDungDangNhap = duLieu.nguoiDungDangNhap || null;
        cheDoToi = duLieu.cheDoToi || false;
        
        // Cập nhật giao diện
        if (cheDoToi) {
            document.body.classList.add('che-do-toi');
            document.getElementById('nut-che-do-toi').innerHTML = '<i class="fas fa-sun"></i>';
        }
        
        capNhatGiaoDienDangNhap();
    }
}

// ENTER CHO TÌM KIẾM 
document.addEventListener('DOMContentLoaded', function() {
    const oTimKiem = document.getElementById('o-tim-kiem');
    if (oTimKiem) {
        oTimKiem.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                timKiemSanPham();
            }
        });
    }
});

//  LOG KHỞI TẠO 
console.log('Nike Store JavaScript đã được tải thành công!');

///=================================================================
function dangNhapAdmin() {
    // Đóng modal đăng nhập thường
    const modalDangNhap = bootstrap.Modal.getInstance(document.getElementById('modal-dang-nhap'));
    if (modalDangNhap) {
        modalDangNhap.hide();
    }
    
    // Hiển thị modal đăng nhập admin sau một chút delay
    setTimeout(() => {
        const modalAdmin = new bootstrap.Modal(document.getElementById('modal-dang-nhap-admin'));
        modalAdmin.show();
    }, 300);
}

// Xử lý form đăng nhập admin
function xuLyDangNhapAdmin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username-admin').value.trim();
    const password = document.getElementById('password-admin').value.trim();
    
    // Kiểm tra thông tin đăng nhập
    if (username === 'admin' && password === 'admin123') {
        // Lưu thông tin admin vào localStorage
        const adminUser = {
            username: username,
            role: 'administrator',
            loginTime: new Date().toISOString(),
            permissions: ['all']
        };
        
        localStorage.setItem('adminUser', JSON.stringify(adminUser));
        
        // Đóng modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('modal-dang-nhap-admin'));
        modal.hide();
        
        // Hiển thị thông báo thành công với hiệu ứng
        hienThiThongBao('🎉 Đăng nhập admin thành công! Đang chuyển hướng...', 'success');
        
        // Hiệu ứng loading
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang chuyển hướng...';
        submitBtn.disabled = true;
        
        // Chuyển hướng đến trang admin sau 2 giây
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 2000);
        
    } else {
        // Hiển thị lỗi với animation
        const form = document.getElementById('form-admin-login');
        form.classList.add('animate__animated', 'animate__shakeX');
        
        hienThiThongBao(' Tên đăng nhập hoặc mật khẩu không đúng!', 'error');
        
        // Xóa animation sau khi hoàn thành
        setTimeout(() => {
            form.classList.remove('animate__animated', 'animate__shakeX');
        }, 1000);
        
        // Clear password field
        document.getElementById('password-admin').value = '';
        document.getElementById('password-admin').focus();
    }
}

// Auto-fill cho demo (chỉ dùng trong development)
document.addEventListener('DOMContentLoaded', function() {
    // Thêm button quick fill cho demo
    const adminModal = document.getElementById('modal-dang-nhap-admin');
    if (adminModal) {
        const quickFillBtn = document.createElement('button');
        quickFillBtn.type = 'button';
        quickFillBtn.className = 'btn btn-outline-info btn-sm mt-2';
        quickFillBtn.innerHTML = '<i class="fas fa-magic"></i> Auto Fill (Demo)';
        quickFillBtn.onclick = function() {
            document.getElementById('username-admin').value = 'admin';
            document.getElementById('password-admin').value = 'admin123';
        };
        
        const form = document.getElementById('form-admin-login');
        form.appendChild(quickFillBtn);
    }
});

// Kiểm tra session admin khi load trang
function kiemTraSessionAdmin() {
    const adminUser = localStorage.getItem('adminUser');
    if (adminUser) {
        const user = JSON.parse(adminUser);
        const loginTime = new Date(user.loginTime);
        const now = new Date();
        const hoursPassed = (now - loginTime) / (1000 * 60 * 60);
        
        // Session hết hạn sau 24 giờ
        if (hoursPassed > 24) {
            localStorage.removeItem('adminUser');
        } else {
            // Thêm link admin panel vào navbar nếu đã đăng nhập
            themLinkAdminPanel();
        }
    }
}

// Thêm link admin panel vào navbar
function themLinkAdminPanel() {
    const navbar = document.querySelector('.navbar-nav.mx-auto');
    if (navbar && !document.getElementById('link-admin-panel')) {
        const adminLi = document.createElement('li');
        adminLi.className = 'nav-item';
        adminLi.innerHTML = `
            <a class="nav-link text-warning" href="admin.html" id="link-admin-panel">
                <i class="fas fa-user-shield"></i> Admin Panel
            </a>
        `;
        navbar.appendChild(adminLi);
    }
}

// Gọi kiểm tra session khi load trang
document.addEventListener('DOMContentLoaded', kiemTraSessionAdmin);


function chuyenSlide(delta) {
    const slides = document.querySelectorAll('#phan-slideshow .slide');
    const dots = document.querySelectorAll('#phan-slideshow .dot');

    let current = 0;
    slides.forEach((slide, idx) => {
        if (slide.classList.contains('active')) current = idx;
    });

    let next = (current + delta + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === next);
        slide.style.display = idx === next ? 'block' : 'none';
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === next);
    });
}

function chuyenSlideDen(index) {
    const slides = document.querySelectorAll('#phan-slideshow .slide');
    const dots = document.querySelectorAll('#phan-slideshow .dot');

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === index);
        slide.style.display = idx === index ? 'block' : 'none';
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === index);
    });
}