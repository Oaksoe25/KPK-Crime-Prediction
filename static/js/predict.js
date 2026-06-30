// =============================================
// KPK Crime Prediction
// predict.js
// =============================================

async function predictCrime() {

    // Get user input
    const crime = document.getElementById("crime").value;
    const year = document.getElementById("year").value;

    // Button
    const button = document.querySelector("button");

    // Disable button while loading
    button.disabled = true;
    button.innerHTML =
        '<span class="spinner-border spinner-border-sm"></span> Predicting...';

    try {

        // Send request to Flask
        const response = await fetch("/predict", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                crime: crime,

                year: year

            })

        });

        const data = await response.json();

        if (!data.success) {

            alert(data.message);

            button.disabled = false;

            button.innerHTML =
                '<i class="bi bi-cpu"></i> Predict Crime Rate';

            return;

        }

        // Show result card
        document
            .getElementById("resultCard")
            .classList
            .remove("d-none");

        // Update values
        document.getElementById("crimeResult").innerText =
            data.crime;

        document.getElementById("yearResult").innerText =
            data.year;

        document.getElementById("predictionResult").innerHTML =
            data.prediction.toFixed(2) +
            " crimes per 100,000 population";

        // Risk badge
        const badge =
            document.getElementById("riskBadge");

        badge.innerHTML = data.risk;

        badge.className = "badge fs-6";

        if (data.risk === "Low") {

            badge.classList.add("bg-success");

        }
        else if (data.risk === "Medium") {

            badge.classList.add("bg-warning", "text-dark");

        }
        else {

            badge.classList.add("bg-danger");

        }

        // Scroll to result
        document
            .getElementById("resultCard")
            .scrollIntoView({

                behavior: "smooth"

            });

    }

    catch (error) {

        console.error(error);

        alert("Prediction failed. Please try again.");

    }

    finally {

        // Restore button
        button.disabled = false;

        button.innerHTML =
            '<i class="bi bi-cpu"></i> Predict Crime Rate';

    }

}