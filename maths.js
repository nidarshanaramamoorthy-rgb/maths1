// PROFIT CALCULATOR

function calculateProfit() {

    let fc = Number(document.getElementById("fixedCost").value);

    let vc = Number(document.getElementById("variableCost").value);

    let sp = Number(document.getElementById("sellingPrice").value);

    let q = Number(document.getElementById("quantity").value);

    if (
        !Number.isFinite(fc) ||
        !Number.isFinite(vc) ||
        !Number.isFinite(sp) ||
        !Number.isFinite(q) ||
        fc < 0 || vc < 0 || sp < 0 || q < 0 ||
        !Number.isInteger(q)
    ) {
        alert("Please enter valid non-negative values. Quantity must be a whole number.");
        return;
    }

    let totalCost = fc + (vc * q);

    let revenue = sp * q;

    let profit = revenue - totalCost;

    document.getElementById("totalCost").innerHTML =
        "Total Cost: ₹" + totalCost.toFixed(2);

    document.getElementById("revenue").innerHTML =
        "Total Revenue: ₹" + revenue.toFixed(2);

    document.getElementById("profit").innerHTML =
        "Total Profit: ₹" + profit.toFixed(2);

}


// MAXIMUM PROFIT USING DIFFERENTIATION

function maximumProfit() {

    // P(x) = -2x² + 80x - 300

    let a = -2;
    let b = 80;
    let c = -300;

    let x = -b / (2 * a);

    let profit = a * x * x + b * x + c;

    let secondDerivative = 2 * a;

    document.getElementById("maxQuantity").innerHTML =
        "Maximum Profit Production Quantity: " + x;

    document.getElementById("maxProfit").innerHTML =
        "Maximum Profit: ₹" + profit;

    document.getElementById("derivative").innerHTML =
        "Second Derivative: " + secondDerivative +
        " (Negative, so profit is maximum)";
}


// GRAPH GENERATION

function drawGraph() {

    let quantities = [];

    let profits = [];

    for (let x = 0; x <= 40; x += 2) {

        quantities.push(x);

        let p = -2 * x * x + 80 * x - 300;

        profits.push(p);

    }

    const ctx = document.getElementById("profitChart");

    if (window.myChart) {
        window.myChart.destroy();
    }

    window.myChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: quantities,

            datasets: [{

                label: "Profit (₹)",

                data: profits,

                borderColor: "#7138d6",

                backgroundColor: "rgba(113,56,214,0.15)",

                borderWidth: 3,

                fill: true,

                tension: 0.4

            }]

        },

        options: {

            responsive: true,

            plugins: {

                title: {

                    display: true,

                    text: "Profit Maximisation Graph"

                }

            },

            scales: {

                x: {

                    title: {

                        display: true,

                        text: "Production Quantity"

                    }

                },

                y: {

                    title: {

                        display: true,

                        text: "Profit (₹)"

                    }

                }

            }

        }

    });

}