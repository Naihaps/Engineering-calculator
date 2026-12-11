
/* CALCULATION HISTORY */

let calculationHistory = [];

try {
    const savedHistory = localStorage.getItem("calculationHistory");
    calculationHistory = savedHistory ? JSON.parse(savedHistory) : [];

    if (!Array.isArray(calculationHistory)) {
        calculationHistory = [];
    }
} catch (error) {
    calculationHistory = [];
}


/* RESULT DISPLAY */

function showResult(elementId, message, isError = false) {
    const result = document.getElementById(elementId);

    result.textContent = message;
    result.classList.toggle("result-error", isError);
}


/* INPUT VALIDATION */

function getNumber(id) {
    const value = document.getElementById(id).value.trim();

    if (value === "") {
        return null;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return null;
    }

    return number;
}


/* SAVE HISTORY */

function saveHistory(name, result) {

    const item = {
        name: name,
        result: result,
        time: new Date().toLocaleString()
    };

    calculationHistory.unshift(item);

    calculationHistory = calculationHistory.slice(0, 50);

    try {
        localStorage.setItem(
            "calculationHistory",
            JSON.stringify(calculationHistory)
        );
    } catch (error) {
        console.error("Unable to save history:", error);
    }

    displayHistory();
}


/* DISPLAY HISTORY */

function displayHistory() {

    const historyList = document.getElementById("historyList");

    if (!historyList) return;

    historyList.replaceChildren();

    if (calculationHistory.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No calculations yet.";

        historyList.appendChild(message);
        return;
    }

    calculationHistory.forEach(function (item) {

        const div = document.createElement("div");
        div.className = "history-item";

        const title = document.createElement("strong");
        title.textContent = item.name;

        const result = document.createElement("p");
        result.textContent = item.result;

        const time = document.createElement("span");
        time.className = "history-time";
        time.textContent = item.time;

        div.appendChild(title);
        div.appendChild(result);
        div.appendChild(time);

        historyList.appendChild(div);

    });
}


/* CLEAR HISTORY */

function clearHistory() {

    if (calculationHistory.length === 0) {
        alert("No history to clear.");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to clear all calculation history?"
    );

    if (!confirmClear) return;

    calculationHistory = [];

    localStorage.removeItem("calculationHistory");

    displayHistory();

}


/* 1. OHM'S LAW */

function calculateOhm() {

    const voltage = getNumber("voltage");
    const current = getNumber("current");
    const resistance = getNumber("resistance");

    const values = [voltage, current, resistance];
    const entered = values.filter(value => value !== null);

    if (entered.length !== 2) {
        showResult(
            "ohmResult",
            "Enter exactly two values to calculate the third.",
            true
        );
        return;
    }

    let message = "";

    if (voltage !== null && current !== null) {

        if (current === 0) {
            showResult("ohmResult", "Current cannot be zero.", true);
            return;
        }

        const result = voltage / current;
        message = `Resistance = ${result.toFixed(2)} Ω`;

    } else if (voltage !== null && resistance !== null) {

        if (resistance === 0) {
            showResult("ohmResult", "Resistance cannot be zero.", true);
            return;
        }

        const result = voltage / resistance;
        message = `Current = ${result.toFixed(2)} A`;

    } else {

        const result = current * resistance;
        message = `Voltage = ${result.toFixed(2)} V`;

    }

    showResult("ohmResult", message);
    saveHistory("Ohm's Law", message);

}


/* 2. POWER */

function calculatePower() {

    const voltage = getNumber("powerVoltage");
    const current = getNumber("powerCurrent");

    if (voltage === null || current === null) {
        showResult("powerResult", "Please enter both values.", true);
        return;
    }

    const power = voltage * current;
    const message = `Power = ${power.toFixed(2)} W`;

    showResult("powerResult", message);
    saveHistory("Power Calculator", message);

}


/* 3. RESISTANCE */

function calculateResistance() {

    const voltage = getNumber("resVoltage");
    const current = getNumber("resCurrent");

    if (voltage === null || current === null) {
        showResult("resResult", "Please enter both values.", true);
        return;
    }

    if (current === 0) {
        showResult("resResult", "Current cannot be zero.", true);
        return;
    }

    const resistance = voltage / current;
    const message = `Resistance = ${resistance.toFixed(2)} Ω`;

    showResult("resResult", message);
    saveHistory("Resistance Calculator", message);

}


/* 4. VOLTAGE */

function calculateVoltage() {

    const current = getNumber("voltCurrent");
    const resistance = getNumber("voltResistance");

    if (current === null || resistance === null) {
        showResult("voltResult", "Please enter both values.", true);
        return;
    }

    const voltage = current * resistance;
    const message = `Voltage = ${voltage.toFixed(2)} V`;

    showResult("voltResult", message);
    saveHistory("Voltage Calculator", message);

}


/* 5. CURRENT */

function calculateCurrent() {

    const voltage = getNumber("currVoltage");
    const resistance = getNumber("currResistance");

    if (voltage === null || resistance === null) {
        showResult("currResult", "Please enter both values.", true);
        return;
    }

    if (resistance === 0) {
        showResult("currResult", "Resistance cannot be zero.", true);
        return;
    }

    const current = voltage / resistance;
    const message = `Current = ${current.toFixed(2)} A`;

    showResult("currResult", message);
    saveHistory("Current Calculator", message);

}


/* 6. TEMPERATURE CONVERTER */

function convertTemperature() {

    const temperature = getNumber("temperature");

    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;

    if (temperature === null) {
        showResult(
            "temperatureResult",
            "Please enter a valid temperature.",
            true
        );
        return;
    }

    let celsius;

    if (fromUnit === "C") {
        celsius = temperature;
    } else if (fromUnit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    if (celsius < -273.15) {
        showResult(
            "temperatureResult",
            "Temperature cannot be below absolute zero.",
            true
        );
        return;
    }

    let result;
    let unit;

    if (toUnit === "C") {
        result = celsius;
        unit = "°C";
    } else if (toUnit === "F") {
        result = (celsius * 9 / 5) + 32;
        unit = "°F";
    } else {
        result = celsius + 273.15;
        unit = "K";
    }

    const message = `Converted Temperature = ${result.toFixed(2)} ${unit}`;

    showResult("temperatureResult", message);
    saveHistory("Temperature Converter", message);

}


/* 7. SERIES AND PARALLEL RESISTANCE */

function calculateCombination() {

    const r1 = getNumber("resistor1");
    const r2 = getNumber("resistor2");

    const type = document.getElementById("connectionType").value;

    if (r1 === null || r2 === null) {
        showResult(
            "combinationResult",
            "Please enter both resistance values.",
            true
        );
        return;
    }

    if (r1 < 0 || r2 < 0) {
        showResult(
            "combinationResult",
            "Resistance cannot be negative.",
            true
        );
        return;
    }

    let result;
    let message;

    if (type === "series") {

        result = r1 + r2;
        message = `Series Resistance = ${result.toFixed(2)} Ω`;

    } else {

        if (r1 === 0 || r2 === 0) {
            showResult(
                "combinationResult",
                "Parallel resistance values must be greater than zero.",
                true
            );
            return;
        }

        result = (r1 * r2) / (r1 + r2);
        message = `Parallel Resistance = ${result.toFixed(2)} Ω`;

    }

    showResult("combinationResult", message);
    saveHistory("Series & Parallel Resistance", message);

}


/* 8. AC POWER CALCULATOR */

function calculateACPower() {

    const voltage = getNumber("acVoltage");
    const current = getNumber("acCurrent");
    const pf = getNumber("powerFactor");

    if (voltage === null || current === null || pf === null) {
        showResult(
            "acPowerResult",
            "Please enter voltage, current and power factor.",
            true
        );
        return;
    }

    if (voltage < 0 || current < 0) {
        showResult(
            "acPowerResult",
            "Voltage and current cannot be negative.",
            true
        );
        return;
    }

    if (pf < 0 || pf > 1) {
        showResult(
            "acPowerResult",
            "Power factor must be between 0 and 1.",
            true
        );
        return;
    }

    const apparentPower = voltage * current;
    const realPower = apparentPower * pf;

    const reactivePower = Math.sqrt(
        apparentPower ** 2 - realPower ** 2
    );

    const message =
        `Apparent Power = ${apparentPower.toFixed(2)} VA | ` +
        `Real Power = ${realPower.toFixed(2)} W | ` +
        `Reactive Power = ${reactivePower.toFixed(2)} VAR`;

    showResult("acPowerResult", message);
    saveHistory("AC Power Calculator", message);

}


/* 9. THREE-PHASE POWER CALCULATOR */

function calculateThreePhasePower() {

    const voltage = getNumber("threeVoltage");
    const current = getNumber("threeCurrent");
    const pf = getNumber("threePF");

    if (voltage === null || current === null || pf === null) {
        showResult(
            "threePhaseResult",
            "Please enter voltage, current and power factor.",
            true
        );
        return;
    }

    if (voltage < 0 || current < 0) {
        showResult(
            "threePhaseResult",
            "Voltage and current cannot be negative.",
            true
        );
        return;
    }

    if (pf < 0 || pf > 1) {
        showResult(
            "threePhaseResult",
            "Power factor must be between 0 and 1.",
            true
        );
        return;
    }

    const apparentPower = Math.sqrt(3) * voltage * current;

    const realPower = apparentPower * pf;

    const reactivePower = Math.sqrt(
        apparentPower ** 2 - realPower ** 2
    );

    const message =
        `Apparent Power = ${(apparentPower / 1000).toFixed(2)} kVA | ` +
        `Real Power = ${(realPower / 1000).toFixed(2)} kW | ` +
        `Reactive Power = ${(reactivePower / 1000).toFixed(2)} kVAR`;

    showResult("threePhaseResult", message);

    saveHistory("3-Phase Power Calculator", message);

}


/* LOAD HISTORY WHEN PAGE OPENS */

document.addEventListener("DOMContentLoaded", displayHistory);
