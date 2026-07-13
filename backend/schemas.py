from pydantic import BaseModel, ConfigDict


class SmartphoneInput(BaseModel):
    ram_gb: int
    storage_gb: int
    battery_mah: int
    display_size: float
    is_5g: int
    brand: str
    chipset: str
    display_category: str
    prediction_days: int

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "ram_gb": 8,
                "storage_gb": 256,
                "battery_mah": 5000,
                "display_size": 6.7,
                "is_5g": 1,
                "brand": "samsung",
                "chipset": "Qualcomm Snapdragon 8 Gen 2",
                "display_category": "AMOLED",
                "prediction_days": 30
            }
        }
    )