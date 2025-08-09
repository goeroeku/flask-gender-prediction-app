# 👶 Aplikasi Prediktor Jenis Kelamin Bayi

Aplikasi web berbasis Flask yang menggunakan model Neural Network untuk memprediksi jenis kelamin bayi berdasarkan data gejala kehamilan (berdasarkan mitos populer). Proyek ini adalah demonstrasi lengkap dari alur kerja machine learning, mulai dari pembuatan data, analisis, pemodelan, hingga deployment sebagai aplikasi web interaktif.

![Contoh Tampilan Aplikasi](screenshot.png)
_Catatan: Ganti URL gambar di atas dengan screenshot aplikasi Anda sendiri setelah diunggah ke layanan seperti imgbb.com atau lainnya._

---

## ✨ Fitur Utama

- **Form Input Interaktif:** Pengguna dapat memasukkan 6 parameter gejala kehamilan.
- **Prediksi Real-Time:** Menggunakan model Neural Network (Keras/TensorFlow) untuk memberikan prediksi instan.
- **Antarmuka Modern (SPA-like):** Hasil prediksi muncul tanpa perlu me-refresh halaman, memberikan pengalaman pengguna yang mulus.
- **Desain UI/UX 2024/2025:** Menggunakan efek _glassmorphism_, gradien halus, dan tipografi yang bersih.
- **Informatif:** Menampilkan hasil prediksi beserta skor keyakinan (_confidence score_) dari model.

---

## 🛠️ Tumpukan Teknologi

- **Backend:** Flask (Python)
- **Frontend:** HTML, CSS, JavaScript
- **Machine Learning:** TensorFlow/Keras, Scikit-learn
- **Manipulasi Data:** Pandas, NumPy
- **Deployment (Rekomendasi):** Gunicorn

---

## 🚀 Memulai (Getting Started)

Berikut adalah cara untuk menjalankan aplikasi ini di komputer lokal Anda.

### 1. Prasyarat

- Python 3.9+
- `pip` (Python package installer)
- `git` (opsional, untuk kloning)

### 2. Instalasi

1. **Kloning repositori ini:**

   ```sh
   git clone https://github.com/goeroeku/flask-gender-prediction-app
   cd flask-gender-predictor-app
   ```

2. **Buat dan aktifkan lingkungan virtual (sangat direkomendasikan):**

   ```sh
   # Windows
   python -m venv venv
   .\venv\Scripts\activate

   # macOS / Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Instal semua paket yang dibutuhkan:**

   ```sh
   pip install -r requirements.txt
   ```

4. **Pastikan Anda memiliki file model:**
   Pastikan folder `models/` berisi file-file berikut:

   - `gender_predictor_nn.keras`
   - `preprocessor.joblib`
   - `label_encoder.joblib`

   _Jika tidak ada, Anda perlu menjalankan notebook pemodelan terlebih dahulu untuk membuatnya._

### 3. Menjalankan Aplikasi

1. **Jalankan server Flask:**

   ```sh
   python app.py
   ```

   atau

   ```sh
   flask run
   ```

2. **Buka browser Anda** dan kunjungi alamat berikut:

   ```text
   http://127.0.0.1:5000
   ```

Aplikasi sekarang seharusnya sudah berjalan di browser Anda!

---

## 📂 Struktur Proyek

```text
flask-gender-predictor-app/
├── app.py # Logika utama Flask
├── models/ # Model ML yang sudah dilatih
├── static/ # Aset frontend (CSS, JS, Images)
├── templates/ # File HTML
└── requirements.txt # Dependensi Python
└── README.md # Dokumentasi ini
```
