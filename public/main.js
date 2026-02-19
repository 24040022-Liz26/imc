// Selección de elementos
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calcBtn = document.getElementById('calc-btn');
const resultArea = document.getElementById('result-area');
const bmiText = document.getElementById('bmi-num');
const descText = document.getElementById('description');

// Proceso de cálculo simplificado
calcBtn.onclick = () => {
    const peso = parseFloat(weightInput.value);
    const altura = parseFloat(heightInput.value) / 100;

    if (peso > 0 && altura > 0) {
        // Cálculo del IMC
        const imc = (peso / (altura * altura)).toFixed(1);

        // Mostrar resultados
        bmiText.innerText = imc;
        resultArea.classList.remove('hidden');

        // Determinar categoría y color
        if (imc < 18.5) {
            descText.innerText = "Bajo peso";
            descText.style.color = "#34d399";
        } else if (imc < 25) {
            descText.innerText = "Peso Normal";
            descText.style.color = "#10b981";
        } else if (imc < 30) {
            descText.innerText = "Sobrepeso";
            descText.style.color = "#f59e0b";
        } else {
            descText.innerText = "Obesidad";
            descText.style.color = "#ef4444";
        }
    } else {
        alert("Por favor, ingresa valores válidos.");
    }
};
