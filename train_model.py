import pandas as pd
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder

# Load dataset
df = pd.read_excel("dataset/kpk-crime-statistics.xlsx")

# Remove total row
df = df[df["offense"] != "All Reported"].copy()

# Encode crime names
encoder = LabelEncoder()
df["offense_code"] = encoder.fit_transform(df["offense"])

# Features
X = df[["year", "offense_code"]]

# Target
y = df["offense/100000"]

# Train model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

# Save model
joblib.dump(model, "model.pkl")
joblib.dump(encoder, "encoder.pkl")

print("Model saved successfully!")