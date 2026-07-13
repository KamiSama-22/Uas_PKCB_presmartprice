from fastapi import FastAPI
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
import json
from fastapi import HTTPException
from app.data.device_rules import DEVICE_RULES
from app.ai.gemini import generate_explanation
from dotenv import load_dotenv

load_dotenv()

from model_loader import (
    model,
    feature_columns,
    brand_encoder,
    chipset_encoder,
    display_encoder
)

from schemas import SmartphoneInput

app = FastAPI(
    title="Smartphone Price Prediction API",
    description="API untuk memprediksi harga smartphone menggunakan model Random Forest Regressor.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Smartphone Price Prediction API is Running"
    }

@app.get("/brands")
def get_brands():
    return list(DEVICE_RULES.keys())

@app.get("/all-chipsets")
def all_chipsets():
    return chipset_encoder.classes_.tolist()

@app.get("/chipsets/{brand}")
def get_chipsets_by_brand(brand: str):
    brand = brand.lower()

    if brand not in DEVICE_RULES:
        raise HTTPException(
            status_code=404,
            detail="Brand tidak ditemukan."
        )

    return list(DEVICE_RULES[brand]["chipsets"].keys())

@app.get("/rules/{brand}")
def get_brand_rules(brand: str):

    brand = brand.lower()

    if brand not in DEVICE_RULES:
        raise HTTPException(
            status_code=404,
            detail=f"Brand '{brand}' tidak ditemukan."
        )

    return DEVICE_RULES[brand]


@app.get("/display-categories")
def get_display_categories():
    return display_encoder.classes_.tolist()

with open("Models/model_info.json") as f:
    model_info = json.load(f)
    
@app.get("/model-info")
def get_model_info():
    return model_info

@app.get("/health")
def health():
    return {
        "status": "running",
        "model": "Random Forest"
    }

@app.get("/features")
def features():
    return {
        "count": len(feature_columns),
        "features": feature_columns
    }

@app.post(
    "/predict",
    summary="Prediksi Harga Smartphone",
    description="Mengembalikan estimasi harga smartphone berdasarkan spesifikasi."
)
def predict(data: SmartphoneInput):


    try:
        brand = brand_encoder.transform([data.brand])[0]
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail=f"Brand '{data.brand}' tidak ditemukan."
        )

    try:
        chipset = chipset_encoder.transform([data.chipset])[0]
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail=f"Chipset '{data.chipset}' tidak ditemukan."
        )

    try:
        display = display_encoder.transform([data.display_category])[0]
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail=f"Display '{data.display_category}' tidak ditemukan."
        )
    
    brand_key = data.brand.lower()

    if brand_key not in DEVICE_RULES:
        raise HTTPException(
            status_code=400,
            detail=f"Rule untuk brand '{data.brand}' tidak ditemukan."
        )

    brand_rules = DEVICE_RULES[brand_key]

    if data.chipset not in brand_rules["chipsets"]:
        raise HTTPException(
            status_code=400,
            detail=f"Chipset '{data.chipset}' tidak valid untuk brand '{data.brand}'."
        )

    rules = brand_rules["chipsets"][data.chipset]


    if data.ram_gb not in rules["ram"]:
        raise HTTPException(
            status_code=400,
            detail=f"RAM {data.ram_gb}GB tidak tersedia untuk brand '{data.brand}'."
        )

    if data.storage_gb not in rules["storage"]:
        raise HTTPException(
            status_code=400,
            detail=f"Storage {data.storage_gb}GB tidak tersedia untuk brand '{data.brand}'."
        )

    if data.battery_mah not in rules["battery"]:
        raise HTTPException(
            status_code=400,
            detail=f"Baterai {data.battery_mah}mAh tidak valid untuk brand '{data.brand}'."
        )

    if data.display_category not in rules["display"]:
        raise HTTPException(
            status_code=400,
            detail=f"Display '{data.display_category}' tidak valid untuk brand '{data.brand}'."
        )

    if data.display_size not in rules["screen"]:
        raise HTTPException(
            status_code=400,
            detail=f"Ukuran layar {data.display_size} tidak valid untuk brand '{data.brand}'."
        )

    if data.is_5g not in rules["network"]:
        raise HTTPException(
            status_code=400,
            detail=f"Konfigurasi network '{data.is_5g}' tidak valid untuk brand '{data.brand}'."
        )

    input_df = pd.DataFrame([{
        "ram_gb": data.ram_gb,
        "storage_gb": data.storage_gb,
        "battery_mah": data.battery_mah,
        "display_size": data.display_size,
        "is_5g": data.is_5g,
        "brand_encoded": brand,
        "chipset_encoded": chipset,
        "display_encoded": display
    }])

    input_df = input_df[feature_columns]

    prediction = model.predict(input_df)[0]

    INR_TO_IDR = 190
    INR_TO_USD = 0.012

    idr = prediction * INR_TO_IDR
    usd = prediction * INR_TO_USD

    explanation = generate_explanation(
        brand=data.brand,
        chipset=data.chipset,
        ram=data.ram_gb,
        storage=data.storage_gb,
        prediction_days=data.prediction_days,
        predicted_price=round(idr),
    )


    return {
    "model": "Random Forest",
    "predicted_price_idr": round(idr),
    "predicted_price_usd": round(usd, 2),
    "prediction_days": data.prediction_days,
    "explanation": explanation
}