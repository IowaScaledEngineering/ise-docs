(function () {
    "use strict";

    // Matches PROBABILITY_MAX in ckt-defect firmware (common.h)
    var PROBABILITY_MAX = 1000000;

    var DEFECT_SLOTS = [
        { id: 1, label: "Hot Journal",        factory: 125,  ops: 12000 },
        { id: 2, label: "Hot Wheel",          factory: 125,  ops: 15000 },
        { id: 3, label: "High Impact Wheel",  factory: 150,  ops: 12000 },
        { id: 4, label: "Dragging Equipment", factory: 250,  ops: 20000 },
        { id: 5, label: "High Load",          factory: "",   ops: ""   },
        { id: 6, label: "Wide Load",          factory: "",   ops: ""   },
        { id: 7, label: "Custom Defect 7",    factory: "",   ops: ""   },
        { id: 8, label: "Custom Defect 8",    factory: "",   ops: ""   },
        { id: 9, label: "Custom Defect 9",    factory: "",   ops: ""   },
        { id: 10, label: "Custom Defect 10",  factory: "",   ops: ""   }
    ];

    function comb(n, r) {
        if (r < 0 || r > n) return 0;
        if (r > n / 2) r = n - r;
        var res = 1;
        for (var i = 1; i <= r; i++) {
            res = (res * (n - r + i)) / i;
        }
        return res;
    }

    function formatPct(prob, decimals) {
        var clamped = Math.max(0, Math.min(1, prob));
        return (clamped * 100).toFixed(decimals) + "%";
    }

    function formatFrequency(prob) {
        if (prob <= 0) return "Never";
        var every = 1 / prob;
        if (every < 1.05) return "Nearly every train";
        if (every < 10) return "~1 in " + every.toFixed(1) + " trains";
        return "~1 in " + Math.round(every).toLocaleString() + " trains";
    }

    function initDefectSim() {
        var root = document.getElementById("defect-sim-app");
        if (!root || root.dataset.initialized === "true") return;
        root.dataset.initialized = "true";

        var axlesInput = document.getElementById("sim-axles");
        var carsHint = document.getElementById("sim-cars-hint");
        var defectsContainer = document.getElementById("sim-defects-container");

        var pAxleEl = document.getElementById("sim-p-axle");
        var resCleanEl = document.getElementById("sim-res-clean");
        var res1El = document.getElementById("sim-res-1");
        var res2El = document.getElementById("sim-res-2");
        var res3PlusEl = document.getElementById("sim-res-3plus");
        var resAnyEl = document.getElementById("sim-res-any");
        var resFreqEl = document.getElementById("sim-res-freq");

        defectsContainer.innerHTML = "";
        DEFECT_SLOTS.forEach(function (slot) {
            var row = document.createElement("div");
            row.className = "defect-sim__row";

            var lbl = document.createElement("label");
            lbl.className = "defect-sim__defect-label";
            lbl.setAttribute("for", "sim-rate-" + slot.id);
            lbl.textContent = slot.label;

            var inp = document.createElement("input");
            inp.type = "number";
            inp.id = "sim-rate-" + slot.id;
            inp.min = "0";
            inp.max = "999999";
            inp.step = "1";
            inp.placeholder = "Disabled";
            inp.value = slot.factory === "" ? "" : String(slot.factory);
            inp.addEventListener("input", calculate);

            row.appendChild(lbl);
            row.appendChild(inp);
            defectsContainer.appendChild(row);
        });

        function applyPreset(mode) {
            DEFECT_SLOTS.forEach(function (slot) {
                var inp = document.getElementById("sim-rate-" + slot.id);
                if (!inp) return;
                if (mode === "factory") {
                    inp.value = slot.factory === "" ? "" : String(slot.factory);
                } else if (mode === "ops") {
                    inp.value = slot.ops === "" ? "" : String(slot.ops);
                } else {
                    inp.value = "";
                }
            });
            calculate();
        }

        var btnFactory = document.getElementById("sim-preset-factory");
        var btnOps = document.getElementById("sim-preset-ops");
        var btnClear = document.getElementById("sim-preset-clear");

        if (btnFactory) btnFactory.addEventListener("click", function () { applyPreset("factory"); });
        if (btnOps) btnOps.addEventListener("click", function () { applyPreset("ops"); });
        if (btnClear) btnClear.addEventListener("click", function () { applyPreset("clear"); });
        if (axlesInput) axlesInput.addEventListener("input", calculate);

        function calculate() {
            var n = parseInt(axlesInput.value, 10);
            if (isNaN(n) || n < 0) n = 0;

            if (carsHint) {
                if (n > 0) {
                    var cars = Math.round((n / 4) * 10) / 10;
                    carsHint.textContent = "Approx. " + cars + " four-axle cars";
                } else {
                    carsHint.textContent = "Enter a number of axles (1 to 1000)";
                }
            }

            // Collect active defect rates (> 0)
            var rates = [];
            DEFECT_SLOTS.forEach(function (slot) {
                var inp = document.getElementById("sim-rate-" + slot.id);
                var val = inp ? parseInt(inp.value, 10) : 0;
                if (!isNaN(val) && val > 0) {
                    if (val > 999999) val = 999999;
                    rates.push(val);
                }
            });

            // Firmware sorts defects descending by axleRate (rarest checked first)
            rates.sort(function (a, b) { return b - a; });

            // Sequential probability masking matching firmware early-break per axle
            var pAxle = 0.0;
            var currentCleanProb = 1.0;

            for (var i = 0; i < rates.length; i++) {
                var threshold = Math.floor(PROBABILITY_MAX / rates[i]);
                var pDefect = threshold / PROBABILITY_MAX;
                pAxle += currentCleanProb * pDefect;
                currentCleanProb *= (1.0 - pDefect);
            }

            if (n <= 0) {
                pAxleEl.textContent = formatPct(pAxle, 4);
                resCleanEl.textContent = "—";
                res1El.textContent = "—";
                res2El.textContent = "—";
                res3PlusEl.textContent = "—";
                resAnyEl.textContent = "—";
                resFreqEl.textContent = "—";
                return;
            }

            var pClean = 1.0 - pAxle;

            // Binomial distribution over n axles
            var prob0 = Math.pow(pClean, n);
            var prob1 = n >= 1 ? comb(n, 1) * pAxle * Math.pow(pClean, n - 1) : 0;
            var prob2 = n >= 2 ? comb(n, 2) * Math.pow(pAxle, 2) * Math.pow(pClean, n - 2) : 0;
            var prob3Plus = Math.max(0, 1.0 - (prob0 + prob1 + prob2));
            var probAny = Math.max(0, 1.0 - prob0);

            pAxleEl.textContent = formatPct(pAxle, 4);
            resCleanEl.textContent = formatPct(prob0, 2);
            res1El.textContent = formatPct(prob1, 2);
            res2El.textContent = formatPct(prob2, 2);
            res3PlusEl.textContent = formatPct(prob3Plus, 2);
            resAnyEl.textContent = formatPct(probAny, 2);
            resFreqEl.textContent = formatFrequency(probAny);
        }

        calculate();
    }

    // Works with both standard MkDocs page loads and Material instant navigation
    if (typeof document$ !== "undefined" && document$.subscribe) {
        document$.subscribe(initDefectSim);
    } else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initDefectSim);
    } else {
        initDefectSim();
    }
})();
