document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("convert");
    const input = document.getElementById("number");
    const mode = document.getElementById("mode");
    const resultBox = document.getElementById("result");

    btn.addEventListener("click", function () {
        const raw = input.value.trim();
        const value = parseFloat(raw);

        if (raw === "" || isNaN(value)) {
            resultBox.textContent = "Zadej číslo!";
            return;
        }

        let result;

        if (mode.value === "FtoC") {
            result = (value - 32) * 5 / 9;
            resultBox.textContent = `Výsledek: ${result.toFixed(2)} °C`;
        } else {
            result = (value * 9 / 5) + 32;
            resultBox.textContent = `Výsledek: ${result.toFixed(2)} °F`;
        }
    });

    // Volitelně: Enter funguje jako kliknutí na tlačítko
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            btn.click();
        }
    });
});


