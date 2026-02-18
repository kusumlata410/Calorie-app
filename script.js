let total = 0;

function addFood() {
    const name = document.getElementById("foodName").value;
    const cal = parseInt(document.getElementById("calories").value);

    if (name === "" || isNaN(cal)) {
        alert("Enter valid details!");
        return;
    }

    const li = document.createElement("li");
    li.innerText = `${name} - ${cal} cal`;
    document.getElementById("foodList").appendChild(li);

    total += cal;
    document.getElementById("totalCalories").innerText = total;

    analyzeCalories();

    document.getElementById("foodName").value = "";
    document.getElementById("calories").value = "";
}

function analyzeCalories() {
    let message = "";

    if (total < 1500) {
        message = "🟢 Low Intake: You can consume more healthy calories.";
    } 
    else if (total >= 1500 && total <= 2500) {
        message = "🟡 Moderate Intake: Maintain balance.";
    } 
    else {
        message = "🔴 High Intake: Consider burning some calories!";
    }

    let walking = Math.round(total / 4);
    let running = Math.round(total / 10);
    let cycling = Math.round(total / 8);

    message += `<br><br>🏃 To burn ${total} cal you can do: 
                <br>🚶 Walking: ${walking} mins
                <br>🏃 Running: ${running} mins
                <br>🚴 Cycling: ${cycling} mins`;

    document.getElementById("analysis").innerHTML = message;
}
