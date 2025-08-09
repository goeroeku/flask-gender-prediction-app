// Menunggu hingga seluruh konten halaman HTML dimuat sebelum menjalankan script
document.addEventListener("DOMContentLoaded", () => {
  // Mengambil elemen-elemen penting dari halaman
  const form = document.getElementById("prediction-form");
  const predictBtn = document.getElementById("predict-btn");
  const btnText = document.querySelector(".btn-text");
  const resultCard = document.getElementById("result-card");
  const resultContent = document.getElementById("result-content");

  // Menambahkan event listener saat form di-submit
  form.addEventListener("submit", async (event) => {
    // Mencegah halaman me-refresh (perilaku default form)
    event.preventDefault();

    // --- 1. Mengubah tampilan tombol menjadi mode loading ---
    predictBtn.classList.add("loading");
    predictBtn.disabled = true;

    // --- 2. Mengumpulkan data dari form ---
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Mengubah tipe data numerik dari string menjadi angka
    data["Usia Ibu (Tahun)"] = parseInt(data["Usia Ibu (Tahun)"]);
    data["DJJ (bpm)"] = parseInt(data["DJJ (bpm)"]);

    try {
      // --- 3. Mengirim data ke server Flask menggunakan Fetch API ---
      const response = await fetch("/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      // --- 4. Menampilkan hasil ---
      displayResult(result);
    } catch (error) {
      // Menampilkan pesan error jika terjadi masalah jaringan
      console.error("Error:", error);
      resultContent.innerHTML = `<p style="color:red;">Terjadi kesalahan saat menghubungi server.</p>`;
      resultCard.classList.add("show");
    } finally {
      // --- 5. Mengembalikan tombol ke keadaan normal ---
      predictBtn.classList.remove("loading");
      predictBtn.disabled = false;
    }
  });

  // Fungsi untuk menampilkan hasil prediksi di halaman
  function displayResult(result) {
    if (result.error) {
      resultContent.innerHTML = `<p style="color:red;">${result.error}</p>`;
    } else {
      const gender = result.prediction;
      const confidence = result.confidence;
      const iconPath =
        gender === "Laki-laki"
          ? "static/images/male.png"
          : "static/images/female.png";

      // Menghapus kelas warna sebelumnya
      resultCard.classList.remove("result-male", "result-female");

      // Menambahkan kelas warna sesuai hasil
      if (gender === "Laki-laki") {
        resultCard.classList.add("result-male");
      } else {
        resultCard.classList.add("result-female");
      }

      // Membangun HTML untuk konten hasil
      resultContent.innerHTML = `
                <img src="${iconPath}" alt="${gender} icon" width="80">
                <p id="result-text">${gender}</p>
                <p id="confidence-text">Tingkat Keyakinan: ${confidence}</p>
            `;
    }

    // Menampilkan kartu hasil dengan animasi
    resultCard.classList.add("show");
  }
});
