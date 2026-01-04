const countValue = document.querySelector('#digit');

const increment = () => {
    let value = parseInt(countValue.innerText);
    value++;
    countValue.innerText = value;
};

const decrement = () => {
    let value = parseInt(countValue.innerText);
    value--;
    countValue.innerText = value;
};