---
title: Customization
---
# Customizing the Talking Defect Detector

Every railroad has its own style of trackside defect detector—from terse "talk-on-defect-only" units that stay quiet unless something goes wrong, to chatty detectors that announce milepost, track, direction, axle count, speed, train length, and ambient temperature on every train.

The Talking Defect Detector supports three levels of customization so you can go as simple or as prototype-specific as you like:

1. **Built-in LCD menus** — Adjust location, scale, speed, temperature, defect rates, audio effects, and which elements are spoken, all from the fascia display with no computer required.
2. **Custom voices on a microSD card** — Swap in additional voices from Iowa Scaled Engineering or record your own custom voice and vocabulary words.
3. **Full message & defect scripting via `config.txt`** — Take complete control over exact phrasing, custom railroad/location names, custom tone patterns, and your own defect types.

---

## Built-In Customization Options

Everything in this section can be configured directly from the fascia LCD using the **MENU** button—no microSD card or computer is needed. For button-by-button instructions and LCD screen illustrations of each setting, see the [Menu Reference Guide](menu-ref.md).

### Location, Track & Prototype Identity

Start here to make the detector sound like it belongs on your specific railroad:

* **Milepost ([Milepost](menu-ref.md#milepost)):** Set any location from `0.0` to `9999.9` (default `346.9`).
* **Track Names ([Track](menu-ref.md#track)):** Pick from `Track 1`, `Track 2`, `Main 1`, `Main 2`, `North Track`, `South Track`, `East Track`, or `West Track` for Track A and Track B. If you only monitor a single track, you can also silence track names altogether under [Messages → Message Field Toggles](menu-ref.md#message-field-toggles).
* **Travel Direction ([Direction](menu-ref.md#direction)):** Choose how Direction 1 (`sensor 1 → sensor 2`) and Direction 2 (`sensor 2 → sensor 1`) are announced (`Eastbound`/`Westbound`, `Northbound`/`Southbound`, or `East`/`West`/`North`/`South`). You can also enable **Trigger Dir 1 Only** or **Trigger Dir 2 Only** if you only want trains moving in one direction inspected.
* **Rail Side Names ([Rail Names](menu-ref.md#rail-names)):** Pick whether defect locations are called out as `Left/Right`, `East/West`, or `North/South` rail.

### Scale, Speed & Train Detection

Match the detector to your modeling scale and operating speeds:

* **Model Scale & Units ([Speed](menu-ref.md#speed)):** Set **Speed Scale** to your modeling scale (`87.1` for HO, `160.0` for N, `48.0` for O, `220.0` for Z, etc.) and choose **MPH** or **KPH**. Units automatically apply to both speed and estimated train length (feet for MPH, meters for KPH).
* **Slow-Speed Behavior ([Speed](menu-ref.md#speed)):** Set **Minimum Speed** (default `10 mph`) to control when *"train too slow"* triggers—or set it to `0` if you run slow switching moves past the detector and want it disabled. You can also choose whether speed is measured at train entrance or exit (**Enter/Exit**) and whether *"train too slow"* plays immediately as a **Standalone** broadcast or is folded into the **Exit Message**.
* **Axle & Timeout Thresholds ([Axles](menu-ref.md#axles), [Timing](menu-ref.md#timing)):**
    * **Entrance Axles** (default `4`) prevents accidental triggers from a hand or a stray bumped car.
    * **Minimum Axles** (default `8`) triggers an *"integrity failure"* if a too-short move passes—lower it to `4` (or `0`) if light engines frequently pass your detector.
    * **Detector Timeout** (default `5 sec`) controls how long the detector waits after the last axle before declaring the train clear. Increase this if slow trains with long cars occasionally trigger early exit messages mid-train.

### Controlling What the Detector Says

Under the [Messages](menu-ref.md#messages) menu, you can shape the built-in broadcasts without writing a single line of configuration code:

* **Toggle entire announcements:** Turn **Entrance Message** off for detectors that stay quiet until the train clears, turn **Live Defect Msgs** off to hold defect alerts until the exit summary, or turn **Exit Message → Talk Defect Only** on for modern "silent unless defective" operation.
* **Pick which details are spoken:** Individually enable or disable **Include Milepost**, **Include Track Name**, **Include Axle Count**, **Include Speed**, **Include Length** *(off by default)*, **Include Direction**, **Include Rail Name**, and **Include Temp**.
* **Format multi-defect callouts:** Under **Exit Message**, set **Ordinal Type** (such as `1st Alarm`, `1st Defect`, `Alarm 1`, `Defect 1`, `1st`, or `None`) and **Max Defects** (default `3`, after which additional faults are summarized as *"excessive alarms"*).

### Tuning Defect & Integrity Failure Rates

Each of the six built-in defects—**Hot Journal**, **Hot Wheel**, **High Impact Wheel**, **Dragging Equip**, **High Load**, and **Wide Load**—can be turned on or off with its own **Axle Rate** (`1` defect per `N` axles) under [Defects](menu-ref.md#defects). Random **"integrity failure"** faults can also be enabled or adjusted per train under [Messages → Random Integrity](menu-ref.md#random-integrity). To preview how different axle rates combine across your typical train length, try the interactive [Defect Simulation](sim.md) calculator.

Here are two common starting recipes:

| Style | Suggested Settings |
| :--- | :--- |
| **Train Show / Demo Mode** *(frequent action)* | Keep factory defaults: Hot Journal `125`, Hot Wheel `125`, High Impact Wheel `150`, Dragging Equip `250`, Random Integrity `100`. Most 20- to 30-car trains will hear an occasional defect. |
| **Prototype Operating Session** *(rare, dramatic defects)* | Raise defect axle rates into the tens of thousands (for example, Hot Journal `12000`, Hot Wheel `15000`, High Impact Wheel `12000`, Dragging Equip `20000` — roughly 1 in 36 trains for a 25-car train) and Random Integrity to `500` or Off. Most trains pass cleanly, making a real defect an event for the crew. |

### Weather, Radio Realism & Fascia Display

* **Seasonal Temperature ([Temperature](menu-ref.md#temperature)):** By default, the detector reports actual train-room temperature from its on-board sensor. Switch **Real/Simulated** to **Simulated** and set **Minimum Temp** and **Maximum Temp** (for example, `12 °F` to `28 °F` for a winter layout) to have the detector smoothly drift across seasonal temperatures.
* **Radio Scanner Feel ([Audio](menu-ref.md#audio)):** Adjust **Audio Volume** (`0%` to `150%`), and dial in **White Noise** (background hiss) and **Popcorn Noise** (occasional static crackles) for a realistic VHF radio sound.
* **External Radio / PA Relay ([System → PTT Delay](menu-ref.md#ptt-delay)):** If you wire the `AUX` relay to key an FRS/GMRS radio or PA system, set **PTT Delay** (default `200 ms`) so the transmitter has time to key up before the first word starts.
* **Fascia Display ([System](menu-ref.md#system), [Timing](menu-ref.md#timing)):** Show or hide the milepost and temperature on the Home screen (**Milepost Display**, **Temp Display**), tune **Backlight Level**, and adjust how long summaries stay on screen (**Summary Disp Time**) or remain repeatable (**Msg Repeat Timeout**).

---

## Adding Custom Voices with an SD Card

With a microSD card, you can replace the built-in voice with alternative voices from Iowa Scaled Engineering—or record your own voice and add brand-new words (such as your railroad's name, town names, or custom defect terms).

### Preparing the MicroSD Card

* Format the microSD card as **FAT16** or **FAT32**. *(Most cards 32 GB and smaller come formatted as FAT32 out of the box; cards larger than 32 GB often ship as exFAT and must be reformatted to FAT32.)*
* **Hot-swap safety:** You can insert or remove the microSD card while the detector is powered on. The detector automatically detects card insertion or removal, stops audio safely, and shows a 10-second reboot countdown (press **REBOOT** to restart immediately).

### Where Voice Folders Live

Create a folder named **`vocab`** in the root (top-level) directory of the microSD card. Inside `vocab`, create one subfolder for each voice you want to install:

```text
SD Card Root/
├── config.txt                  (optional — see next section)
└── vocab/
    ├── default-male/
    │   ├── 0.wav
    │   ├── 1.wav
    │   ├── ...
    │   ├── detector.wav
    │   └── milepost.wav
    └── my-railroad-voice/
        ├── 0.wav
        ├── ...
        └── union.wav
```

* **Voice folder names:** Keep folder names short (up to 31 characters) and use only letters, numbers, underscores (`_`), or hyphens (`-`)—avoid spaces if you plan to reference the folder name in `config.txt`.

### Required Audio Format

Every `.wav` file must strictly match the following format (files that do not match are skipped at startup):

| Parameter | Requirement |
| :--- | :--- |
| **Container / Extension** | Standard RIFF/WAVE (`.wav`) |
| **Audio Encoding** | Uncompressed PCM (not MP3, ADPCM, or IEEE float) |
| **Channels** | **Mono** (1 channel) |
| **Sample Rate** | **16,000 Hz** (16 kHz) |
| **Bit Depth** | **16-bit** signed PCM |

!!! tip "Converting & Recording Tips"
    * **In Audacity (free):** Record or open your clip, convert stereo to mono (*Tracks → Mix → Mix Stereo Down to Mono*), trim tight silence from the start and end of the word so phrases flow naturally, and export via *File → Export Audio* as **WAV (Microsoft)** with **16000 Hz** sample rate, **Mono**, and **Signed 16-bit PCM**.
    * **With `ffmpeg`:** Convert any source audio file in one command:
      ```bash
      ffmpeg -i input.wav -ac 1 -ar 16000 -sample_fmt s16 output.wav
      ```
    * **Consistent volume:** Normalize all words in a voice folder to the same peak or RMS loudness so numbers and words sound even when stitched together.

### Naming Word Files

* Each spoken word is stored as its own **lowercase** `.wav` file matching the exact spelling used in messages (for example, `detector.wav`, `milepost.wav`, `eastbound.wav`).
* **Numbers and symbols:** The detector speaks numbers one digit at a time and converts `.` to `point` and `-` to `minus`. For example, milepost `346.9` plays `3.wav`, `4.wav`, `6.wav`, `point.wav`, `9.wav`, and `-5` plays `minus.wav`, `5.wav`.
* **Built-in "too slow" shortcut:** The built-in message uses `train 2 slow`, reusing `2.wav` so a separate `too.wav` file isn't required unless you write `too` in `config.txt`.
* **Only needed words are loaded:** At startup, the detector scans your active messages and settings and only loads the unique words that can actually be spoken. Extra `.wav` files left in the folder are ignored cleanly.

#### Complete Built-In Word List (70 Words)

If you are creating a full drop-in replacement voice for all built-in menus and messages, include these 70 `.wav` files:

* **Digits & math:** `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `minus`, `point`
* **Ordinals:** `first`, `second`, `third`, `fourth`, `fifth`, `sixth`, `seventh`, `eighth`, `ninth`
* **Directions, tracks & rails:** `east`, `eastbound`, `left`, `main`, `north`, `northbound`, `right`, `south`, `southbound`, `track`, `west`, `westbound`
* **Defects & faults:** `alarm`, `alarms`, `blocked`, `defect`, `defects`, `detected`, `dragging`, `equipment`, `excessive`, `failure`, `high`, `hot`, `impact`, `integrity`, `journal`, `load`, `slow`, `wheel`, `wide`
* **General & measurements:** `a`, `axle`, `axles`, `degrees`, `detector`, `have`, `length`, `milepost`, `near`, `no`, `out`, `rail`, `repeat`, `speed`, `temperature`, `total`, `train`, `you`

### Selecting and Verifying Your Voice

1. Insert the microSD card and let the detector reboot.
2. Open **[Audio → Vocab Select](menu-ref.md#vocab-select)**, highlight your new voice folder, and press **SAVE**. The detector will save your selection and reboot, showing `Loading WAV ...` on the screen as it validates each file.
3. Open **[Diagnostics → Vocab Status](menu-ref.md#vocab-status)** and check **`Words: N/M`**:
    * If `N` equals `M`, every word needed by your configuration loaded cleanly.
    * If `N` is less than `M`, one or more `.wav` files are missing or have the wrong format. (If the detector tries to speak a missing word during a broadcast, it plays a horn honk sound in its place.)
4. Use **[Diagnostics → Vocab Test](menu-ref.md#vocab-test)** to step through and audition your loaded words.

!!! info "Troubleshooting Invalid WAV Files"
    If a `.wav` file is skipped during boot, you can connect a computer to the detector's Micro USB port and open a serial terminal at **115200 baud**. At startup, the detector prints the exact list of required words and flags any file that failed validation (for example, `! Not mono`, `! Incorrect sample rate`, or `! Not 16-bit`).

---

## Customizing with `config.txt`

For maximum realism—such as mimicking a specific railroad's exact radio phrasing, adding custom railroad or subdivision names, customizing the LCD summary layout, or inventing completely new defect types—place a plain text file named **`config.txt`** in the root directory of your microSD card.

When the detector boots with a valid `config.txt`, it briefly displays **`External Config Loaded`** on the LCD.

### Important Things to Know First

* **Non-destructive overrides:** Settings in `config.txt` override your onboard LCD settings while the SD card is installed, without erasing your saved internal settings. Remove the card (or comment out a line in `config.txt`) and the detector reverts to its onboard setting.
* **Overridden menus are hidden:** To prevent confusion, any LCD menu item controlled by `config.txt` is automatically hidden from the display menus.
* **Custom messages replace all built-in messages:** As soon as `config.txt` defines *any* message key or `[defect]` block, automatic built-in message generation is disabled. Any message you do *not* specify in `config.txt` will remain blank/silent (`""`). For this reason, **the easiest way to start is to copy a complete default `config.txt`** (such as the example below or `doc/config.txt` from the [ckt-defect GitHub repository](https://github.com/IowaScaledEngineering/ckt-defect)) and edit only the lines you want to change.
* **Custom words need `.wav` files:** If you put a new word (like `bnsf` or `subdivision`) into a spoken message in `config.txt`, make sure you also use an SD card voice folder that includes `bnsf.wav` and `subdivision.wav`—otherwise the detector will play a horn sound where that word belongs.

### File Syntax Rules

* **Key-value pairs:** Write `key = value`. Spaces around `=` are trimmed automatically. Keys are **case-insensitive** (`trackName1` and `trackname1` are identical), while values preserve capitalization for LCD displays (spoken words are lowercased automatically when matching `.wav` filenames).
* **Comments:**
    * Full-line comments may start with `#` or `;`.
    * **Inline comments must start with `;`** (anything after `;` on a line is ignored). Do **not** use `#` for inline comments on a setting line, because `#` is used for message tokens like `#milepost` and `#tone`.
* **Section headers:** Global settings can appear at the top of the file or under `[general]` (aliases: `[global]`, `[config]`). Each custom defect starts with a `[defect]` header.
* **Allowed string characters:** Letters, numbers, spaces, and `_ - : . / \ = , # ? ! [ ] |`. Maximum line length is 1024 characters. Both Windows (`CRLF`) and Unix/Mac (`LF`) line endings (with or without UTF-8 BOM) are supported.

### Global Configuration Keys

These keys override hardware names, voice selection, and global defect behavior:

| Key (Aliases) | Format / Limits | Description |
| :--- | :--- | :--- |
| `trackName1` (`trackNameA`) | Text, max 16 chars | Custom name for Track A (hides *Track A Name* menu). |
| `trackName2` (`trackNameB`) | Text, max 16 chars | Custom name for Track B (hides *Track B Name* menu). |
| `direction1Name` | Text, max 16 chars | Custom name for Direction 1 (hides *Direction 1 Name* menu). |
| `direction2Name` | Text, max 16 chars | Custom name for Direction 2 (hides *Direction 2 Name* menu). |
| `railName` | `"Side1/Side2"` | Rail pair separated by `/` (e.g., `North/South`). `#rail` picks one side at random. If no `/` is present, the full string is used. |
| `vocabSelected` | Folder name, max 31 chars | Forces a specific `vocab/<name>` folder on the SD card (letters, digits, `_`, `-` only; hides *Vocab Select* menu). |
| `integrityEnable` (`defectIntegrityEnable`) | `on`/`off`, `true`/`false`, `yes`/`no`, `1`/`0` | Enables or disables random simulated integrity failures. |
| `integrityTrainRate` (`defectIntegrityTrainRate`) | Integer, `0` to `999999` | Average random integrity failure rate (`1` in `N` trains). Setting `0` also disables random integrity failures. |
| `maxDefects` | Integer, `1` to `9` | Maximum individual defects read in `#defectlist` before playing `excessAlarmsMsg`. |

### Global Message Keys

Each announcement typically has a **spoken** key (converted into `.wav` playback) and an optional **display** key (shown on lines 1 to 3 of the 20×4 LCD):

| Key | When It Plays / Displays |
| :--- | :--- |
| `entranceMsg` | Spoken when a train reaches **Entrance Axles**. *(No separate display message; Home screen shows `ACTIVE`.)* |
| `exitCleanMsg` | Spoken exit broadcast when a train clears with no defects. |
| `exitCleanDisplayMsg` | LCD summary for a clean exit. |
| `exitDefectMsg` | Spoken exit broadcast when a train clears with one or more defects (use `#defectlist` to insert them). |
| `exitDefectDisplayMsg` | LCD summary for a defect exit. |
| `integrityMsg` | Spoken when a random simulated integrity failure triggers. |
| `integrityDisplayMsg` | LCD text for a random integrity failure. |
| `minAxleMsg` | Spoken when a train departs with fewer than **Minimum Axles**. |
| `minAxleDisplayMsg` | LCD text for a minimum-axle failure. |
| `tooSlowMsg` | Spoken when a train is below **Minimum Speed** (also inserted by `#tooslow`). |
| `tooSlowDisplayMsg` | LCD text when a train is below **Minimum Speed** (also inserted by `#tooslow` on display lines). |
| `detectorBlockedMsg` | Spoken if an axle stops directly in front of a sensor until timeout. |
| `detectorBlockedDisplayMsg` | LCD text when a sensor is blocked. |
| `excessAlarmsMsg` | Appended to `#defectlist` if a train exceeds `maxDefects` alarms. |

### Defining Custom Defects (`[defect]`)

Add one `[defect]` block for each defect type you want the detector to simulate. All four keys are **required** in every `[defect]` block:

```ini
[defect]
alertMsg   = #tone #track hot journal axle #axle #rail rail
displayMsg = #track\Hot Journal\Axle #axle #rail Rail
detailMsg  = #ord alarm hot journal axle #axle #rail rail
axleRate   = 125
```

* **`alertMsg`:** Spoken immediately when the defect triggers while the train is passing. Leave blank (`alertMsg =`) to disable live spoken alerts for this defect.
* **`displayMsg`:** Shown on the LCD when the live alert triggers (leave blank if `alertMsg` is blank).
* **`detailMsg`:** Spoken description saved for the exit broadcast and inserted wherever `#defectlist` appears in `exitDefectMsg`.
* **`axleRate`:** Integer from `1` to `999999` (`1` defect per `N` axles on average). Rarest defects (largest `axleRate`) are evaluated first on each axle.

If you want to place additional global settings *after* a `[defect]` block, add a `[general]` header line first so the parser knows the `[defect]` block has ended.

### Dynamic Tokens & Formatting Reference

You can embed `#` tokens inside any spoken or display message. At runtime, the detector replaces each token with live data.

#### Live Data Tokens

| Token | Spoken Output | LCD Display Output |
| :--- | :--- | :--- |
| `#milepost` | Individual digits + `point` (e.g., `3 4 6 . 9`) | Decimal number (e.g., `346.9`) |
| `#track` | Active track name (e.g., `Track 1`) | Active track name |
| `#direction` | Detected direction name (or blank if unknown) | Detected direction name |
| `#rail` | Randomly chosen side from `railName` (e.g., `Left`) | Chosen rail side |
| `#axle` | Specific axle number of a defect (digits) | Integer (e.g., `14`) |
| `#axles` | Total axle count of the train (digits) | Integer (e.g., `124`) |
| `#speed` | Measured speed in MPH or KPH (digits) | Integer (e.g., `45`) |
| `#length` | Estimated train length in ft or m (digits) | Integer (e.g., `5420`) |
| `#temp` | Rounded temperature (`minus` spoken if negative) | Integer (e.g., `72` or `-5`) |
| `#defectlist` | All recorded defect `detailMsg` strings, separated by spaces | *(Intended for spoken `exitDefectMsg`)* |
| `#tooslow[fallback]` | If train was too slow, inserts `tooSlowMsg`; otherwise inserts `fallback` (evaluating tokens inside `[...]`). Omit `[...]` to insert nothing when speed is normal. | Same, using `tooSlowDisplayMsg` when slow. |

#### LCD Width & Alignment Modifiers

For neat columns on the 20×4 LCD, append `:W` to `#track`, `#direction`, `#rail`, `#axle`, `#axles`, `#speed`, `#length`, or `#temp`:

* **Positive `:W`** right-aligns the value in a `W`-character field (e.g., `AXLES:#axles:3` formats `48` as `AXLES: 48`). Text tokens longer than `W` are clipped to `W` characters.
* **Negative `:-W`** left-aligns the value in a `W`-character field (e.g., `A:#axles:-3` formats `48` as `A:48 `).
* **`#milepost:W.D`** also lets you set the number of decimal places `.D` (`0` to `6`, default `1`). For example, `#milepost:4.0` rounds `346.9` to ` 347` for railroads that announce whole mileposts.

#### Audio Control Commands (Spoken Messages Only)

| Command | Default | Description & Examples |
| :--- | :--- | :--- |
| `#tone` / `#tone=M` / `#tone=M,N` | `M=10` (1.0 s), `N=1` (1/2 vol) | Plays a 1 kHz alert tone. `M` is duration in tenths of a second (`0` to `100`, i.e., `0.0` to `10.0` seconds). `N` is volume attenuation (`0` to `15`), where amplitude is `1 / (2^N)` (`0` = full scale, `1` = 1/2, `2` = 1/4, `3` = 1/8). Example: `#tone=2` plays a crisp 0.2-second beep; `#tone=5,2` plays a softer 0.5-second tone. |
| `#pause` / `#pause=M` | `M=5` (0.5 s) | Inserts silence for `M` tenths of a second (`0` to `100`). Example: `#pause=10` adds a 1.0-second pause. |
| `#ord` | Starts at `first` | Speaks `first`, `second`, `third`, ... `ninth`, automatically advancing each time `#ord` appears in a broadcast. Used in defect `detailMsg`. |
| `#count` | Starts at `1` | Speaks `1`, `2`, `3`, ..., automatically advancing each time `#count` appears in a broadcast. Used in defect `detailMsg`. |

#### LCD Line Breaks

In any `displayMsg` or `*DisplayMsg` value:

* Use a single backslash **`\`** to start a new line (up to 3 lines total; each line is automatically centered and truncated to 20 characters, leaving row 4 for the soft keys).
* Use a double backslash **`\\`** if you need a literal backslash character on the LCD.

### Complete Example `config.txt`

Here is a practical example customizing the detector for a double-track railroad using custom railroad branding, short attention tones, and a custom *"shifted load"* defect (assuming `vocab/my-railroad/` contains the extra words `bnsf`, `subdivision`, and `shifted`):

```ini
# Custom BNSF-style Talking Defect Detector Configuration

[general]
trackName1 = Main 1
trackName2 = Main 2
direction1Name = Eastbound
direction2Name = Westbound
railName = North/South
vocabSelected = my-railroad

integrityEnable = on
integrityTrainRate = 250
maxDefects = 3

# Spoken and LCD messages
entranceMsg = bnsf detector milepost #milepost #track
exitCleanMsg = bnsf detector milepost #milepost #track #direction no defects #pause=5 total axles #axles train speed #speed temperature #temp degrees detector out
exitCleanDisplayMsg = #track\NO DEFECTS\AXLES:#axles:3  SPEED:#speed:3

exitDefectMsg = bnsf detector milepost #milepost #track #direction #defectlist total axles #axles train speed #speed detector out
exitDefectDisplayMsg = #track\DEFECT DETECTED!\AXLES:#axles:3  SPEED:#speed:3

integrityMsg = bnsf detector milepost #milepost integrity failure
integrityDisplayMsg = #track\INTEGRITY FAILURE\

minAxleMsg = bnsf detector milepost #milepost integrity failure total axles #axles
minAxleDisplayMsg = #track\INTEGRITY FAILURE\AXLES:#axles:3

tooSlowMsg = bnsf detector milepost #milepost train 2 slow
tooSlowDisplayMsg = #track\TRAIN TOO SLOW\SPEED:#speed:3

detectorBlockedMsg = bnsf detector milepost #milepost detector blocked
detectorBlockedDisplayMsg = #track\DETECTOR BLOCKED\

excessAlarmsMsg = excessive alarms

# Custom defect definitions
[defect]
alertMsg   = #tone=3 #track hot journal axle #axle #rail rail
displayMsg = #track\Hot Journal\Axle #axle #rail Rail
detailMsg  = #ord alarm hot journal axle #axle #rail rail
axleRate   = 1500

[defect]
alertMsg   = #tone=3 #track dragging equipment near axle #axle
displayMsg = #track\Dragging Equipment\Axle #axle
detailMsg  = #ord alarm dragging equipment near axle #axle
axleRate   = 2500

[defect]
alertMsg   = #tone=3 #track shifted load near axle #axle
displayMsg = #track\Shifted Load\Axle #axle
detailMsg  = #ord alarm shifted load near axle #axle
axleRate   = 4000
```

### Troubleshooting `config.txt` Errors

If there is a mistake in `config.txt`, the detector will not silently ignore it—instead, it plays a warning sound and stops on an error screen showing the exact **line number**, **error type**, and **detail**:

![Configuration file error screen](img/lcd-config-error.png){width="380px"}

Remove the microSD card, fix the line reported on the screen, reinsert the card, and press **REBOOT** (Button 4) to try again.

Common pitfalls to watch for:

* **Inline `#` comments:** Remember to use `;` (not `#`) for comments at the end of a `key = value` line.
* **Missing `[defect]` keys:** Every `[defect]` section must include all four keys (`alertMsg`, `displayMsg`, `detailMsg`, and `axleRate`), even if `alertMsg =` and `displayMsg =` are intentionally left blank.
* **Putting global keys after `[defect]`:** Always place global settings above your `[defect]` blocks, or add a `[general]` header before resuming global keys.
* **Horn honks instead of a word:** This means a word in your message doesn't have a matching lowercase `.wav` file (or failed WAV format validation) in your active voice folder. Check [Diagnostics → Vocab Status](menu-ref.md#vocab-status) or the 115200-baud USB serial output to pinpoint which word is missing.
