const LIMIT = 30;
const messageInput = document.getElementById('message-input');
const lengthInfo = document.getElementById('length-info');

function updateLengthInfo() {
    const currentLength = messageInput.value.length;

    if (currentLength <= LIMIT) {
        const remaining = LIMIT - currentLength;
        lengthInfo.textContent = `Длина: ${currentLength}. Осталось: ${remaining}`;
        lengthInfo.classList.remove('error');
    } else {
        const excess = currentLength - LIMIT;
        lengthInfo.textContent = `Длина: ${currentLength}. Превышение на ${excess}`;
        lengthInfo.classList.add('error');
    }
}

messageInput.addEventListener('input', updateLengthInfo);
updateLengthInfo();
