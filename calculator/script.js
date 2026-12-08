function calculate() {
    let A = Number(document.getElementById("input1").value)
    let B = Number(document.getElementById("input2").value)
    let operation = document.getElementById("dropdown").value
    let output = 0
    if (operation == "add") {
        output = A + B
    } else if (operation == "sub") {
        output = A - B
    } else if (operation == "multiply") {
        output = A * B
    } else if (operation == "divide") {
        output = A / B
    }
    document.getElementById("answer").innerText = output
}
