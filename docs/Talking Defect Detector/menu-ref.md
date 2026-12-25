---
title: Menu Reference Guide
---
# Talking Defect Detector Menu Reference Guide

The Talking Defect Detector is controlled and configured using the four pushbuttons beneath its 20×4 character LCD display. The bottom line of the screen always shows the current label for each of those four "soft keys," so you never have to memorize hidden button combinations.

### Basic Navigation Tips

* **Scrolling menus:** Press **UP** and **DOWN** to move the `>` cursor, **SLCT** to open the highlighted menu, and **BACK** to return to the previous menu.
* **Option lists:** Multi-choice settings (such as Track Name, Direction Name, Rail Names, Ordinal Type, and Vocab Select) show a `[*]` next to the active choice. Press **UP** and **DOWN** to move the selection, then press **SAVE** or **CNCL**.
* **Two-choice toggles:** On/Off and A/B settings (such as **ON**/**OFF**, **MPH**/**KPH**, **°F**/**°C**, or **REAL**/**SIM**) display both options with `[*]` next to the current selection. Press either of the left two buttons—labeled directly with the two choices—to pick an option, then press **SAVE** or **CNCL**.
* **Number dials & percentage bars:** Settings with a single numeric value or bar (such as Minimum Axles, Minimum Speed, Temperature bounds, Timing values, Backlight Level, and Audio levels) use **--** and **++** to step the value down or up. Press **SAVE** or **CNCL** when finished *(Audio Volume, White Noise, and Popcorn Noise take effect immediately and save automatically when you press **BACK**)*.
* **Digit thumbwheels:** Large numbers (such as Milepost, Speed Scale, and Defect Axle Rates) use a thumbwheel with a `^` cursor beneath the active digit. Press **++** to increment that digit (0 through 9, wrapping around) and **>>** to move the cursor to the next digit. Leading zeros are shown as blank spaces until set.
* **Saving vs. canceling:** Most setting screens show **SAVE** and **CNCL**. Pressing **SAVE** stores your change permanently in onboard memory; pressing **CNCL** exits without changing anything.
* **Press and hold:** Holding down adjustment keys (**UP**, **DOWN**, **++**, or **--**) for 1 second begins auto-repeating. Continuing to hold for 3 seconds switches to fast repeat so you can quickly move across wide number ranges.

!!! info "Menus Hidden by `config.txt`"
    If you use an optional microSD card with a `config.txt` file, any settings controlled by `config.txt` are automatically hidden from the LCD menus so the two cannot conflict. See the [Customization Guide](custom.md) for details.

---

## Home Screen

During normal operation, the detector sits on the Home screen. It acts as both a live status display and a quick-access control panel.

### Standby & Active States

![Home screen in STANDBY](img/lcd-home-standby.png){width="380px"} ![Home screen in ACTIVE](img/lcd-home-active.png){width="380px"}

* **Top line — Milepost:** Displays the configured milepost (for example, `Milepost  346.9`). This line can be turned off in [System → Milepost Display](#milepost-display).
* **Second line — Detector Status:**
    * **`STANDBY`**: No train is currently being tracked.
    * **`ACTIVE`**: A train has been detected on Track A or Track B and is currently passing the sensors. The backlight turns on automatically while active.
* **Third line — Temperature:** Displays the current temperature in `°F` or `°C` (either from the on-board sensor or the simulated temperature generator). This line can be turned off in [System → Temp Display](#temp-display).

### Announcement & Summary Screens

When the detector speaks an alert or a train finishes passing, the top three lines switch to show the announcement summary—typically the track name, result (such as `NO DEFECTS`, `DEFECT DETECTED!`, etc.), and the measured axle count, speed, and/or length.

![Home screen showing clean exit summary](img/lcd-home-summary.png){width="380px"} ![Home screen showing defect summary](img/lcd-home-defect.png){width="380px"}

The summary stays on screen while the announcement plays and remains visible for the duration configured in [Timing → Summary Disp Time](#summary-disp-time) before returning to `STANDBY` (or `ACTIVE` if another train is on the other track).

### Home Screen Soft Keys

* **Light bulb icon + `ON` / `OFF` (Button 1):** Manually turns the LCD backlight on or off. The label shows the *action* pressing the button will take (`OFF` when the backlight is currently on, `ON` when it is off). This button is hidden while a train is `ACTIVE` or while audio is muted, since the backlight is held on automatically during those times.
* **Speaker icon + `OFF` / `ON` (Button 2):** Mutes or unmutes the audio output. Press **`OFF`** to mute the detector; the label changes to **`ON`** and the LCD backlight stays lit as a reminder that audio is muted. Press **`ON`** to unmute.
* **`RPT` (Button 3):** Replays the most recent spoken announcement and brings its summary back onto the screen. `RPT` only appears when a recent announcement exists, the detector is not currently talking, and the [Msg Repeat Timeout](#msg-repeat-timeout) has not expired.
* **`MENU` (Button 4):** Opens the [Main Menu](#main-menu).

---

## Main Menu

Pressing **MENU** from the Home screen opens the Main Menu. Menus are listed below in the order they appear on the screen:

![Main Menu](img/lcd-main-menu.png){width="380px"}

1. [Milepost](#milepost)
2. [Track](#track)
3. [Axles](#axles)
4. [Speed](#speed)
5. [Direction](#direction)
6. [Rail Names](#rail-names)
7. [Temperature](#temperature)
8. [Defects](#defects)
9. [Messages](#messages)
10. [Timing](#timing)
11. [Audio](#audio)
12. [System](#system)
13. [Diagnostics](#diagnostics)

---

## Milepost

![Milepost setting](img/lcd-milepost.png){width="380px"}

Sets the detector's milepost number announced in broadcasts and shown on the Home screen.

* **Range:** `0.0` to `9999.9`
* **Default:** `346.9`
* **Controls:** **++** increments the digit above the `^` cursor, **>>** advances to the next digit, **SAVE** stores the milepost, and **CNCL** discards changes.

For example, setting `346.9` causes the detector to announce *"milepost three four six point nine"*.

---

## Track

![Track menu](img/lcd-track-menu.png){width="380px"}

Assigns the spoken and displayed names for the two detector track channels (**Track A** and **Track B**). If you are only monitoring a single track, you only need to set **Track A Name** (or turn off track name announcements completely under [Messages → Message Field Toggles](#message-field-toggles)).

### Track A Name & Track B Name

![Track A Name selector](img/lcd-track-name.png){width="380px"}

Choose from the built-in track names:

* `Track 1` *(default for Track A)*
* `Track 2` *(default for Track B)*
* `Main 1`
* `Main 2`
* `North Track`
* `South Track`
* `East Track`
* `West Track`

*(Need a custom track name? You can override these in `config.txt` — see the [Customization Guide](custom.md#customizing-with-configtxt).)*

---

## Axles

![Axles menu](img/lcd-axles-menu.png){width="380px"}

Controls how many axles are required before the detector triggers an entrance broadcast or accepts a train as a valid pass.

### Minimum Axles

![Minimum Axles setting](img/lcd-axles-min.png){width="380px"}

The minimum total number of axles a train must have to complete a normal pass. If a train finishes passing the detector with fewer than this many axles, the detector announces an **integrity failure** instead of a normal exit summary.

* **Range:** `0` to `100`
* **Default:** `8`

For example, with the default of `8`, a single 4-axle locomotive running light will pass the entrance threshold (`4`) and then trigger an integrity failure on exit unless you lower **Minimum Axles** to `4` (or `0`).

### Entrance Axles

![Entrance Axles setting](img/lcd-axles-entrance.png){width="380px"}

The number of axles that must pass before the detector decides a real train has arrived and speaks the entrance announcement. Requiring several axles prevents a stray hand or other momentary blocking of the axle counter from falsely triggering the detector.

* **Range:** `0` to `10`
* **Default:** `4`

If fewer than **Entrance Axles** are counted before the sensor times out, the detector quietly resets to `STANDBY` without making any announcement.

---

## Speed

![Speed menu](img/lcd-speed-menu.png){width="380px"}

Configures how train speed (and estimated train length) are measured, scaled, and reported.

### Units

![Speed Units](img/lcd-speed-units.png){width="380px"}

Selects whether speed is calculated and announced in **Miles/Hour (`MPH`)** or **Kilometers/Hour (`KPH`)**. This also determines the units used for train length (feet when set to `MPH`, meters when set to `KPH`) and updates the unit label shown in **Minimum Speed**.

* **Options:** `Miles/Hour` (**MPH**) / `Kilometers/Hour` (**KPH**)
* **Default:** `Miles/Hour`

### Speed Scale

![Speed Scale](img/lcd-speed-scale.png){width="380px"}

Sets the model scale ratio used to convert real-world time between the two axle sensors into scale speed and scale train length.

* **Range:** `0.0` to `999.9`
* **Default:** `87.1` (HO scale)

Common scale ratios:

| Model Scale | Speed Scale Setting |
| :--- | :--- |
| N | `160.0` |
| TT | `120.0` |
| HO | `87.1` |
| S | `64.0` |
| O (US 1:48) | `48.0` |

!!! tip "Fine-Tuning Speed Calibration"
    The speed calculation reports the actual measured speed.  If you want to "scale" that speed to better match the prototyp you are modeling, you can adjust **Speed Scale** up or down to dial in exact speed readings.

### Enter/Exit

![Enter/Exit speed setting](img/lcd-speed-enter-exit.png){width="380px"}

Chooses *when* the detector measures the speed it reports and checks against **Minimum Speed**:

* **Entrance Speed (`ENTR`):** *(default)* Measures speed as the first axle enters the detector. If the train is moving below **Minimum Speed**, the detector catches it immediately at the head end.
* **Exit Speed (`EXIT`):** Measures speed from the last axle exiting the detector and checks **Minimum Speed** once the train finishes passing.

### Minimum Speed

![Minimum Speed](img/lcd-speed-min.png){width="380px"}

Sets the lowest valid train speed the detector will accept. Real prototype defect detectors require trains to move above a minimum speed (typically around 8 to 10 mph) so thermal sensors can accurately scan each axle. If a model train moves slower than this setting, the detector reports *"train too slow"*.

* **Range:** `0 mph` to `50 mph` (or `0 kph` to `50 kph`)
* **Default:** `10 mph`

Set this to `0` if you run slow switching moves past the detector and never want *"train too slow"* announcements.

### Too Slow Reporting

![Too Slow Reporting setting](img/lcd-speed-too-slow.png){width="380px"}

Controls how a *"train too slow"* condition is announced:

* **Standalone (`STND`):** *(default)* Immediately broadcasts a standalone *"train too slow"* announcement (skipping the normal exit broadcast) and waits for the train to clear the detector.
* **Exit Message (`EXIT`):** Allows the train to finish passing normally and folds *"train too slow"* into the exit announcement in place of the speed/length readout (and replaces `NO DEFECTS` / `DEFECT DETECTED!` with `TRAIN TOO SLOW` on the LCD).

---

## Direction

![Direction menu](img/lcd-direction-menu.png){width="380px"}

Names the two travel directions and optionally restricts the detector to only trigger for trains moving in one direction.

The detector automatically determines travel direction from which of the two axle counter sensors trips first:

* **Direction 1:** Train passes sensor 1 first, then sensor 2 (`A1 → A2` or `B1 → B2`).
* **Direction 2:** Train passes sensor 2 first, then sensor 1 (`A2 → A1` or `B2 → B1`).

### Direction 1 Name & Direction 2 Name

![Direction 1 Name selector](img/lcd-direction-name.png){width="380px"}

Choose from the built-in direction names:

* `Eastbound` *(default for Direction 1)*
* `Westbound` *(default for Direction 2)*
* `Northbound`
* `Southbound`
* `East`
* `West`
* `North`
* `South`

### Trigger Dir 1 Only & Trigger Dir 2 Only

![Trigger Dir 1 Only](img/lcd-direction-trigger.png){width="380px"}

* **Options:** `On` / `Off`
* **Default:** `Off` (both)

When both are **Off**, trains traveling in either direction trigger the detector. Turning **Trigger Dir 1 Only** on ignores trains moving in Direction 2 (and automatically turns **Trigger Dir 2 Only** off, since the two are mutually exclusive). This is handy on directional double track or when a detector is positioned near a yard lead where you only want trains in one direction to trigger the detector.

---

## Rail Names

![Rail Names](img/lcd-rail-names.png){width="380px"}

Chooses how the detector names the two rails when announcing which side of the train a defect was found on (for example, *"hot journal, axle 14, north rail"*).

* **Options:**
    * `Left/Right` *(default)*
    * `East/West`
    * `North/South`

When a defect is triggered, the detector randomly picks one of the two rails from the selected pair.

---

## Temperature

![Temperature menu](img/lcd-temp-menu.png){width="380px"}

Configures the ambient temperature shown on the Home screen and spoken in exit announcements.

### Units

![Temperature Units](img/lcd-temp-units.png){width="380px"}

Selects **Fahrenheit (`°F`)** or **Celsius (`°C`)**.

* **Default:** `Fahrenheit`

### Real/Simulated

![Real/Simulated temperature mode](img/lcd-temp-type.png){width="380px"}

* **Real (`REAL`):** *(default)* Reads the actual room temperature from the on-board temperature sensor.
* **Simulated (`SIM`):** Generates a realistic, slowly drifting random temperature between **Minimum Temp** and **Maximum Temp**. Useful if your layout is set in winter in the Rockies while your train room is a cozy 70 °F!

### Minimum Temp & Maximum Temp

![Minimum Temp](img/lcd-temp-min.png){width="380px"} ![Maximum Temp](img/lcd-temp-max.png){width="380px"}

*(Only visible when **Real/Simulated** is set to **Simulated**.)*

Sets the lower and upper bounds for the simulated temperature. The detector smoothly drifts between random targets within this range so consecutive trains see believable, gradual temperature changes rather than wild jumps.

* **Range:** `-99 °F` to `150 °F` (or `-99 °C` to `150 °C`)
* **Defaults:** `50 °F` (minimum) and `70 °F` (maximum)

!!! info "Simulated Temperature Drift Rate"
    In **Simulated** mode, the detector picks a new random target temperature within your min/max range every **5 minutes** and nudges the reading smoothly toward that target every **10 seconds** (covering roughly half the change in about 1 minute and settling near the new target by the end of the 5-minute window). Trains running a few minutes apart will see steady or gently changing temperatures, while over the course of an operating session the temperature will wander naturally across your chosen range. Changing **Minimum Temp** or **Maximum Temp** (or switching into **Simulated** mode) immediately picks a fresh starting value inside the new bounds.

---

## Defects

![Defects menu](img/lcd-defects-menu.png){width="380px"}

Enables or disables each of the six built-in defect types and sets how frequently each defect randomly occurs.

The six built-in defects and their defaults are:

| Defect Type | Default State | Default Axle Rate |
| :--- | :--- | :--- |
| **Hot Journal** | On | `125` (1 in 125 axles) |
| **Hot Wheel** | On | `125` (1 in 125 axles) |
| **High Impact Wheel** | On | `150` (1 in 150 axles) |
| **Dragging Equip** | On | `250` (1 in 250 axles) |
| **High Load** | Off | `500` (1 in 500 axles) |
| **Wide Load** | Off | `500` (1 in 500 axles) |

Inside each defect submenu you will find:

![Hot Journal submenu](img/lcd-defect-submenu.png){width="380px"}

* **Enable** (for example, *Hot Journal Enable*, *Hot Wheel Enable*, etc. — `On` / `Off`): Turns that defect type on or off.

    ![Hot Journal Enable](img/lcd-defect-enable.png){width="380px"}

* **Axle Rate (`1` to `999999`):** *(Only visible when the defect is enabled.)* Sets the average rate as **1 defect per N axles** (setting `0` automatically clamps to `1`).

    ![Defect Axle Rate](img/lcd-defect-rate.png){width="380px"}

!!! tip "How Axle Rates Translate to Your Trains"
    Each axle that passes rolls an independent chance of `1 / Axle Rate` for each enabled defect (rarest defects are checked first, and at most one defect triggers on any single axle). With the four default defects enabled (`125`, `125`, `150`, `250`), a typical 25-car train (100 axles) has a relatively high chance of flagging a defect—great for demonstration and testing. For more realistic operating sessions where defects are rare surprises, increase the axle rates (for example, `1000` to `5000`). You can test different combinations using the interactive [Defect Simulation](sim.md) calculator.

---

## Messages

![Messages menu](img/lcd-messages-menu.png){width="380px"}

Controls which announcements the detector speaks and which pieces of information are included in built-in broadcasts.

### Entrance Message

![Entrance Message setting](img/lcd-msg-entrance.png){width="380px"}

* **Options:** `On` / `Off`
* **Default:** `On`

When **On**, the detector announces the train's arrival once **Entrance Axles** have passed (for example: *"Equipment Defect Detector, milepost 3 4 6 point 9, Track 1, Eastbound"*). Turn **Off** for detectors that stay silent until the train clears.

### Live Defect Msgs

![Live Defect Msgs setting](img/lcd-msg-live-defect.png){width="380px"}

* **Options:** `On` / `Off`
* **Default:** `On`

When **On**, the detector plays a warning tone and immediately announces each defect while the train is still passing (for example: *"[tone] Track 1, hot journal, axle 1 4, left rail"*). When **Off**, defects are still recorded silently and listed in the exit broadcast.

### Exit Message

![Exit Message submenu](img/lcd-exit-message-menu.png){width="380px"}

Configures how exit announcements behave:

* **Talk Defect Only (`On` / `Off`, default `Off`):** When **On**, clean trains with no defects are completely silent on exit—the detector only speaks if a defect (or error condition) occurs. Many modern railroads run "talk on defect" detectors to reduce radio chatter.

    ![Talk Defect Only setting](img/lcd-msg-talk-defect-only.png){width="380px"}

* **Max Defects (`1` to `9` defects, default `3`):** Maximum number of individual defects read out in the exit message. If more defects than this occur on a single train, the detector appends *"excessive alarms"* rather than listing every remaining defect.

    ![Max Defects setting](img/lcd-msg-max-defects.png){width="380px"}

* **Ordinal Type (default `1st Alarm`):** Sets the prefix spoken before each defect in the exit summary:

    ![Ordinal Type](img/lcd-ordinal-type.png){width="380px"}

| Setting | Example Spoken Output |
| :--- | :--- |
| `None` | *"hot journal axle 1 4 left rail"* |
| `1st` | *"first hot journal axle 1 4 left rail"* |
| `1st Alarm` | *"first alarm hot journal axle 1 4 left rail"* |
| `1st Defect` | *"first defect hot journal axle 1 4 left rail"* |
| `Alarm 1` | *"alarm 1 hot journal axle 1 4 left rail"* |
| `Defect 1` | *"defect 1 hot journal axle 1 4 left rail"* |

### Random Integrity

![Random Integrity submenu](img/lcd-msg-integrity-menu.png){width="380px"}

Simulates an occasional random **"integrity failure"** (self-test failure) on a train—just like real trackside detectors that occasionally fault out and require crews to inspect or treat the detector as failed.

* **Integrity Enable (`On` / `Off`, default `On`):** Enables or disables random integrity failures.

    ![Integrity Enable setting](img/lcd-msg-integrity-en.png){width="380px"}

* **Train Rate (`1` to `999999`, default `100`):** *(Only visible when enabled.)* Sets the average rate as **1 failure per N trains**.

    ![Integrity Train Rate setting](img/lcd-msg-integrity-rate.png){width="380px"}

### Message Field Toggles

![Include Milepost example toggle](img/lcd-msg-include-example.png){width="380px"}

These eight switches (each using a similar **ON** / **OFF** screen shown above) let you customize which
elements are spoken in built-in messages (and shown on the summary display):

| Menu Option | Default | What It Controls |
| :--- | :--- | :--- |
| **Include Milepost** | `On` | Adds *"milepost 3 4 6 point 9"* to announcements. |
| **Include Track Name** | `On` | Adds the track name (e.g., *"Track 1"*). Turn off for single-track lines if desired. |
| **Include Axle Count** | `On` | Reports *"total axles ..."* on exit and specific *"axle ..."* numbers on defects. |
| **Include Speed** | `On` | Reports *"train speed ..."* on exit. |
| **Include Length** | `Off` | Reports estimated *"length ..."* on exit. |
| **Include Direction** | `On` | Adds travel direction (e.g., *"Eastbound"*) to announcements. |
| **Include Rail Name** | `On` | Adds rail side (e.g., *"Left Rail"*) to defect alerts and details. |
| **Include Temp** | `On` | Adds *"temperature 7 2 degrees"* to exit announcements. |

---

## Timing

![Timing menu](img/lcd-timing-menu.png){width="380px"}

Adjusts the timeouts that determine when a train has finished passing, how long summary screens remain visible, and how long a broadcast can be repeated.

### Detector Timeout

![Detector Timeout](img/lcd-detector-timeout.png){width="380px"}

How many seconds of quiet (no new axles passing, and IR track occupancy clear if connected) the detector waits before deciding the rear of the train has passed and speaking the exit announcement.

* **Range:** `2 sec` to `30 sec`
* **Default:** `5 sec`

Increase this if you run very slow trains with long cars (such as 89-foot auto racks or flatcars) where the gap between trucks can exceed 5 seconds; decrease it if you want a quicker exit announcement after fast trains.

### Summary Disp Time

![Summary Disp Time](img/lcd-summary-disp-time.png){width="380px"}

How many seconds the last announcement summary (such as `NO DEFECTS` or `DEFECT DETECTED!`) remains displayed on the Home screen *after* the spoken audio finishes, before returning to `STANDBY`.

* **Range:** `2 sec` to `60 sec`
* **Default:** `7 sec`

### Msg Repeat Timeout

![Msg Repeat Timeout](img/lcd-msg-repeat-timeout.png){width="380px"}

How many seconds the **RPT** button remains available on the Home screen after the summary screen finishes and returns to `STANDBY` (or `ACTIVE`). Once this timer expires, the **RPT** prompt disappears until the next announcement.

* **Range:** `2 sec` to `60 sec`
* **Default:** `30 sec`

---

## Audio

![Audio menu](img/lcd-audio-menu.png){width="380px"}

Controls speaker volume, realistic radio static effects, and which voice vocabulary is active.

### Audio Volume

![Audio Volume at 75%](img/lcd-audio-volume.png){width="380px"}

Adjusts the speaker output volume in real time (changes take effect immediately as you press **--** or **++**, and are saved automatically when you press **BACK**).

* **Range:** `0%` to `150%` (in `5%` steps)
* **Default:** `75%`

Values above `100%` apply digital boost (useful for quiet custom voice recordings or noisy layout rooms) and display exclamation marks (`! 125% !`) to warn that excessive boost on loud recordings may cause distortion/clipping.

![Audio Volume Boost at 125%](img/lcd-audio-volume-boost.png){width="380px"}

### White Noise

![White Noise setting](img/lcd-audio-white-noise.png){width="380px"}

Adds continuous background radio hiss/static behind spoken announcements to simulate listening over a railroad radio or scanner.

* **Range:** `0%` to `100%` (in `10%` steps)
* **Default:** `0%` (off)

### Popcorn Noise

![Popcorn Noise setting](img/lcd-audio-popcorn.png){width="380px"}

Adds random crackles and pops to the radio audio for a weaker, fringe-reception scanner feel.

* **Range:** `0%` to `100%` (in `10%` steps)
* **Default:** `0%` (off)

### Vocab Select

![Vocab Select](img/lcd-vocab-select.png){width="380px"}

Selects which voice vocabulary the detector uses: either the built-in **`Internal`** voice or any custom voice folder found under `vocab/` on an inserted microSD card.

* **Controls:** **UP** / **DOWN** to highlight a voice, **SAVE** to apply, **CNCL** to exit without changes.
* Pressing **SAVE** stores your choice and **automatically restarts** the detector to load the new voice library.

See the [Customization Guide](custom.md#adding-custom-voices-with-an-sd-card) for how to install new voices on a microSD card.

---

## System

![System menu](img/lcd-system-menu.png){width="380px"}

Configures display preferences, auxiliary relay timing, and sensor debounce filtering.

### Milepost Display

![Milepost Display setting](img/lcd-sys-milepost-disp.png){width="380px"}

* **Options:** `On` / `Off`
* **Default:** `On`

Shows or hides the milepost on the top line of the Home screen. *(This only affects the LCD; spoken milepost announcements are controlled separately in [Messages → Message Field Toggles](#message-field-toggles).)*

### Temp Display

![Temp Display setting](img/lcd-sys-temp-disp.png){width="380px"}

* **Options:** `On` / `Off`
* **Default:** `On`

Shows or hides the temperature on the third line of the Home screen. *(Spoken temperature announcements are controlled separately in [Messages → Message Field Toggles](#message-field-toggles).)*

### Backlight Level

![Backlight Level](img/lcd-backlight.png){width="380px"}

Adjusts the brightness of the LCD backlight with live preview as you press **--** or **++**. Press **SAVE** to keep the new brightness or **CNCL** to revert.

* **Range:** `0%` to `100%` (in `10%` steps)
* **Default:** `50%`

### PTT Delay

![PTT Delay setting](img/lcd-sys-ptt-delay.png){width="380px"}

Sets the push-to-talk (PTT) lead-in delay before audio begins speaking. Whenever the detector is about to transmit a message, it closes the on-board auxiliary (`AUX`) relay, waits **PTT Delay**, speaks the announcement, and then releases the relay. This gives an external FRS/GMRS radio transmitter time to key up cleanly without clipping the first word.

* **Range:** `0 ms` to `3000 ms` (in `100 ms` steps)
* **Default:** `200 ms`

### Min Axle Time

Sets the minimum time required between consecutive axle pulses on the same sensor before the next pulse is counted as a new axle. This filters out optical chatter and noise that could otherwise cause double-counting.

!!! warning 
    Most users will never need to change this setting from default.  Setting
    to an improper value will result in poor axle counting performance.  We
    **strongly** advise against changing this value unless you know exactly
    why you are changing it and what you are fixing.

![Min Axle Time setting](img/lcd-sys-min-axle-time.png){width="380px"}

* **Range:** `0 us` to `25000 us` (in `100 us` steps; `0` to `25` milliseconds)
* **Default:** `5000 us` (`5` milliseconds)

---

## Diagnostics

![Diagnostics menu](img/lcd-diag-menu.png){width="380px"}

Provides live readouts and test tools for verifying sensors, audio vocabularies, and firmware status, as well as a factory reset option.

### Vocab Status

![Vocab Status](img/lcd-vocab-status.png){width="380px"}

Displays which vocabulary is currently loaded (**`Internal`** or the name of the active SD card vocabulary folder) and **`Words: N/M`**, where `N` is the number of valid word audio files loaded and `M` is the total number of unique words required by your current messages and settings. If `N` is less than `M`, one or more words are missing or invalid in your SD card vocabulary (the detector plays a horn sound in place of any missing word).

### Vocab Test

![Vocab Test](img/lcd-vocab-test.png){width="380px"}

Lets you browse and audition every word currently loaded in the active vocabulary.

* **PREV** / **NEXT:** Step through the loaded words (wraps around at either end; hold to scroll).
* **PLAY:** Plays the displayed word through the speaker.
* **BACK:** Returns to the Diagnostics menu.

This is a quick way to verify speaker volume, radio noise levels, and custom SD card voice recordings without running a train.

### Detector State

![Detector State](img/lcd-detector-state.png){width="380px"}

Shows the live internal state machine name for Track A (line 2) and Track B (line 3). Useful when troubleshooting why a train did or didn't trigger an announcement:

| State Name | Meaning |
| :--- | :--- |
| `IDLE` | Waiting for a train. |
| `ENTRANCE_AXLES` | Counting axles until **Entrance Axles** is reached. |
| `ENTRANCE_SPEED` | Waiting for speed measurement to check **Minimum Speed**. |
| `MINIMUM_AXLES` | Counting axles until **Minimum Axles** is reached. |
| `AXLE_COUNT` | Actively counting axles and rolling for defects as the train passes. |
| `EXIT_SPEED` / `EXIT_QUEUE` | Train cleared; finalizing exit speed and queuing the exit broadcast. |
| `TOO_SLOW_QUEUE` / `MIN_AXLE_QUEUE` | Queuing a *"train too slow"* or minimum-axle *"integrity failure"* message. |
| `INTEGRITY_DEFECT_QUEUE` / `BLOCKED_DEFECT_QUEUE` | Queuing a random integrity failure or blocked-sensor alert. |
| `WAIT_NO_EXIT` | Waiting for all sensors to clear after an early fault message before resetting. |

### Input/Output

![Input/Output diagnostic screen](img/lcd-io-status.png){width="380px"}

Displays live hardware pin states using hollow circles (inactive / low) and filled circles (active / high):

* **Line 2 (Track A):** `A1` and `A2` (axle counter sensor inputs), `TR` (Track A occupancy input), `EN` (enable outputs for sensors A1 and A2).
* **Line 3 (Track B):** `B1` and `B2` (axle counter sensor inputs), `TR` (Track B occupancy input), `EN` (enable outputs for sensors B1 and B2).
* **Line 4:** `AUX` (auxiliary/PTT relay output state).

Pass a car or a small strip of paper through each axle sensor while watching this screen to confirm that `A1`, `A2`, `B1`, and `B2` fill in cleanly when blocked.

### Axle Count

![Axle Count diagnostic screen](img/lcd-axle-count.png){width="380px"}

Shows the live axle sensor indicators (`A1`, `A2`, `B1`, `B2`) alongside the real-time axle count (`AX`) for Track A and Track B. Roll a car with a known number of axles back and forth over the sensors to verify accurate counting.

### Memory Status

![Memory Status](img/lcd-memory-status.png){width="380px"}

Displays internal ESP32-S2 runtime memory statistics (in bytes) for technical support and troubleshooting:

* **`STACK`:** Minimum free stack space remaining on the main loop task since boot.
* **`HEAP`:** Minimum free internal SRAM heap recorded since boot, followed by currently used heap in parentheses.

### Version

![Version](img/lcd-version.png){width="380px"}

Displays the installed firmware release version (`Ver`) and the short Git
commit hash (`Git Rev`).  Include these values if you contact us for support.

### Config Code

![Config Code](img/lcd-config-code.png){width="380px"}

Generates a compact alphanumeric code encoding all of your current menu
settings.  If the code spans more than 60 characters (3 screen lines),
**PREV** and **NEXT** buttons and a page indicator (such as `1/2`) appear on
the bottom line.  Snap a photo of this screen to share your exact
configuration if you contact us for support.

### Factory Reset

![Factory Reset](img/lcd-factory-reset.png){width="380px"}

Resets all saved onboard settings back to factory defaults and restarts the detector. To prevent accidental resets, you must press the leftmost button **5 separate times** (the countdown digit above the left button counts down from `5` to `1`; holding the button does not auto-repeat). Press **BACK** at any time before the fifth press to cancel.

!!! note "SD Card `config.txt` Still Applies"
    Factory Reset clears settings stored in the detector's internal memory. If a microSD card containing a `config.txt` file is inserted, the detector will still load `config.txt` when it restarts.
