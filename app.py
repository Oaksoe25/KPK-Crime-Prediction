from flask import Flask, render_template, request, jsonify
import pandas as pd
import joblib

app = Flask(__name__)

# ============================================================
# Load ML Model
# ============================================================

model = joblib.load("model.pkl")
encoder = joblib.load("encoder.pkl")

# ============================================================
# Load Dataset
# ============================================================

df = pd.read_excel("dataset/kpk-crime-statistics.xlsx")

# Remove summary row if present
df = df[df["offense"] != "All Reported"].copy()

# ============================================================
# Home
# ============================================================

@app.route("/")
def home():

    total_crimes = df["offense"].nunique()

    total_records = len(df)

    start_year = int(df["year"].min())

    end_year = int(df["year"].max())

    return render_template(

        "index.html",

        total_crimes=total_crimes,

        total_records=total_records,

        start_year=start_year,

        end_year=end_year

    )

# ============================================================
# Dashboard
# ============================================================

@app.route("/dashboard")
def dashboard():

    # Average Crime Rate by Year

    yearly = (

        df.groupby("year")["offense/100000"]

        .mean()

        .reset_index()

    )

    years = yearly["year"].astype(int).tolist()

    avg_rates = yearly["offense/100000"].round(2).tolist()

    # Top 10 Crimes

    top = (

        df.groupby("offense")["offense/100000"]

        .mean()

        .sort_values(ascending=False)

        .head(10)

    )

    top_labels = top.index.tolist()

    top_values = top.round(2).tolist()

    # Pie Chart

    pie = (

        df.groupby("offense")["offense/100000"]

        .sum()

        .sort_values(ascending=False)

        .head(6)

    )

    pie_labels = pie.index.tolist()

    pie_values = pie.round(2).tolist()

    # Statistics

    total_crimes = df["offense"].nunique()

    total_records = len(df)

    avg_crime_rate = round(

        df["offense/100000"].mean(),

        2

    )

    highest = df.loc[

        df["offense/100000"].idxmax()

    ]

    highest_crime = highest["offense"]

    highest_rate = round(

        highest["offense/100000"],

        2

    )

    return render_template(

        "dashboard.html",

        years=years,

        avg_rates=avg_rates,

        top_labels=top_labels,

        top_values=top_values,

        pie_labels=pie_labels,

        pie_values=pie_values,

        total_crimes=total_crimes,

        total_records=total_records,

        avg_crime_rate=avg_crime_rate,

        highest_crime=highest_crime,

        highest_rate=highest_rate

    )

# ============================================================
# Prediction Page
# ============================================================

@app.route("/prediction")
def prediction():

    crimes = sorted(

        encoder.classes_.tolist()

    )

    return render_template(

        "prediction.html",

        crimes=crimes

    )

# ============================================================
# About
# ============================================================

@app.route("/about")
def about():

    return render_template(

        "about.html"

    )

# ============================================================
# Predict API
# ============================================================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        crime = data["crime"]

        year = int(data["year"])

        crime_code = encoder.transform(

            [crime]

        )[0]

        prediction = model.predict(

            [[year, crime_code]]

        )[0]

        prediction = round(

            float(prediction),

            2

        )

        # Risk

        if prediction < 50:

            risk = "Low"

        elif prediction < 100:

            risk = "Medium"

        else:

            risk = "High"

        return jsonify({

            "success": True,

            "crime": crime,

            "year": year,

            "prediction": prediction,

            "risk": risk

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "message": str(e)

        })

# ============================================================
# Run
# ============================================================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)