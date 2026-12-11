
/* =================================
   CALCULATION HISTORY
================================= */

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


/* =================================
   COMMON FUNCTIONS
================================= */

function getNumber(id) {
    const element = document.getElementById(id);

    if (!element || element.value.trim() === "") {
        return null;
    }

    const number = Number(element.value);

    return Number.isFinite(number) ? number : null;
}

function showResult(elementId, message, isError = false) {
    const result = document.getElementById(elementId);

    if (!result) return;

    result.textContent = message;
    result.classList.toggle("result-error", isError);
}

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

function finishCalculation(id, name, message) {
    showResult(id, message);
    saveHistory(name, message);
}


/* =================================
   DISPLAY HISTORY
================================= */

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

    calculationHistory.forEach(function(item) {
        const div = document.createElement("div");
        div.className = "history-item";

        const title = document.createElement("strong");
        title.textContent = item.name;

        const result = document.createElement("p");
        result.textContent = item.result;

        const time = document.createElement("span");
        time.className = "history-time";
        time.textContent = item.time;

        div.append(title, result, time);
        historyList.appendChild(div);
    });
}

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


/* =================================
   1. OHM'S LAW
================================= */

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

    if (entered.some(value => value < 0)) {
        showResult("ohmResult", "Values cannot be negative.", true);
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

    finishCalculation("ohmResult", "Ohm's Law", message);
}


/* =================================
   2. POWER CALCULATOR
================================= */

function calculatePower() {
    const voltage = getNumber("powerVoltage");
    const current = getNumber("powerCurrent");

    if (voltage === null || current === null) {
        showResult("powerResult", "Please enter both values.", true);
        return;
    }

    if (voltage < 0 || current < 0) {
        showResult("powerResult", "Values cannot be negative.", true);
        return;
    }

    const power = voltage * current;
    const message = `Power = ${power.toFixed(2)} W`;

    finishCalculation("powerResult", "Power Calculator", message);
}


/* =================================
   3. RESISTANCE CALCULATOR
================================= */

function calculateResistance() {
    const voltage = getNumber("resVoltage");
    const current = getNumber("resCurrent");

    if (voltage === null || current === null) {
        showResult("resResult", "Please enter both values.", true);
        return;
    }

    if (voltage < 0 || current <= 0) {
        showResult(
            "resResult",
            "Voltage must be non-negative and current must be positive.",
            true
        );
        return;
    }

    const resistance = voltage / current;
    const message = `Resistance = ${resistance.toFixed(2)} Ω`;

    finishCalculation("resResult", "Resistance Calculator", message);
}


/* =================================
   4. VOLTAGE CALCULATOR
================================= */

function calculateVoltage() {
    const current = getNumber("voltCurrent");
    const resistance = getNumber("voltResistance");

    if (current === null || resistance === null) {
        showResult("voltResult", "Please enter both values.", true);
        return;
    }

    if (current < 0 || resistance < 0) {
        showResult("voltResult", "Values cannot be negative.", true);
        return;
    }

    const voltage = current * resistance;
    const message = `Voltage = ${voltage.toFixed(2)} V`;

    finishCalculation("voltResult", "Voltage Calculator", message);
}


/* =================================
   5. CURRENT CALCULATOR
================================= */

function calculateCurrent() {
    const voltage = getNumber("currVoltage");
    const resistance = getNumber("currResistance");

    if (voltage === null || resistance === null) {
        showResult("currResult", "Please enter both values.", true);
        return;
    }

    if (voltage < 0 || resistance <= 0) {
        showResult(
            "currResult",
            "Voltage must be non-negative and resistance must be positive.",
            true
        );
        return;
    }

    const current = voltage / resistance;
    const message = `Current = ${current.toFixed(2)} A`;

    finishCalculation("currResult", "Current Calculator", message);
}


/* =================================
   6. TEMPERATURE CONVERTER
================================= */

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

    const message =
        `Converted Temperature = ${result.toFixed(2)} ${unit}`;

    finishCalculation(
        "temperatureResult",
        "Temperature Converter",
        message
    );
}


/* =================================
   7. SERIES AND PARALLEL RESISTANCE
================================= */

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

    finishCalculation(
        "combinationResult",
        "Series & Parallel Resistance",
        message
    );
}


/* =================================
   8. AC POWER CALCULATOR
================================= */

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

    finishCalculation(
        "acPowerResult",
        "AC Power Calculator",
        message
    );
}


/* =================================
   9. THREE-PHASE POWER CALCULATOR
================================= */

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

    finishCalculation(
        "threePhaseResult",
        "3-Phase Power Calculator",
        message
    );
}


/* =================================
   10. ENERGY CONSUMPTION CALCULATOR
================================= */

function calculateEnergy() {
    const power = getNumber("energyPower");
    const time = getNumber("energyTime");
    const rate = getNumber("electricityRate");

    if (power === null || time === null || rate === null) {
        showResult(
            "energyResult",
            "Please enter power, usage time and electricity rate.",
            true
        );
        return;
    }

    if (power < 0 || time < 0 || rate < 0) {
        showResult(
            "energyResult",
            "Values cannot be negative.",
            true
        );
        return;
    }

    const energy = (power * time) / 1000;
    const cost = energy * rate;

    const message =
        `Energy Consumption = ${energy.toFixed(3)} kWh | ` +
        `Estimated Cost = ₹${cost.toFixed(2)}`;

    finishCalculation(
        "energyResult",
        "Energy Consumption Calculator",
        message
    );
}


/* =================================
   11. ELECTRICITY BILL ESTIMATOR
================================= */

function calculateBill() {
    const units = getNumber("billUnits");
    const rate = getNumber("billRate");
    const fixedCharge = getNumber("fixedCharge");

    if (units === null || rate === null || fixedCharge === null) {
        showResult(
            "billResult",
            "Please enter units, rate and fixed charge.",
            true
        );
        return;
    }

    if (units < 0 || rate < 0 || fixedCharge < 0) {
        showResult(
            "billResult",
            "Values cannot be negative.",
            true
        );
        return;
    }

    const energyCharge = units * rate;
    const totalBill = energyCharge + fixedCharge;

    const message =
        `Energy Charge = ₹${energyCharge.toFixed(2)} | ` +
        `Fixed Charge = ₹${fixedCharge.toFixed(2)} | ` +
        `Estimated Total = ₹${totalBill.toFixed(2)}`;

    finishCalculation(
        "billResult",
        "Electricity Bill Estimator",
        message
    );
}


/* =================================
   12. BATTERY BACKUP CALCULATOR
================================= */

function calculateBatteryBackup() {
    const voltage = getNumber("batteryVoltage");
    const capacity = getNumber("batteryCapacity");
    const load = getNumber("batteryLoad");
    const efficiency = getNumber("batteryEfficiency");

    if (
        voltage === null ||
        capacity === null ||
        load === null ||
        efficiency === null
    ) {
        showResult(
            "batteryResult",
            "Please enter all battery values.",
            true
        );
        return;
    }

    if (voltage <= 0 || capacity <= 0 || load <= 0) {
        showResult(
            "batteryResult",
            "Voltage, capacity and load must be greater than zero.",
            true
        );
        return;
    }

    if (efficiency <= 0 || efficiency > 100) {
        showResult(
            "batteryResult",
            "Efficiency must be between 1 and 100.",
            true
        );
        return;
    }

    const batteryEnergy = voltage * capacity;
    const usableEnergy = batteryEnergy * (efficiency / 100);
    const backupHours = usableEnergy / load;

    const hours = Math.floor(backupHours);
    const minutes = Math.round((backupHours - hours) * 60);

    const message =
        `Battery Energy = ${batteryEnergy.toFixed(2)} Wh | ` +
        `Estimated Backup = ${hours} hours ${minutes} minutes`;

    finishCalculation(
        "batteryResult",
        "Battery Backup Calculator",
        message
    );
}


/* =================================
   13. ELECTRICAL UNIT CONVERTER
================================= */

const unitOptions = {
    voltage: {
        V: 1,
        mV: 0.001,
        kV: 1000
    },

    current: {
        A: 1,
        mA: 0.001,
        kA: 1000
    },

    resistance: {
        "Ω": 1,
        "kΩ": 1000,
        "MΩ": 1000000
    },

    power: {
        W: 1,
        kW: 1000,
        MW: 1000000,
        hp: 745.699872
    }
};

function updateUnitOptions() {
    const category = document.getElementById("unitCategory").value;
    const fromSelect = document.getElementById("unitFrom");
    const toSelect = document.getElementById("unitTo");

    fromSelect.replaceChildren();
    toSelect.replaceChildren();

    const units = Object.keys(unitOptions[category]);

    units.forEach(function(unit) {
        const fromOption = document.createElement("option");
        fromOption.value = unit;
        fromOption.textContent = unit;

        const toOption = document.createElement("option");
        toOption.value = unit;
        toOption.textContent = unit;

        fromSelect.appendChild(fromOption);
        toSelect.appendChild(toOption);
    });

    if (units.length > 1) {
        toSelect.selectedIndex = 1;
    }
}

function convertElectricalUnit() {
    const value = getNumber("unitValue");
    const category = document.getElementById("unitCategory").value;
    const fromUnit = document.getElementById("unitFrom").value;
    const toUnit = document.getElementById("unitTo").value;

    if (value === null) {
        showResult("unitResult", "Please enter a valid value.", true);
        return;
    }

    const units = unitOptions[category];

    const baseValue = value * units[fromUnit];
    const convertedValue = baseValue / units[toUnit];

    const message =
        `${value} ${fromUnit} = ${convertedValue.toFixed(6)} ${toUnit}`;

    finishCalculation(
        "unitResult",
        "Electrical Unit Converter",
        message
    );
}


/* =================================
   14. CALCULATOR SEARCH
================================= */

function searchCalculators() {
    const searchInput = document.getElementById("calculatorSearch");
    const sections = document.querySelectorAll(
        ".calculator-section[data-title]"
    );
    const noResults = document.getElementById("noSearchResults");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    sections.forEach(function(section) {
        const title = section.dataset.title.toLowerCase();
        const heading = section.querySelector("h2").textContent.toLowerCase();

        const matches =
            title.includes(searchText) ||
            heading.includes(searchText);

        section.hidden = !matches;

        if (matches) {
            visibleCount++;
        }
    });

    noResults.hidden = visibleCount !== 0;
}


/* =================================
   PAGE INITIALIZATION
================================= */

document.addEventListener("DOMContentLoaded", function() {
    displayHistory();

    updateUnitOptions();

    const searchInput = document.getElementById("calculatorSearch");

    if (searchInput) {
        searchInput.addEventListener("input", searchCalculators);
    }
});
