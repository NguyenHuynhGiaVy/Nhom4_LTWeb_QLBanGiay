document.addEventListener('DOMContentLoaded', function () {
    // Khởi tạo AOS animation
    AOS.init({
        duration: 1000,
        once: true
    });

    initColorOptions();
    initQuantityValidation();
    initSizeOptions();

    console.log('Website Nike Store đã được khởi tạo thành công!');
});

//  TẠO SAO ĐÁNH GIÁ 
function taoSaoDanhGia(diem) {
    let saoHtml = '';
    const saoDay = Math.floor(diem);
    const saoNua = diem - saoDay >= 0.5;

    for (let i = 0; i < saoDay; i++) {
        saoHtml += '<i class="fas fa-star"></i>';
    }

    if (saoNua) {
        saoHtml += '<i class="fas fa-star-half-alt"></i>';
    }

    const saoTrong = 5 - saoDay - (saoNua ? 1 : 0);
    for (let i = 0; i < saoTrong; i++) {
        saoHtml += '<i class="far fa-star"></i>';
    }

    return saoHtml;
}


//tìm kiếm sp
function timKiemSanPham() {
    const tuKhoa = document.getElementById('o-tim-kiem').value.toLowerCase().trim();

    if (tuKhoa === '') {
        sanPhamHienThi = [...duLieuSanPham];
    } else {
        sanPhamHienThi = duLieuSanPham.filter(sanPham =>
            sanPham.ten.toLowerCase().includes(tuKhoa) ||
            sanPham.moTa.toLowerCase().includes(tuKhoa) ||
            sanPham.danhMuc.toLowerCase().includes(tuKhoa)
        );
    }

    trangHienTai = 1;
    hienThiSanPham();

    // Hiển thị thông báo kết quả
    const soKetQua = sanPhamHienThi.length;
    if (soKetQua === 0) {
        hienThiThongBao('Không tìm thấy sản phẩm nào!', 'warning');
    } else {
        hienThiThongBao(`Tìm thấy ${soKetQua} sản phẩm!`, 'success');
    }
}

//màu
function initColorOptions() {
    const colorButtons = document.querySelectorAll('.color-option');
    const colorInput = document.getElementById('selectedColor');

    if (!colorButtons.length || !colorInput) return;

    colorButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            colorButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            colorInput.value = this.dataset.value;
        });
    });
}

//kích cỡ
function initSizeOptions() {
    const sizeButtons = document.querySelectorAll('.size-option');
    const sizeInput = document.getElementById('selectedSize');

    if (!sizeButtons.length || !sizeInput) return;

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            sizeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            sizeInput.value = this.dataset.value;
        });
    });
}

//Kiểm tra số lượng tồn kho để lúc bấm tăng/giảm số luonwgjt trong details
function initQuantityValidation() {
    const input = document.getElementById('quantityInput');
    const tonKhoEl = document.getElementById('tonKho');
    const error = document.getElementById('quantityError');

    if (!input || !tonKhoEl || !error) return;

    const max = parseInt(tonKhoEl.innerText);

    input.addEventListener('input', function () {
        let value = parseInt(this.value);

        if (value > max) {
            this.value = max;
            error.classList.remove('d-none');
        }
        else if (value < 1 || isNaN(value)) {
            this.value = 1;
            error.classList.add('d-none');
        }
        else {
            error.classList.add('d-none');
        }
    });
}
