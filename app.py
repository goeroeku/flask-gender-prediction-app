#
# File: app.py
#
from flask import Flask, request, jsonify, render_template
import pandas as pd
import numpy as np
import joblib
from tensorflow import keras

# --- Inisialisasi Aplikasi Flask ---
app = Flask(__name__)

# --- Memuat Model dan Preprocessor (dilakukan sekali saat aplikasi dimulai) ---
try:
    model_path = 'models/gender_predictor_nn.keras'
    preprocessor_path = 'models/preprocessor.joblib'
    label_encoder_path = 'models/label_encoder.joblib'

    MODEL = keras.models.load_model(model_path)
    PREPROCESSOR = joblib.load(preprocessor_path)
    LABEL_ENCODER = joblib.load(label_encoder_path)

    print("✅ Model dan preprocessor berhasil dimuat.")

except Exception as e:
    print(f"❌ Terjadi kesalahan saat memuat model: {e}")
    MODEL = None
    PREPROCESSOR = None
    LABEL_ENCODER = None

# --- Mendefinisikan Rute (Routes) ---

@app.route('/')
def index():
    """Menampilkan halaman utama aplikasi."""
    return render_template('index.html')


@app.route('/predict', methods=['POST'])
def predict():
    """Menerima data dan mengembalikan prediksi dalam format JSON."""
    if not all([MODEL, PREPROCESSOR, LABEL_ENCODER]):
        return jsonify({'error': 'Model atau preprocessor tidak berhasil dimuat. Periksa log server.'}), 500

    try:
        # 1. Mengambil data JSON dari request
        data = request.get_json()
        print(f"Data diterima: {data}")

        # 2. Mengubah data input menjadi DataFrame
        df_input = pd.DataFrame([data])

        # 3. Melakukan pra-pemrosesan pada data input
        data_processed = PREPROCESSOR.transform(df_input)

        # 4. Melakukan prediksi dengan model
        pred_proba = MODEL.predict(data_processed)
        confidence_score = float(np.max(pred_proba))

        # 5. Mengubah probabilitas menjadi kelas (0 atau 1)
        pred_class_index = (pred_proba > 0.5).astype(int).flatten()[0]

        # 6. Mengubah kelas (angka) menjadi label teks
        pred_class_name = LABEL_ENCODER.inverse_transform([pred_class_index])[0]

        # 7. Mengirim hasil kembali sebagai JSON
        return jsonify({
            'prediction': pred_class_name,
            'confidence': f"{confidence_score*100:.2f}%"
        })

    except Exception as e:
        print(f"❌ Terjadi kesalahan saat prediksi: {e}")
        return jsonify({'error': f'Terjadi kesalahan server: {e}'}), 500


# --- Menjalankan Aplikasi ---
if __name__ == '__main__':
    # 'debug=True' akan otomatis me-restart server setiap ada perubahan kode
    app.run(debug=True, port=5000)