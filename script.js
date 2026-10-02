function calculateOhm() {
    let voltage = document.getElementById("voltage").value;
    let current = document.getElementById("current").value;
    let resistance = document.getElementById("resistance").value;

    if (voltage !== "" && current !== "") {
        if (Number(current) === 0) {
            document.getElementById("ohmResult").innerHTML =
                "Current cannot be zero.";
            return;
        }

        let r = Number(voltage) / Number(current);

        document.getElementById("ohmResult").innerHTML =
            "Resistance = " + r.toFixed(2) + " Ω";
    }

    else if (current !== "" && resistance !== "") {
        let v = Number(current) * Number(resistance);

        document.getElementById("ohmResult").innerHTML =
            "Voltage = " + v.toFixed(2) + " V";
    }

    else if (voltage !== "" && resistance !== "") {
        if (Number(resistance) === 0) {
            document.getElementById("ohmResult").innerHTML =
                "Resistance cannot be zero.";
            return;
        }

        let i = Number(voltage) / Number(resistance);

        document.getElementById("ohmResult").innerHTML =
            "Current = " + i.toFixed(2) + " A";
    }

    else {
        document.getElementById("ohmResult").innerHTML =
            "Please enter any two values.";
    }
}


function calculatePower() {
    let voltage = document.getElementById("powerVoltage").value;
    let current = document.getElementById("powerCurrent").value;

    if (voltage !== "" && current !== "") {
        let power = Number(voltage) * Number(current);

        document.getElementById("powerResult").innerHTML =
            "Power = " + power.toFixed(2) + " W";
    }

    else {
        document.getElementById("powerResult").innerHTML =
            "Please enter voltage and current.";
    }
}


function calculateResistance() {
    let voltage = document.getElementById("resVoltage").value;
    let current = document.getElementById("resCurrent").value;

    if (voltage !== "" && current !== "") {
        if (Number(current) === 0) {
            document.getElementById("resResult").innerHTML =
                "Current cannot be zero.";
            return;
        }

        let resistance = Number(voltage) / Number(current);

        document.getElementById("resResult").innerHTML =
            "Resistance = " + resistance.toFixed(2) + " Ω";
    }

    else {
        document.getElementById("resResult").innerHTML =
            "Please enter voltage and current.";
    }
}


function calculateVoltage() {
    let current = document.getElementById("voltCurrent").value;
    let resistance = document.getElementById("voltResistance").value;

    if (current !== "" && resistance !== "") {
        let voltage = Number(current) * Number(resistance);

        document.getElementById("voltResult").innerHTML =
            "Voltage = " + voltage.toFixed(2) + " V";
    }

    else {
        document.getElementById("voltResult").innerHTML =
            "Please enter current and resistance.";
    }
}


function calculateCurrent() {
    let voltage = document.getElementById("currVoltage").value;
    let resistance = document.getElementById("currResistance").value;

    if (voltage !== "" && resistance !== "") {
        if (Number(resistance) === 0) {
            document.getElementById("currResult").innerHTML =
                "Resistance cannot be zero.";
            return;
        }

        let current = Number(voltage) / Number(resistance);

        document.getElementById("currResult").innerHTML =
            "Current = " + current.toFixed(2) + " A";
    }

    else {
        document.getElementById("currResult").innerHTML =
            "Please enter voltage and resistance.";
    }
}


function convertTemperature() {
    let temperature = document.getElementById("temperature").value;
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    if (temperature === "") {
        document.getElementById("temperatureResult").innerHTML =
            "Please enter a temperature.";
        return;
    }

    let value = Number(temperature);
    let result;

    if (from === "C" && to === "F") {
        result = (value * 9 / 5) + 32;
    }

    else if (from === "C" && to === "K") {
        result = value + 273.15;
    }

    else if (from === "F" && to === "C") {
        result = (value - 32) * 5 / 9;
    }

    else if (from === "F" && to === "K") {
        result = (value - 32) * 5 / 9 + 273.15;
    }

    else if (from === "K" && to === "C") {
        result = value - 273.15;
    }

    else if (from === "K" && to === "F") {
        result = (value - 273.15) * 9 / 5 + 32;
    }

    else {
        result = value;
    }

    document.getElementById("temperatureResult").innerHTML =
        "Result = " + result.toFixed(2);
}