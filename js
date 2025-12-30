// Booking Button
function bookPackage() {
    alert("Thank you! Our agent will contact you soon.");
}

// Contact Form Submit
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("response").innerText = "Thank you, " + name + "! We received your message.";
});

// ML Recommendation (simple demo)
const destinations = {
    beach: ["Maldives", "Bali", "Goa"],
    city: ["Dubai", "London", "Istanbul"],
    adventure: ["Switzerland", "Nepal", "Canada"]
};

function recommendDestination() {
    const pref = document.getElementById("preference").value.toLowerCase();
    const result = destinations[pref];
    if(result){
        document.getElementById("recommendationResult").innerText = "We recommend: " + result.join(", ");
    } else {
        document.getElementById("recommendationResult").innerText = "Please enter beach, city, or adventure.";
    }
}
// ML-based Destination Predictor (simple demo)
async function predictDestination() {
    // Dummy training data
    const xs = tf.tensor2d([[1],[2],[3]]); // 1: beach, 2: city, 3: adventure
    const ys = tf.tensor2d([[1],[2],[3]]);

    // Model
    const model = tf.sequential();
    model.add(tf.layers.dense({units: 1, inputShape: [1]}));
    model.compile({optimizer: 'sgd', loss: 'meanSquaredError'});

    // Train model
    await model.fit(xs, ys, {epochs: 50});

    // Predict based on user input
    const pref = document.getElementById("preference").value.toLowerCase();
    let input;
    if(pref === "beach") input = 1;
    else if(pref === "city") input = 2;
    else if(pref === "adventure") input = 3;
    else {
        document.getElementById("recommendationResult").innerText = "Enter: beach, city, or adventure.";
        return;
    }

    const output = model.predict(tf.tensor2d([input], [1,1])).dataSync()[0];

    let destination;
    if(output < 1.5) destination = "Maldives, Bali, Goa";
    else if(output < 2.5) destination = "Dubai, London, Istanbul";
    else destination = "Switzerland, Nepal, Canada";

    document.getElementById("recommendationResult").innerText = "Recommended: " + destination;
}
