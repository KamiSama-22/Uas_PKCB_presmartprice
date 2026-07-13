import joblib

# Load model
model = joblib.load("Models/best_model.pkl")

# Load feature list
feature_columns = joblib.load("Models/feature_columns.pkl")

# Load encoders
brand_encoder = joblib.load("Models/brand_encoder.pkl")
chipset_encoder = joblib.load("Models/chipset_encoder.pkl")
display_encoder = joblib.load("Models/display_encoder.pkl")