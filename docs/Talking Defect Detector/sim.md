---
title: Defect Simulation
---
# Defect Rate Calculator

Because the Talking Defect Detector rolls for defects **on each passing axle** rather than once per train, it is easy to underestimate how often defects will occur when multiple defect types are enabled at the same time. For example, with the four factory-default defects active (`125`, `125`, `150`, and `250`), a 25-car train (100 axles) has a **93%+** chance of flagging at least one defect—great for demos and testing, but much more frequent than a real railroad!

Use the interactive calculator below to experiment with your typical train length and defect axle rates before programming them into the [Defects](menu-ref.md#defects) menu or your [`config.txt`](custom.md#defining-custom-defects-defect) file.

---

## How to Use the Calculator

1. **Enter your Average Axles Per Train:** Count 4 axles per typical freight car (plus 4 or 6 axles per locomotive). For example, two 4-axle locomotives pulling 23 freight cars equals `100` axles.
2. **Set the Axle Rate (`1` in every `N` axles) for each defect you want enabled:**
    * Higher numbers mean **fewer** defects (for example, `2000` is much rarer than `200`).
    * Leave a box **blank** or enter **`0`** to disable that defect type.
    * The first six rows match the six built-in defects in the LCD menu. Rows 7 to 10 are provided if you add extra custom `[defect]` blocks in [`config.txt`](custom.md#defining-custom-defects-defect).
3. **Try the quick presets** (**Factory Defaults**, **Operating Session**, or **Clear All**) to compare demo-friendly rates against realistic operating-session rates.
4. **Watch the predictions update live** on the right:
    * **Single-Axle Risk:** The combined chance that any individual axle triggers a defect.
    * **Trains with NO defects:** Percentage of trains that pass cleanly.
    * **Exactly 1 / Exactly 2 / 3 or More defects:** How often a train gets single vs. multiple alarms.
    * **Total Trains WITH Defects** and **Average Frequency:** Overall percentage of trains that will hear at least one defect (expressed as *"~1 in X trains"*).

---

## Interactive Calculator

<div id="defect-sim-app" class="defect-sim">
  <div class="defect-sim__panel">
    <h3>Configuration</h3>
    <div class="defect-sim__group">
      <label for="sim-axles">Average Axles Per Train</label>
      <input type="number" id="sim-axles" value="100" min="1" max="1000" step="1">
      <div id="sim-cars-hint" class="defect-sim__hint">Approx. 25 four-axle cars</div>
    </div>

    <div class="defect-sim__presets">
      <button type="button" id="sim-preset-factory" class="defect-sim__btn">Factory Defaults</button>
      <button type="button" id="sim-preset-ops" class="defect-sim__btn">Operating Session</button>
      <button type="button" id="sim-preset-clear" class="defect-sim__btn">Clear All</button>
    </div>

    <div class="defect-sim__group">
      <label>Defect Axle Rates (1 in N axles)</label>
      <div class="defect-sim__hint">Leave blank or set to 0 to disable a defect. Range: 1 to 999999.</div>
    </div>

    <div id="sim-defects-container"></div>
  </div>

  <div class="defect-sim__panel">
    <h3>Predicted Results</h3>
    <div class="defect-sim__group">
      <label>Combined Single-Axle Risk</label>
      <div id="sim-p-axle" class="defect-sim__stat">0.0000%</div>
      <div class="defect-sim__hint">Chance that any single passing axle triggers a defect.</div>
    </div>

    <table class="defect-sim__table">
      <thead>
        <tr>
          <th>Train Outcome</th>
          <th>Probability</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Trains with <strong>NO</strong> defects</td>
          <td id="sim-res-clean">0.00%</td>
        </tr>
        <tr>
          <td>Trains with <strong>Exactly 1</strong> defect</td>
          <td id="sim-res-1">0.00%</td>
        </tr>
        <tr>
          <td>Trains with <strong>Exactly 2</strong> defects</td>
          <td id="sim-res-2">0.00%</td>
        </tr>
        <tr>
          <td>Trains with <strong>3 or More</strong> defects</td>
          <td id="sim-res-3plus">0.00%</td>
        </tr>
        <tr class="defect-sim__total-row">
          <td>Total Trains WITH Defects</td>
          <td id="sim-res-any">0.00%</td>
        </tr>
        <tr class="defect-sim__total-row">
          <td>Average Frequency</td>
          <td id="sim-res-freq">—</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

---

## Notes on How the Detector Rolls for Defects

* **Exact firmware math:** On each evaluated axle, the detector checks enabled defects from **rarest to most common** (highest axle rate first) and stops as soon as one defect triggers—so at most one defect can occur on any single axle. This calculator reproduces that exact sequential logic (including the firmware's integer math) and combines it with the binomial distribution across your train length.
* **First few axles skipped:** During normal operation, the detector waits until a train reaches [Minimum Axles](menu-ref.md#minimum-axles) (default `8`) before beginning defect rolls. For short trains, you can subtract your **Minimum Axles** setting from your total train axles when entering **Average Axles Per Train** for an even closer match.
* **Random Integrity Failures are separate:** [Random Integrity](menu-ref.md#random-integrity) failures are rolled once per *train* (not per axle), so they are not included in the per-axle numbers above.

!!! tip "Choosing Rates for Your Layout"
    * **For a train show or casual running** where you want visitors to hear defects frequently, keep total defective trains around **50% to 80%** (the factory defaults are tuned for this).
    * **For a realistic operating session** where a defect forces a crew to stop, inspect their train, and potentially set out a bad-order car, aim for roughly **5% to 20%** of trains (**~1 in 5** to **1 in 20 trains**). Click **Operating Session** above for a good starting point.
