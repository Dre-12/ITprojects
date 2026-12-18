const centimetersInput = document.getElementById('centimeters');
const conversionText = document.getElementById('conversion');

function convertLength() {
    const rawValue = centimetersInput.value.trim();

    if (rawValue === '') {
        conversionText.textContent = 'Введите длину';
        return;
    }

    const cm = Number(rawValue);

    if (Number.isNaN(cm) || cm < 0) {
        conversionText.textContent = 'Ошибка: введите корректное неотрицательное число';
        return;
    }

    const meters = cm / 100;
    conversionText.textContent = `${cm} см = ${meters} м`;
}

centimetersInput.addEventListener('input', convertLength);
convertLength();
