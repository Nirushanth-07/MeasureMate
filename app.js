const CONVERSION_DATA = {
    length: {
        label: "Length Converter",
        theme: "theme-purple",
        badge: "Length",
        defaultFrom: "km",
        defaultTo: "m",
        units: {
            km: { name: "Kilometers", label: "km", baseRatio: 1000 },
            m: { name: "Meters", label: "m", baseRatio: 1 },
            cm: { name: "Centimeters", label: "cm", baseRatio: 0.01 },
            mm: { name: "Millimeters", label: "mm", baseRatio: 0.001 },
            mi: { name: "Miles", label: "mi", baseRatio: 1609.344 },
            yd: { name: "Yards", label: "yd", baseRatio: 0.9144 },
            ft: { name: "Feet", label: "ft", baseRatio: 0.3048 },
            in: { name: "Inches", label: "in", baseRatio: 0.0254 }
        }
    },
    weight: {
        label: "Weight & Mass Converter",
        theme: "theme-cyan",
        badge: "Weight & Mass",
        defaultFrom: "kg",
        defaultTo: "lb",
        units: {
            t: { name: "Metric Tons", label: "t", baseRatio: 1000 },
            kg: { name: "Kilograms", label: "kg", baseRatio: 1 },
            g: { name: "Grams", label: "g", baseRatio: 0.001 },
            mg: { name: "Milligrams", label: "mg", baseRatio: 0.000001 },
            lb: { name: "Pounds (lbs)", label: "lb", baseRatio: 0.45359237 },
            oz: { name: "Ounces (oz)", label: "oz", baseRatio: 0.028349523125 },
            st: { name: "Stones", label: "st", baseRatio: 6.35029318 }
        }
    },
    temperature: {
        label: "Temperature Converter",
        theme: "theme-orange",
        badge: "Temperature",
        defaultFrom: "C",
        defaultTo: "F",
        units: {
            C: { name: "Celsius", label: "°C", isTemp: true },
            F: { name: "Fahrenheit", label: "°F", isTemp: true },
            K: { name: "Kelvin", label: "K", isTemp: true }
        }
    },
    area: {
        label: "Area Converter",
        theme: "theme-purple",
        badge: "Area",
        defaultFrom: "sq_km",
        defaultTo: "sq_m",
        units: {
            sq_km: { name: "Square Kilometers", label: "km²", baseRatio: 1000000 },
            sq_m: { name: "Square Meters", label: "m²", baseRatio: 1 },
            sq_mi: { name: "Square Miles", label: "mi²", baseRatio: 2589988.11 },
            acre: { name: "Acres", label: "ac", baseRatio: 4046.85642 },
            hectare: { name: "Hectares", label: "ha", baseRatio: 10000 }
        }
    },
    volume: {
        label: "Volume Converter",
        theme: "theme-cyan",
        badge: "Volume",
        defaultFrom: "L",
        defaultTo: "ml",
        units: {
            m3: { name: "Cubic Meters", label: "m³", baseRatio: 1000 },
            L: { name: "Liters", label: "L", baseRatio: 1 },
            ml: { name: "Milliliters", label: "mL", baseRatio: 0.001 },
            gal: { name: "Gallons (US)", label: "gal", baseRatio: 3.78541178 },
            qt: { name: "Quarts (US)", label: "qt", baseRatio: 0.946352946 },
            cup: { name: "Cups (US)", label: "cup", baseRatio: 0.236588236 }
        }
    },
    data: {
        label: "Data Storage Converter",
        theme: "theme-orange",
        badge: "Data Storage",
        defaultFrom: "GB",
        defaultTo: "MB",
        units: {
            TB: { name: "Terabytes", label: "TB", baseRatio: 1099511627776 },
            GB: { name: "Gigabytes", label: "GB", baseRatio: 1073741824 },
            MB: { name: "Megabytes", label: "MB", baseRatio: 1048576 },
            KB: { name: "Kilobytes", label: "KB", baseRatio: 1024 },
            B: { name: "Bytes", label: "B", baseRatio: 1 }
        }
    },
    speed: {
        label: "Speed Converter",
        theme: "theme-purple",
        badge: "Speed",
        defaultFrom: "kmh",
        defaultTo: "mph",
        units: {
            mps: { name: "Meters per second", label: "m/s", baseRatio: 1 },
            kmh: { name: "Kilometers per hour", label: "km/h", baseRatio: 1 / 3.6 },
            mph: { name: "Miles per hour", label: "mph", baseRatio: 0.44704 },
            knot: { name: "Knots", label: "kn", baseRatio: 0.514444 }
        }
    },
    time: {
        label: "Time Converter",
        theme: "theme-cyan",
        badge: "Time",
        defaultFrom: "day",
        defaultTo: "hour",
        units: {
            yr: { name: "Years (Common)", label: "yr", baseRatio: 31536000 },
            wk: { name: "Weeks", label: "wk", baseRatio: 604800 },
            day: { name: "Days", label: "d", baseRatio: 86400 },
            hour: { name: "Hours", label: "hr", baseRatio: 3600 },
            min: { name: "Minutes", label: "min", baseRatio: 60 },
            sec: { name: "Seconds", label: "s", baseRatio: 1 }
        }
    }
};

const categoryGrid = document.getElementById("category-selector-grid");
const currentCategoryLabel = document.getElementById("current-category-label");
const categoryBadge = document.getElementById("category-badge");
const valFromEl = document.getElementById("val-from");
const valToEl = document.getElementById("val-to");
const unitFromEl = document.getElementById("unit-from");
const unitToEl = document.getElementById("unit-to");
const fullnameFromEl = document.getElementById("fullname-from");
const fullnameToEl = document.getElementById("fullname-to");
const btnSwap = document.getElementById("btn-swap");
const formulaMathEl = document.getElementById("formula-math-display");
const formulaTextEl = document.getElementById("formula-text-display");
const historyContainer = document.getElementById("history-container");
const btnClearHistory = document.getElementById("btn-clear-history");
const btnCopyFrom = document.getElementById("btn-copy-from");
const btnCopyTo = document.getElementById("btn-copy-to");

let activeCategory = "length";
let activeCategoryUnits = CONVERSION_DATA.length.units;
let historyLog = [];
let historySaveTimeout = null;

function convert(value, fromKey, toKey) {
    if (fromKey === toKey) return value;
    
    if (activeCategory === "temperature") {
        return convertTemperature(value, fromKey, toKey);
    }
    
    const fromUnit = activeCategoryUnits[fromKey];
    const toUnit = activeCategoryUnits[toKey];
    if (!fromUnit || !toUnit) return 0;
    
    const baseValue = value * fromUnit.baseRatio;
    return baseValue / toUnit.baseRatio;
}

function convertTemperature(value, from, to) {
    let celsius;
    if (from === "C") {
        celsius = value;
    } else if (from === "F") {
        celsius = (value - 32) * 5 / 9;
    } else if (from === "K") {
        celsius = value - 273.15;
    }
    
    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return (celsius * 9 / 5) + 32;
    } else if (to === "K") {
        return celsius + 273.15;
    }
    return value;
}

function formatNumber(num) {
    if (num === 0) return "0";
    if (isNaN(num) || num === null) return "";
    
    if (Number.isInteger(num)) return num.toString();
    
    const fixed = parseFloat(num.toFixed(8));
    
    if (Math.abs(fixed) < 1e-8 && fixed !== 0) {
        return num.toExponential(4);
    }
    return fixed.toString();
}

function executeConversion(fromDirection = true) {
    const fromKey = unitFromEl.value;
    const toKey = unitToEl.value;
    
    if (fromDirection) {
        const val = parseFloat(valFromEl.value);
        if (isNaN(val)) {
            valToEl.value = "";
            return;
        }
        const converted = convert(val, fromKey, toKey);
        valToEl.value = formatNumber(converted);
    } else {
        const val = parseFloat(valToEl.value);
        if (isNaN(val)) {
            valFromEl.value = "";
            return;
        }
        const converted = convert(val, toKey, fromKey);
        valFromEl.value = formatNumber(converted);
    }
    
    updateFormulaBreakdown();
    debounceHistoryLog();
}

function updateFormulaBreakdown() {
    const fromKey = unitFromEl.value;
    const toKey = unitToEl.value;
    
    if (activeCategory === "temperature") {
        const details = getTemperatureFormulaDetails(fromKey, toKey);
        formulaMathEl.textContent = details.math;
        formulaTextEl.textContent = details.text;
        return;
    }
    
    const fromUnit = activeCategoryUnits[fromKey];
    const toUnit = activeCategoryUnits[toKey];
    if (!fromUnit || !toUnit) return;
    
    if (fromKey === toKey) {
        formulaMathEl.textContent = `1 ${fromUnit.label} = 1 ${toUnit.label}`;
        formulaTextEl.textContent = "Units are identical. No conversion is needed.";
        return;
    }
    
    const multiplier = fromUnit.baseRatio / toUnit.baseRatio;
    let formattedMult = multiplier;
    if (multiplier < 0.0001 || multiplier > 100000) {
        formattedMult = multiplier.toExponential(4);
    } else {
        formattedMult = Number(multiplier.toFixed(8)).toString();
    }
    
    formulaMathEl.textContent = `1 ${fromUnit.label} = ${formattedMult} ${toUnit.label}`;
    formulaTextEl.textContent = `To convert ${fromUnit.name} to ${toUnit.name}, multiply the value by ${formattedMult}.`;
}

function getTemperatureFormulaDetails(from, to) {
    if (from === to) return { math: "1 °C = 1 °C", text: "Units are identical. No conversion is needed." };
    if (from === "C" && to === "F") return { math: "°F = (°C × 9/5) + 32", text: "Multiply the Celsius temperature by 9/5 (or 1.8) and then add 32." };
    if (from === "F" && to === "C") return { math: "°C = (°F - 32) × 5/9", text: "Subtract 32 from the Fahrenheit temperature and then multiply by 5/9." };
    if (from === "C" && to === "K") return { math: "K = °C + 273.15", text: "Add 273.15 to the Celsius temperature." };
    if (from === "K" && to === "C") return { math: "°C = K - 273.15", text: "Subtract 273.15 from the Kelvin temperature." };
    if (from === "F" && to === "K") return { math: "K = (°F - 32) × 5/9 + 273.15", text: "Subtract 32 from Fahrenheit, multiply by 5/9, then add 273.15." };
    if (from === "K" && to === "F") return { math: "°F = (K - 273.15) × 9/5 + 32", text: "Subtract 273.15 from Kelvin, multiply by 9/5, then add 32." };
}

function setCategory(catKey) {
    activeCategory = catKey;
    const catData = CONVERSION_DATA[catKey];
    activeCategoryUnits = catData.units;
    
    document.querySelectorAll(".category-btn").forEach(btn => {
        if (btn.dataset.category === catKey) {
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
        } else {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        }
    });
    
    currentCategoryLabel.textContent = catData.label;
    categoryBadge.textContent = catData.badge;
    
    document.body.className = catData.theme;
    
    categoryBadge.className = "badge";
    if (catData.theme === "theme-purple") categoryBadge.classList.add("badge-purple");
    if (catData.theme === "theme-cyan") categoryBadge.classList.add("badge-cyan");
    if (catData.theme === "theme-orange") categoryBadge.classList.add("badge-orange");
    
    populateDropdowns(catData.defaultFrom, catData.defaultTo);
    
    valFromEl.value = "1";
    executeConversion(true);
}

function populateDropdowns(defaultFrom, defaultTo) {
    unitFromEl.innerHTML = "";
    unitToEl.innerHTML = "";
    
    for (const [key, unit] of Object.entries(activeCategoryUnits)) {
        const optFrom = document.createElement("option");
        optFrom.value = key;
        optFrom.textContent = `${unit.name} (${unit.label})`;
        unitFromEl.appendChild(optFrom);
        
        const optTo = document.createElement("option");
        optTo.value = key;
        optTo.textContent = `${unit.name} (${unit.label})`;
        unitToEl.appendChild(optTo);
    }
    
    unitFromEl.value = defaultFrom;
    unitToEl.value = defaultTo;
    
    syncFullnameLabels();
}

function syncFullnameLabels() {
    fullnameFromEl.textContent = activeCategoryUnits[unitFromEl.value].name;
    fullnameToEl.textContent = activeCategoryUnits[unitToEl.value].name;
}

function loadHistory() {
    const raw = localStorage.getItem("measuremate_history");
    if (raw) {
        try {
            historyLog = JSON.parse(raw);
            renderHistory();
        } catch (e) {
            historyLog = [];
        }
    }
}

function debounceHistoryLog() {
    if (historySaveTimeout) clearTimeout(historySaveTimeout);
    
    historySaveTimeout = setTimeout(() => {
        saveCurrentToHistory();
    }, 1200);
}

function saveCurrentToHistory() {
    const valFrom = parseFloat(valFromEl.value);
    const valTo = parseFloat(valToEl.value);
    if (isNaN(valFrom) || isNaN(valTo)) return;
    
    const uFrom = unitFromEl.value;
    const uTo = unitToEl.value;
    
    if (historyLog.length > 0) {
        const last = historyLog[0];
        if (last.category === activeCategory && 
            last.valFrom === valFrom && 
            last.unitFrom === uFrom && 
            last.unitTo === uTo) {
            return;
        }
    }
    
    const entry = {
        id: Date.now(),
        category: activeCategory,
        valFrom: valFrom,
        unitFrom: uFrom,
        valTo: valTo,
        unitTo: uTo
    };
    
    historyLog.unshift(entry);
    if (historyLog.length > 20) historyLog.pop();
    
    localStorage.setItem("measuremate_history", JSON.stringify(historyLog));
    renderHistory();
}

function renderHistory() {
    historyContainer.innerHTML = "";
    
    if (historyLog.length === 0) {
        const empty = document.createElement("li");
        empty.className = "history-empty";
        empty.textContent = "Your recent conversions will appear here.";
        historyContainer.appendChild(empty);
        return;
    }
    
    historyLog.forEach(entry => {
        const item = document.createElement("li");
        item.className = "history-item";
        item.dataset.id = entry.id;
        
        const uFromSym = CONVERSION_DATA[entry.category].units[entry.unitFrom].label;
        const uToSym = CONVERSION_DATA[entry.category].units[entry.unitTo].label;
        
        item.innerHTML = `
            <div class="history-item-content">
                <span class="hist-val">${formatNumber(entry.valFrom)}</span> <span>${uFromSym}</span>
                <span class="hist-arrow">&rarr;</span>
                <span class="hist-val">${formatNumber(entry.valTo)}</span> <span>${uToSym}</span>
            </div>
            <div class="history-item-cat">${CONVERSION_DATA[entry.category].badge}</div>
        `;
        
        item.addEventListener("click", () => {
            restoreHistoryEntry(entry);
        });
        
        historyContainer.appendChild(item);
    });
}

function restoreHistoryEntry(entry) {
    if (activeCategory !== entry.category) {
        setCategory(entry.category);
    }
    
    unitFromEl.value = entry.unitFrom;
    unitToEl.value = entry.unitTo;
    syncFullnameLabels();
    
    valFromEl.value = entry.valFrom;
    executeConversion(true);
}

function clearHistory() {
    historyLog = [];
    localStorage.removeItem("measuremate_history");
    renderHistory();
}

async function copyValueToClipboard(inputElement, buttonElement) {
    const val = inputElement.value;
    if (!val) return;
    
    try {
        await navigator.clipboard.writeText(val);
        
        buttonElement.classList.add("copied");
        setTimeout(() => {
            buttonElement.classList.remove("copied");
        }, 1500);
        
    } catch (err) {
        console.error("Clipboard copy failed: ", err);
    }
}

categoryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".category-btn");
    if (!btn) return;
    
    const cat = btn.dataset.category;
    if (cat && cat !== activeCategory) {
        if (historySaveTimeout) {
            clearTimeout(historySaveTimeout);
            saveCurrentToHistory();
        }
        setCategory(cat);
    }
});

valFromEl.addEventListener("input", () => executeConversion(true));
valToEl.addEventListener("input", () => executeConversion(false));

unitFromEl.addEventListener("change", () => {
    syncFullnameLabels();
    executeConversion(true);
});
unitToEl.addEventListener("change", () => {
    syncFullnameLabels();
    executeConversion(true);
});

btnSwap.addEventListener("click", () => {
    btnSwap.classList.add("rotating");
    
    const fromVal = unitFromEl.value;
    const toVal = unitToEl.value;
    
    unitFromEl.value = toVal;
    unitToEl.value = fromVal;
    
    syncFullnameLabels();
    
    executeConversion(true);
    
    setTimeout(() => {
        btnSwap.classList.remove("rotating");
    }, 400);
});

btnCopyFrom.addEventListener("click", () => copyValueToClipboard(valFromEl, btnCopyFrom));
btnCopyTo.addEventListener("click", () => copyValueToClipboard(valToEl, btnCopyTo));

btnClearHistory.addEventListener("click", clearHistory);

document.addEventListener("DOMContentLoaded", () => {
    setCategory("length");
    loadHistory();
});
