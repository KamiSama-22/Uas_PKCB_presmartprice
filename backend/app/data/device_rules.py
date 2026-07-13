DEVICE_RULES = {
    "apple": {
        "chipsets": {
            "Apple A13 Bionic": {
                "ram": [64],  # Sesuai data iPhone 11 di smartphones.csv
                "storage": [64],
                "battery": [3110, 3969],
                "display": ["OLED"],
                "screen": [6.1, 6.5],
                "network": [0, 1]
            },

            "Apple A14 Bionic": {
                "ram": [64],  # Sesuai data iPhone 12 di smartphones.csv
                "storage": [64, 128, 256],
                "battery": [2815, 3687],
                "display": ["OLED"],
                "screen": [6.1, 6.7],
                "network": [1]
            },

            "Apple A15 Bionic": {
                "ram": [128, 256],  # Sesuai data iPhone 13 di smartphones.csv
                "storage": [128, 256],
                "battery": [3240, 4352],
                "display": ["OLED"],
                "screen": [6.1, 6.7],
                "network": [1]
            },

            "Apple A16 Bionic": {
                "ram": [128, 256, 512],  # Sesuai data iPhone 14 di smartphones.csv
                "storage": [128, 256, 512],
                "battery": [3200, 4422],
                "display": ["OLED"],
                "screen": [6.1, 6.7],
                "network": [1]
            }
        }
    },

    "samsung": {
        "chipsets": {
            "Samsung Exynos 1380": {
                "ram": [8],  # Sesuai data Galaxy A54 di smartphones.csv
                "storage": [128, 256],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.4, 6.6],
                "network": [1]
            },

            "Samsung Exynos 1480": {
                "ram": [4],  # Sesuai data Galaxy A14 / A23 di smartphones.csv
                "storage": [64, 128],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.6],
                "network": [1]
            },

            "Samsung Exynos 2400": {
                "ram": [6, 8],  # Sesuai data Galaxy A33 / A34 di smartphones.csv
                "storage": [128, 256],
                "battery": [4000, 4900],
                "display": ["AMOLED"],
                "screen": [6.2, 6.7],
                "network": [1]
            },

            "Qualcomm Snapdragon 8 Gen 3": {
                "ram": [128, 256, 512],  # Sesuai data Galaxy S23 di smartphones.csv
                "storage": [128, 256, 512],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.8],
                "network": [1]
            },
            
            "Qualcomm Snapdragon 8 Gen 2": {
                "ram": [4, 6, 8],  # Sesuai data Galaxy M13 / M23 / M33 / M53 di smartphones.csv
                "storage": [64, 128],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.7, 6.8],
                "network": [1]
            }
        }
    },

    "xiaomi": {
        "chipsets": {
            "Qualcomm Snapdragon 7s Gen 2": {
                "ram": [4, 6],  # Sesuai data Redmi Note 11 di smartphones.csv
                "storage": [128],
                "battery": [5100],
                "display": ["AMOLED"],
                "screen": [6.67],
                "network": [1]
            },

            "Qualcomm Snapdragon 8 Gen 2": {
                "ram": [4, 6, 8],  # Sesuai data Redmi Note 12 di smartphones.csv
                "storage": [64, 128, 256],
                "battery": [4820, 5000],
                "display": ["AMOLED"],
                "screen": [6.36, 6.73],
                "network": [1]
            },

            "Qualcomm Snapdragon 8 Gen 3": {
                "ram": [8],  # Sesuai data Xiaomi 12T / 13 di smartphones.csv
                "storage": [128, 256],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.73],
                "network": [1]
            },

            "MediaTek Dimensity 8300 Ultra": {
                "ram": [2, 3, 4],  # Sesuai data Redmi 10A / 10C / 12 / 12C / 9A / 9C di smartphones.csv
                "storage": [32, 64, 128],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.67],
                "network": [1]
            }
        }
    },

    "realme": {  # Mengganti infinix menjadi realme karena realme melimpah di smartphones.csv
        "chipsets": {
            "MediaTek Helio G99": {
                "ram": [3, 4],  # Sesuai data Realme C30 / C31 / C33 di smartphones.csv
                "storage": [32, 64, 128],
                "battery": [5000],
                "display": ["AMOLED", "LCD"],
                "screen": [6.78],
                "network": [0]
            },

            "MediaTek Helio G100": {
                "ram": [6, 8],  # Sesuai data Realme C53 / C55 di smartphones.csv
                "storage": [128, 256],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.78],
                "network": [0]
            },

            "MediaTek Dimensity 7020": {
                "ram": [8, 12],  # Sesuai data Realme 9 Pro / 10 / 11 Pro / GT2 di smartphones.csv
                "storage": [128, 256, 512],
                "battery": [5000],
                "display": ["AMOLED"],
                "screen": [6.78],
                "network": [1]
            }
        }
    }
}