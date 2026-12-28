const basketball = document.querySelector('.basketball');

basketball.addEventListener('click', () => {
    basketball.classList.remove('is-spinning');
    void basketball.offsetWidth;
    basketball.classList.add('is-spinning');
});

basketball.addEventListener('animationend', (event) => {
    if (event.animationName === 'basketball-spin') {
        basketball.classList.remove('is-spinning');
    }
});
