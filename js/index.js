// Câu 1:
document.querySelector("#cau1").onsubmit = function (event) {
  event.preventDefault();
  //Input:
  let luongMotNgay = +document.querySelector("#L1N").value;
  let soNgayLam = +document.querySelector("#SNL").value;
  //Output:
  let tienLuongNhanVien = 0;
  //Process:
  tienLuongNhanVien = luongMotNgay * soNgayLam;
  let strHTML = `<div class="alert alert-primary text-center p-3 my-2 fs-3 fw-bold">${tienLuongNhanVien.toLocaleString(
    "vi-VN"
  )} đồng</div>`;
  document.querySelector("#KQ1").innerHTML = strHTML;
  document.querySelector("#L1N").value = "";
  document.querySelector("#SNL").value = "";
};

// Câu 2
document.querySelector("#cau2").onsubmit = function (event) {
  event.preventDefault();
  //Input:
  let So1 = +document.querySelector("#S1").value;
  let So2 = +document.querySelector("#S2").value;
  let So3 = +document.querySelector("#S3").value;
  let So4 = +document.querySelector("#S4").value;
  let So5 = +document.querySelector("#S5").value;
  //Output:
  let avg = (So1 + So2 + So3 + So4 + So5) / 5;
  let strHTML = `<div class="alert alert-primary text-center p-3 my-2">${avg.toFixed(
    2
  )}</div>`;
  document.querySelector("#KQ2").innerHTML = strHTML;
  document.querySelector("#S1").value = "";
  document.querySelector("#S2").value = "";
  document.querySelector("#S3").value = "";
  document.querySelector("#S4").value = "";
  document.querySelector("#S5").value = "";
};

// Câu 3
document.querySelector("#cau3").onsubmit = function (event) {
  event.preventDefault();
  //Input:
  let dollar = +document.querySelector("#Dollar").value;
  //Output:
  let tienViet = 0;
  tienViet = dollar * 23500;
  let strHTML = `<div class="alert alert-primary text-center p-3 my-2">${tienViet.toLocaleString(
    "vi-VN"
  )} đồng</div>`;
  document.querySelector("#KQ3").innerHTML = strHTML;
  document.querySelector("#Dollar").value = "";
};

// Câu 4
document.querySelector("#cau4").onsubmit = function (event) {
  event.preventDefault();
  //Input:
  let CD = +document.querySelector("#CD").value;
  let CR = +document.querySelector("#CR").value;
  //Output:
  let CV = (CD + CR) * 2;
  let DT = CD * CR;
  let strHTML = `<div class="alert alert-primary text-center p-3 my-2"> Chu Vi = ${CV} và Diện tích = Diện tích = ${DT}</div>`;
  document.querySelector("#KQ4").innerHTML = strHTML;
  document.querySelector("#CD").value = "";
  document.querySelector("#CR").value = "";
};

// Câu 5: Tính tổng 2 ký số
document.querySelector("#cau5").onsubmit = function (event) {
  event.preventDefault();

  // Input:
  let so = +document.querySelector("#So2ChuSo").value;

  // Kiểm tra hợp lệ
  if (so < 10 || so > 99) {
    document.querySelector(
      "#KQ5"
    ).innerHTML = `<div class="alert alert-danger text text-center p-3 my-2">Vui lòng nhập số có đúng 2 chữ số!</div>`;
    return;
  }

  // Xử lý:
  let hangDV = so % 10; // lấy hàng đơn vị
  let hangChuc = Math.floor(so / 10); // lấy hàng chục
  let tong = hangChuc + hangDV;

  // Output:
  let strHTML = `
    <div class="alert alert-primary p-3 my-2 fs-4">
      Tổng = ${hangChuc} + ${hangDV} = <b>${tong}</b>
    </div>
  `;
  document.querySelector("#KQ5").innerHTML = strHTML;

  // Reset input
  document.querySelector("#So2ChuSo").value = "";
};
