
const ageInput = document.querySelector('.boyos input');
const heightInput = document.querySelector('.height input');
const weightInput = document.querySelector('.weight input');
const calculateButton = document.querySelector('.buttons button');
const resultDisplay = document.getElementById('reasult'); 
const commentDisplay = document.getElementById('comment');

 

function calculateBMI() {

    const age = parseInt(ageInput.value);
    const heightCm = parseFloat(heightInput.value); 
    const weightKg = parseFloat(weightInput.value);   


    if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
        resultDisplay.textContent = 'Invalid Input';
        commentDisplay.textContent = 'Please enter valid Height and Weight.';
        return; 
    }
    

    const heightM = heightCm / 100; 

    const bmi = weightKg / (heightM * heightM);

    const finalBMI = bmi.toFixed(2);

    resultDisplay.textContent = finalBMI;
    

    let comment = '';
    
    if (bmi < 18.5) {
        comment = 'Ei Chikna  (Underweight) 😔';
        commentDisplay.style.color = '#ffc107'; 
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        comment = 'Fit Fat (Healthy) 💪';
        commentDisplay.style.color = '#144af9ff'; 
    } else if (bmi >= 25 && bmi <= 29.9) {
        comment = 'Ei Muta (Overweight )🤔';
        commentDisplay.style.color = '#ff7b00'; 
    } else {
        comment = ' Obesity 😟';
        commentDisplay.style.color = '#dc3545'; 
    }
        commentDisplay.textContent = comment;

    if (age < 18 || age > 65) {
        commentDisplay.textContent += ' (Note: BMI interpretation for this age range may vary)';
    }
}



calculateButton.addEventListener('click', calculateBMI);

calculateButton.addEventListener('click', (e) => {
    e.preventDefault(); 
});