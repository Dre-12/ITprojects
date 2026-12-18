const promoInput = document.getElementById('promo-code');
const promoResult = document.getElementById('promo-result');

promoInput.addEventListener('change', () => {
    const code = promoInput.value.trim().toUpperCase();

    if (code === '') {
        promoResult.textContent = 'Промокод не введён';
    } else if (code === 'START10') {
        promoResult.textContent = 'Скидка 10% активирована';
    } else {
        promoResult.textContent = 'Промокод не найден';
    }
});
