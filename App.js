const number = document.querySelector('.Number');
const buttons = document.querySelectorAll('button');

let count = 0;

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        if (btn.classList.contains('decrees')) {
            count--;
        } 
        else if (btn.classList.contains('increese')) {
            count++;
        } 
        else if (btn.classList.contains('Reset')) {
            count = 0;
        }

        number.textContent = count;

        // 🔥 COLOR CHANGE LOGIC
        if (count < 0) {
            number.style.color = "red";
        } else if (count > 0) {
            number.style.color = "green";
        } else {
            number.style.color = "black";
        }

    });
});
