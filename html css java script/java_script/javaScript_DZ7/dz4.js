const codeInput = document.getElementById('code');
const repeatCodeInput = document.getElementById('repeat-code');
const codeResult = document.getElementById('code-result');

function compareCodes() {
    const code = codeInput.value;
    const repeatCode = repeatCodeInput.value;

    if (code === '' || repeatCode === '') {
        codeResult.textContent = 'Заполните оба поля';
    } else if (code === repeatCode) {
        codeResult.textContent = 'Коды совпадают';
    } else {
        codeResult.textContent = 'Коды различаются';
    }
}

codeInput.addEventListener('input', compareCodes);
repeatCodeInput.addEventListener('input', compareCodes);
compareCodes();
