import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_explanation(
    brand,
    chipset,
    ram,
    storage,
    prediction_days,
    predicted_price
):
    prompt = f"""
Anda adalah analis pasar smartphone.

Data smartphone:

Brand: {brand}
Chipset: {chipset}
RAM: {ram} GB
Storage: {storage} GB

Estimasi harga hasil prediksi Machine Learning setelah {prediction_days} hari:
Rp {predicted_price:,.0f}

Tugas Anda:

Buat analisis dalam bahasa Indonesia.

Pada kalimat pertama, coba perkirakan tipe smartphone berdasarkan kombinasi brand, chipset, RAM, dan storage.

Contoh:
"Smartphone ini diperkirakan merupakan seri seperti iPhone 13, Samsung Galaxy S24, Xiaomi 14, Infinix Note 40 Pro, atau perangkat lain dengan spesifikasi serupa."

Jangan pernah menyatakan tipe tersebut sebagai fakta mutlak, gunakan kata:
- diperkirakan
- kemungkinan
- seperti
- kemungkinan besar

Kemudian lanjutkan analisis bahwa:

- Smartphone tersebut diperkirakan memiliki harga sekitar Rp {predicted_price:,.0f} setelah {prediction_days} hari.
- Harga kemungkinan mengalami penurunan beberapa persen karena depresiasi, permintaan pasar, promo, persaingan, dan kondisi ekonomi, sebutkan juga persentase dan nominal perkiraanya.
- Jelaskan bahwa chipset {chipset} masih memiliki performa yang baik sehingga tetap mempunyai nilai jual.
- Jelaskan bahwa hadirnya chipset generasi berikutnya dapat menyebabkan harga perangkat lama semakin menurun.
- Gunakan bahasa yang natural seperti artikel analisis pasar.
- Maksimal 120 kata.
- Ditulis dalam satu paragraf.
- Jangan gunakan Markdown.
- Jangan gunakan bullet, numbering, atau karakter **.
- Akhiri dengan kalimat bahwa hasil ini merupakan estimasi berdasarkan model Machine Learning sehingga hanya dapat dijadikan referensi dan bukan harga pasti.
"""

    response = model.generate_content(prompt)

    return response.text