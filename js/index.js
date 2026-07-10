// Bài 2: Tính giá trị trung bình của 5 số thực
document.getElementById("btn-tinh-tb").onclick = function () {
  var so1 = Number(document.getElementById("so1").value);
  var so2 = Number(document.getElementById("so2").value);
  var so3 = Number(document.getElementById("so3").value);
  var so4 = Number(document.getElementById("so4").value);
  var so5 = Number(document.getElementById("so5").value);

  var tong = so1 + so2 + so3 + so4 + so5;
  var trungBinh = tong / 5;

  document.getElementById("ket-qua-tb").innerText = trungBinh;
};

// Bài 3: Quy đổi tiền USD sang VND
document.getElementById("btn-quy-doi").onclick = function () {
  var usd = Number(document.getElementById("usd").value);
  var tyGia = 23500;

  var vnd = usd * tyGia;

  document.getElementById("ket-qua-quy-doi").innerText = vnd;
};
