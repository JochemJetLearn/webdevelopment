let items = {
    "Apple": 0,
    "Strawberry": 0,
    "Grape": 0,
    "Blueberry": 0,
    "Banana": 0,
}

function addfruit() {
    let quantity = Number(document.getElementById("quantity").value)
    let fruit = document.getElementById("Fruits").value
    items[fruit] += quantity

    let result = ""
    let total = 0
    if (items.Apple != 0) {
        result += "<br>Apple (" + items.Apple + "x): " + items.Apple * 1.5
        total += items.Apple * 1.5
    }

    if (items.Strawberry != 0) {
        result += "<br>Strawberry (" + items.Strawberry + "x): " + items.Strawberry * 0.25
        total += items.Strawberry * 0.25
    }

    if (items.Grape != 0) {
        result += "<br>Grape (" + items.Grape + "x): " + items.Grape * 0.1
        total += items.Grape * 0.1
    }

    if (items.Blueberry != 0) {
        result += "<br>Blueberry (" + items.Blueberry + "x): " + items.Blueberry * 0.05
        total += items.Blueberry * 0.05
    }

    if (items.Banana != 0) {
        result += "<br>Banana (" + items.Banana + "x): " + items.Banana * 2
        total += items.Banana * 2
    }

    result += "<br>Total: " + total

    document.getElementById("result").innerHTML = result
}