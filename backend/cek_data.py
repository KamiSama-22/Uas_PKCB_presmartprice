import pandas as pd

df = pd.read_csv("smartphone.csv")

print("=== Nama Kolom ===")
print(df.columns.tolist())

print("\n=== 20 Data Pertama ===")
print(df.head(20).to_string())