function appendResult(value) {
    document.getElementById('result').value += value;
}

function clearResult() {
    document.getElementById('result').value = '';
}

function deleteLast() {
    let result = document.getElementById('result').value;
    document.getElementById('result').value = result.slice(0, -1);
}

function calculateResult() {
    let result = document.getElementById('result').value;
    try {
        document.getElementById('result').value = eval(result);
    } catch (error) {
        document.getElementById('result').value = 'Error';
    }
}

function scientific(fn) {
    let result = document.getElementById('result').value;
    try {
        switch (fn) {
            case 'sin':
                document.getElementById('result').value = Math.sin(eval(result));
                break;
            case 'cos':
                document.getElementById('result').value = Math.cos(eval(result));
                break;
            case 'tan':
                document.getElementById('result').value = Math.tan(eval(result));
                break;
            case 'log':
                document.getElementById('result').value = Math.log10(eval(result));
                break;
            case 'sqrt':
                document.getElementById('result').value = Math.sqrt(eval(result));
                break;
            case 'pow':
                let base = prompt("Enter the base:");
                let exponent = prompt("Enter the exponent:");
                document.getElementById('result').value = Math.pow(eval(base), eval(exponent));
                break;
        }
    } catch (error) {
        document.getElementById('result').value = 'Error';
    }
}