let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        // read the visible text, never innerHTML: the browser's page
        // translation can wrap button text in extra tags
        let key = (e.currentTarget.textContent || '').trim();

        if (key == '=') {
            try {
                var result = eval(string);
                string = (typeof result === 'number' && !isFinite(result)) ? "Error" : String(result);
            } catch (err) {
                string = "Error";
            }
            input.value = string;
        }
        else if (key == 'AC') {
            string = "";
            input.value = string;
        }
        else if (key == 'DEL') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        }
        else {
            // a finished result (number, Error, Infinity) starts a fresh entry
            if (!/^[0-9+\-*/%. ]*$/.test(string)) { string = ""; }
            string += key;
            input.value = string;
        }
    })
})
