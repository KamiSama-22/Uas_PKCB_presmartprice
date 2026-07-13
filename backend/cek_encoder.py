import joblib

brand_encoder = joblib.load("Models/brand_encoder.pkl")
chipset_encoder = joblib.load("Models/chipset_encoder.pkl")
display_encoder = joblib.load("Models/display_encoder.pkl")

print("===== BRAND =====")
for b in brand_encoder.classes_:
    print(b)

print("\n===== CHIPSET =====")
for c in chipset_encoder.classes_:
    print(c)

print("\n===== DISPLAY =====")
for d in display_encoder.classes_:
    print(d)