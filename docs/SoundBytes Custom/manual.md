---
title: User Manual
---
# SoundBytes Custom User Manual

## Overview

The SoundBytes Custom makes it easy to add rich, realistic sound to your model
railroad, module, diorama, or display.  It plays custom WAV and MP3 audio files
from a microSD card and supports polyphonic playback, meaning you can play a
continuous background soundscape while triggering up to four independent sound
effects simultaneously, all mixed together cleanly through the speaker.

Inputs can come from simple switches or push buttons, optical train detectors,
Arduinos, or any other device with an open-collector output—or event channels
can be configured to self-trigger automatically at random intervals with no
external wiring required.  Complete with control board, speaker, and microSD
card, the SoundBytes Custom is a turnkey audio solution right out of the box.

!!! note "Version 2+ Firmware"
    Note:  Many of the features described in this manual - such as mp3 support and polyphonic playback - come from the version 2 firmware upgrade.  For full details, see the [Firmware Differences](#firmware-differences) section.  Original hardware can be upgraded with the new firmware - see the [Upgrading Firmware](#upgrading-firmware) section below.  If you'd prefer stay with the version 1 firmware, the [original manual](./manual-v1.md) is still available as well to avoid confusion.

### Features

* Plays both wave and mp3 files, mono or stereo, across a wide range of sample rates
* 5-channel polyphonic mixer - can play an ambient background layer plus up to four triggered event sounds at the same time
* Flexible playback modes: Ambient, One-Shot, Continuous, Beginning-Middle-End (BME), and Combined Ambient + Event mode
* Advanced configuration options for per-folder volume balancing, fade speeds,
  ambient silence pauses, per-input sensor off-delay (ideal for bridging
  gaps between railcars on optical train detectors), and per-channel random
  self-triggering (with optional hold on duration)
* Playback can be initiated automatically via internal random self-triggering,
  or externally with switches, push buttons, an Arduino, or any device with an
  [open-collector](../Tips and Tricks/Articles/opencollector.md) output (or both
  at the same time)
* Compatible with [TrainSpotter](https://www.iascaled.com/TrainSpotter) and
  [ATOM](https://www.iascaled.com/Atom) detectors
* Comes complete with speaker, control board, and microSD card
* Powered from 5V to 24V DC (or via USB)

### Typical Applications

* Layered layout soundscapes (e.g. a continuously rushing river with triggered
  crossing bells, horns, or animal sounds mixed on top)
* Unattended standalone soundscapes with randomly self-triggered wildlife,
  church bells, yard activity, or distant horns layered over continuous ambient
  audio
* Triggered industry, yard, farm, and town sound effects
* Grade crossings, bridges, and depot voice announcements
* Animated dioramas and displays

---

## Quick Start Guide

### Step 1 - Power

The SoundBytes Custom is powered from 5V to 24V DC, applied through connector J1
(positive to `VIN`, negative to `GND`).  Alternatively, the USB jack can be used
to power the SoundBytes Custom from a USB power adapter or a PC.

![](img/snd-player-power.jpg)

To power the SoundBytes Custom directly from the DCC bus, a
[power adapter](https://www.iascaled.com/store/CKT-DCCPWR) is available.

### Step 2 - Speaker

The speaker attaches to connector J6 (`SPK OUT`) on the board.  It can be
mounted above or below the layout.  When mounting it below, boring a hole in the
scenery or benchwork and covering it with thin scenery material or a grille
usually improves sound fidelity.  This may involve some experimentation.

![](img/snd-player-spk.jpg)

### Step 3 - Event Input(s)

Various input sources can be used to initiate sound playback on the SoundBytes
Custom.  In all cases, an input is activated by connecting it to **GND**.  This
can be done with a toggle switch, a push button, a
[TrainSpotter](https://www.iascaled.com/TrainSpotter) or
[ATOM detector](https://www.iascaled.com/Atom), or many other devices.  An
Arduino or other electronic module can also be used, provided its output is an
[open-collector](../Tips and Tricks/Articles/opencollector.md) (active-low to
GND) style output.

!!! warning "Maximum Voltage"
    Do not apply more than 3.3V to the inputs.  The SoundBytes Custom may be
    damaged by higher voltages.

The SoundBytes Custom has four independent event inputs: **IN1**, **IN2**,
**IN3**, and **IN4** on the terminal blocks around the perimeter of the board.
The **G** terminals provide convenient GND connections for wiring switches, push
buttons, or sensors.

![](img/snd-player-in12.jpg)
![](img/snd-player-in34.jpg)

Additionally, power and GND for external sensors (such as a TrainSpotter or ATOM
detector) are available on the **SNS PWR** and **SNS GND** terminal blocks.

!!! note "Optional Wiring with Self-Triggering"
    If you want one or more event channels (`event1`–`event4`) to play
    automatically at intervals without external switches or sensors, you
    can leave those inputs unwired and configure
    [Self-Triggering](#self-triggering)
    in `config.txt`.  If a channel has both a physical input wired and
    self-triggering configured, **either** one will trigger it.

### Step 4 - Sound File(s)

Copy your `.wav` or `.mp3` sound files onto the microSD card and insert it into
the board.  For the simplest setup, you can drop audio files directly into the
root directory of the card—or organize them into folders for triggered events
and multi-layer mixing.  See [Sound Files](#sound-files) and
[Modes of Operation](#modes-of-operation) below for details.

---

## Operation

### Startup Indicator

After powering up (or inserting a microSD card), the **blue LED** will flash
**two sets of fast double blinks** (`blink-blink ... blink-blink`) to confirm
that valid sound files were found and the SoundBytes Custom is ready.

If no microSD card is inserted, the card cannot be read, or no valid sound files
are found, the **blue and orange LEDs** will blink alternately instead.

During normal operation, the blue LED turns on whenever any input (`IN1`–`IN4`)
is active (including while an input is being held active by a configured
[sensor off-delay](#sensor-off-delay) or an active
[self-trigger hold](#self-triggering)).

### Master Volume Control

The SoundBytes Custom has **30 master volume levels**, saved automatically so
your setting is remembered across power cycles:

* **Level 0:** Mute
* **Levels 1–19:** Attenuated below nominal
* **Level 20 (Default):** Nominal full-scale playback
* **Levels 21–30:** Digital boost (up to 2× gain) for unusually quiet custom
  recordings.  Use boost levels with care, as pushing already-loud audio past
  level 20 engages the limiter more heavily.

To adjust master volume, press the **VOL UP** or **VOL DN** button on the board.
The amber LED blinks briefly on each press, blinks **longer** when you land on
the default level 20, and blinks **rapidly** when you reach the minimum (0) or
maximum (30) level.

To adjust the relative loudness of individual folders (for example, making a
background river quieter than triggered horns or announcements), see
[Per-Folder Volume Mixing](#per-folder-volume-mixing) under
[Advanced Configuration (`config.txt`)](#advanced-configuration-configtxt).

### Sound Files

Audio files are loaded from the microSD card.  Both **WAV** and **MP3** files
are supported, and you can freely mix WAV and MP3 files—and even files with
different sample rates—on the same card and play them at the same time.

**Supported WAV format:**

* `.wav` filename extension (case-insensitive)
* Uncompressed 16-bit PCM
* Mono or stereo (stereo files are automatically mixed down to mono)

**Supported MP3 format:**

* `.mp3` filename extension (case-insensitive)
* MPEG-1, MPEG-2, or MPEG-2.5 Layer III
* Mono or stereo, constant bitrate (CBR) or variable bitrate (VBR)
* Standard ID3v1/ID3v2 metadata tags are skipped automatically, and LAME /
  FFmpeg gapless delay & padding tags are honored for clean seamless looping

**Supported sample rates (WAV and MP3):**

* **8, 11.025, 12, 16, 22.05, 24, 32, 44.1, or 48 kHz**

All audio is resampled in real time to 44.1 kHz internally so multiple sounds of
different sample rates can play and mix together smoothly.

!!! note "microSD Card Format"
    The microSD card must be formatted as **FAT32** or **FAT16** (**exFAT** and
    **NTFS** are not supported).  Most cards up to 32 GB—including the card
    supplied with the SoundBytes Custom—come pre-formatted and work out of the
    box.  Small commercial FAT16 cards are also supported automatically.

### Option Files

For some event modes, special **option files** are placed inside an event folder
to select its behavior.  Option files must have the exact filename shown in the
tables below, ending in `.opt`.  The contents of an option file do not matter—it
can be a completely empty 0-byte file.

!!! warning "Windows Hidden Filename Extensions"
    Windows hides filename extensions by default, which can accidentally create
    files named `continuous.opt.txt` instead of `continuous.opt`.  To check and
    fix this in Windows File Explorer, open **View → Show → File name
    extensions** (Windows 11) or **View → Options → View tab** and uncheck
    **"Hide extensions for known file types"** (Windows 10).

---

## Modes of Operation

The SoundBytes Custom automatically chooses its mode based on which folders and
files are present on the microSD card:

| What is on the microSD card | Resulting Mode |
| --------------------------- | -------------- |
| No folders (audio files placed directly in the root `/` ) | **Ambient-Only Mode** (Files from the ambient folder play continuously, and any input unmutes/mutes the ambient sound) |
| Only `/ambient` folder | **Ambient-Only Mode** (Files from the ambient folder play continuously, and any input unmutes/mutes the ambient sound) |
| Only `/event1`–`/event4` folders | **Polyphonic Event Mode** (`IN1`–`IN4` and/or configured self-triggers activate `event1`–`event4`, mixed together) |
| **Both** `/ambient` **and** one or more `/event1`–`/event4` folders | **Combined Ambient + Event Mode** (`ambient` plays continuously in the background while `IN1`–`IN4` and/or self-triggers play events mixed on top) |

### Ambient-Only Mode

In Ambient-Only Mode, the SoundBytes Custom plays the sound files in random
order (avoiding immediate repeats when three or more files are present).

* Connecting any input (`IN1`–`IN4`) to GND smoothly fades the volume up so
  the ambient audio plays through the speaker.
* Disconnecting all inputs from GND smoothly fades the volume down to mute.
* Even while muted, the tracks continue advancing internally so the sound is
  naturally randomized each time it unmutes.
* By default (`silenceMax = 0`), ambient tracks loop **seamlessly** with a
  subtle micro-crossfade at the seam so continuous beds (like a river, rain, or
  yard ambience) play without interruption.  If you want random pauses between
  clips (such as occasional wildlife or distant noises), set `silenceMin` and
  `silenceMax` in `config.txt`.

!!! note "Always-On Ambient Play"
    In Ambient-Only Mode, if you want the sound to play continuously whenever
    the board is powered, simply connect any input (`IN1`–`IN4`) to its adjacent
    **G** (GND) terminal with a short jumper wire.

**How to set up Ambient-Only Mode:**

* Place your `.wav` / `.mp3` files inside a folder named **`ambient`** in the
  root directory of the microSD card (with no sounds in `event1`–`event4`),
  *or*
* Simply drop your `.wav` / `.mp3` files directly into the root directory of the microSD card with no `ambient` or `event1`–`4` folders—the player will automatically treat them as Ambient-Only Mode.

### Combined Ambient + Event Mode

If your microSD card has valid sound files in **`ambient`** **and** in at least
one **`event1`**–**`event4`** folder, both run **at the same time**:

* The **`ambient`** folder automatically fades in at power-up and plays
  continuously in the background—**no jumper wire is needed**.
* Inputs **`IN1`–`IN4`** (and/or optional **`event1SelfTrigger`–`event4SelfTrigger`**
  settings in `config.txt`) trigger **`event1`–`event4`** independently, mixing
  those sounds right on top of the ambient background.

For example, you can put a looping river sound in `/ambient` (set to 45% in
`config.txt` so it sits softly in the background), a self-triggering splash in the stream in
`/event1` (playing every 20–90 seconds on its own), the sound of a water tank spout being pulled down and filling a tender in `/event2` that's triggered by a sensor in the track, and a push-button train whistle in `/event3`—and play any combination of them simultaneously over the river.

### Event Mode (Polyphonic)

Folders named **`event1`**, **`event2`**, **`event3`**, and/or **`event4`** in
the root directory of the microSD card correspond directly to inputs **IN1**,
**IN2**, **IN3**, and **IN4** (and optionally to internal self-triggers
configured via `event1SelfTrigger`–`event4SelfTrigger` in `config.txt`).

All four event channels run independently and polyphonically:

* Triggering multiple inputs at the same time (or triggering a second input
  while another is already playing) mixes all active event sounds together
  cleanly—one event never blocks another.
* Each event folder can use its own independent playback mode (One-Shot,
  Continuous, or Beginning-Middle-End) and its own mix level, sensor off-delay,
  and optional self-trigger settings.
* Each individual event channel plays one voice at a time: if an event is
  re-triggered while its own sound is still playing, the re-trigger is ignored
  until that sound finishes.

#### One-Shot Mode

One-Shot Mode is the default for any event folder that contains no mode option
file.

When the input is activated (connected to GND) or its self-trigger fires, one
randomly selected sound file from that event's folder plays from start to
finish, regardless of how quickly the input is released.  Playback will not
repeat automatically on a held physical input; to play again manually, the input
must be deactivated (disconnected from GND) and reactivated once the sound has
finished.

##### Option Files

| Option File | Description |
| ----------- | ----------- |
| *(none)*    | No option files should be present for One-Shot Mode. |

#### Continuous Mode

When the input is activated (connected to GND) or its self-trigger holds active,
Continuous Mode randomly picks a sound file from that event's folder and plays
it.  As long as the input remains active, playback loops **seamlessly**—either
repeating the same file or picking a new random file after each pass (depending
on `shuffle.opt`).

When the input is deactivated:

* **Without `level.opt`:** The currently playing clip finishes naturally and
  then stops.
* **With `level.opt`:** Only that event channel smoothly fades out and stops
  immediately, leaving any other playing events or ambient audio undisturbed.

##### Option Files

| Option File      | Description |
| ---------------- | ----------- |
| `continuous.opt` | **Required** to select Continuous Mode. |
| `shuffle.opt`    | *(Optional)* Picks a new randomly selected file each time a clip finishes while the input remains active (avoiding immediate repeats when 3 or more files are present).  Without `shuffle.opt`, the initially selected file repeats in a loop. |
| `level.opt`      | *(Optional)* Smoothly fades out and stops that event channel immediately when its input is deactivated.  Without `level.opt`, the currently playing sound finishes naturally. |

#### Beginning-Middle-End (BME) Mode

Beginning-Middle-End Mode is designed for repeating effects that need a distinct
lead-in and lead-out—such as a locomotive whistle/horn, a bell winding up and
ringing down, an industrial machine starting and stopping, or a train
approaching, passing, and receding.

1. When the input is activated (connected to GND) or its self-trigger holds
   active, the **beginning** sound plays (if present).
2. While the input remains active, the **middle** sound(s) loop seamlessly in a
   random order with sample-accurate transitions.
3. Once the input is deactivated, the player transitions seamlessly into the
   **end** sound (if present) and stops.  If the input was released before the
   beginning sound finished, the middle sound(s) are skipped and the beginning
   transitions directly into the end sound.

Transitions in BME Mode are seamless even if the files have different sample
rates.

Required filenames inside the event folder (`.wav` or `.mp3`, case-insensitive):

* **`begin.wav`** or **`begin.mp3`**: the beginning sound *(optional)*
* **`end.wav`** or **`end.mp3`**: the end sound *(optional)*
* Any other `.wav` or `.mp3` files in the folder are randomly played as the
  **middle** sound(s).

##### Option Files

| Option File | Description |
| ----------- | ----------- |
| `bme.opt`   | **Required** to select Beginning-Middle-End Mode. |

---

## Advanced Configuration (`config.txt`)

You can optionally place a plain-text file named **`config.txt`** in the root
directory of the microSD card to customize silence intervals, fade speeds,
per-folder mix volumes, per-channel sensor off-delays, and per-channel random
self-triggering.

* Format is `key = value`, one setting per line.
* Keys are case-insensitive (e.g., `ambientVolume`, `ambientvolume`, and
  `AMBIENTVOLUME` all work).
* Blank lines, lines starting with `#`, and inline `#` comments are ignored.
* Any setting omitted from `config.txt` uses its default value.

### Available Settings

| Key | Default | Range / Units | Description |
| --- | ------- | ------------- | ----------- |
| <span style="white-space: nowrap;">`silenceMin`</span> | `0` | Tenths of seconds (`10` = 1.0s) | Minimum random silence pause inserted between ambient tracks. |
| <span style="white-space: nowrap;">`silenceMax`</span> | `0` | Tenths of seconds (`10` = 1.0s) | Maximum random silence pause between ambient tracks.  Leave at `0` for continuous seamless ambient looping. |
| <span style="white-space: nowrap;">`volumeUp`</span> | `10` | `1`–`255` | Fade-in / volume-up smoothing rate (larger = slower fade-in) |
| <span style="white-space: nowrap;">`volumeDown`</span> | `8` | `1`–`255` | Fade-out / volume-down smoothing rate for `level.opt` and input-gated ambient (larger = slower fade-out). |
| <span style="white-space: nowrap;">`ambientVolume`</span> | `100` | `0`–`100` (%) | Relative mix level for the `/ambient` channel |
| <span style="white-space: nowrap;">`event1Volume`</span> | `100` | `0`–`100` (%) | Relative mix level for `/event1` |
| <span style="white-space: nowrap;">`event2Volume`</span> | `100` | `0`–`100` (%) | Relative mix level for `/event2` |
| <span style="white-space: nowrap;">`event3Volume`</span> | `100` | `0`–`100` (%) | Relative mix level for `/event3` |
| <span style="white-space: nowrap;">`event4Volume`</span> | `100` | `0`–`100` (%) | Relative mix level for `/event4` |
| <span style="white-space: nowrap;">`event1OffDelay`</span> | `0` | Tenths of a second (`20` = 2.0s) | How long physical input `IN1` stays logically active after the sensor clears. |
| <span style="white-space: nowrap;">`event2OffDelay`</span> | `0` | Tenths of a second (`20` = 2.0s) | How long physical input `IN2` stays logically active after the sensor clears. |
| <span style="white-space: nowrap;">`event3OffDelay`</span> | `0` | Tenths of a second (`20` = 2.0s) | How long physical input `IN3` stays logically active after the sensor clears. |
| <span style="white-space: nowrap;">`event4OffDelay`</span> | `0` | Tenths of a second (`20` = 2.0s) | How long physical input `IN4` stays logically active after the sensor clears. |
| <span style="white-space: nowrap;">`event1SelfTrigger`</span> | *(off)* | Whole seconds: `<min>,<max>[,<hold>[,<holdMax>]]` | Automatically triggers `/event1` after a random wait between `min` and `max` seconds (with optional hold duration). |
| <span style="white-space: nowrap;">`event2SelfTrigger`</span> | *(off)* | Whole seconds: `<min>,<max>[,<hold>[,<holdMax>]]` | Automatically triggers `/event2` after a random wait between `min` and `max` seconds (with optional hold duration). |
| <span style="white-space: nowrap;">`event3SelfTrigger`</span> | *(off)* | Whole seconds: `<min>,<max>[,<hold>[,<holdMax>]]` | Automatically triggers `/event3` after a random wait between `min` and `max` seconds (with optional hold duration). |
| <span style="white-space: nowrap;">`event4SelfTrigger`</span> | *(off)* | Whole seconds: `<min>,<max>[,<hold>[,<holdMax>]]` | Automatically triggers `/event4` after a random wait between `min` and `max` seconds (with optional hold duration). |

### Per-Folder Volume Mixing

The `ambientVolume` and `event1Volume`–`event4Volume` settings use a perceptual audio curve so numbers feel natural to the human ear:

* **`100`** — Full volume (`0 dB`)
* **`70`** — Noticeably softer (`-6 dB`)
* **`50`** — Roughly half as loud (`-12 dB`)
* **`30`** — Quiet background (`-21 dB`)
* **`0`** — Muted

### Sensor Off-Delay

Optical and current-based train detectors (such as the TrainSpotter or ATOM) can briefly drop out, or other input types can briefly glitch where you really want continuous playback.  Setting
`event1OffDelay`–`event4OffDelay` (in tenths of a second) holds that physical input active across brief gaps:

* In *Continuous* and *BME* modes, the sound keeps playing smoothly through
  the entire train and only ends/fades out once the sensor stays clear for the
  full off-delay after the last car passes.
* In *One-Shot* mode, it prevents the sound from falsely re-triggering on car
  gaps while a train is still passing over the sensor.
* In *Ambient-Only* mode, it keeps ambient unmuted across brief dropouts on
  that input.

### Self-Triggering

If you want one or more event channels to fire automatically without external
switches or sensors, add an `event1SelfTrigger` through `event4SelfTrigger` line
in `config.txt`.  Unlike `silenceMin`/`silenceMax` and `eventNOffDelay`, all
self-trigger values are specified in full seconds (comma-separated):

| Format | Behavior |
| ------ | -------- |
| `eventNSelfTrigger = <min>, <max>` | **Momentary trigger** (ideal for **One-Shot** mode).  Waits a random time between `min` and `max` seconds, then triggers the event once. If `min` and `max` are the same, waits exactly that number of seconds. |
| `eventNSelfTrigger = <min>, <max>, <onMin>, <onMax>` | **Continuous trigger** (ideal for **Continuous** or **BME** mode).  Waits a random time between `min` and `max` seconds, then holds the channel active for a random time between `onMin` and `onMax` seconds. If `min` and `max` are the same, waits exactly that number of seconds. If `onMin` and `onMax` are the same, triggers playback for exactly that number of seconds.|

**How self-triggering behaves:**

* *Works alongside physical inputs:* When `eventNSelfTrigger` is configured,
  *either* the internal random timer or the physical input (`IN1`–`IN4`) will
  trigger the channel:
  * Activating the physical input during a random wait plays the event
    immediately and starts a fresh random wait once playback finishes.
  * Activating the physical input during an active self-trigger hold seamlessly
    keeps the channel active until the physical input releases (plus any
    configured `eventNOffDelay`).
* *Wait measured between plays:* At power-up, each configured channel waits an
  initial random interval (`min`–`max` seconds) before its first trigger so all
  channels do not fire simultaneously on startup.  After playback finishes
  (including any Continuous fade-out or BME `end` sound) and the physical input
  is clear, the next random wait begins.
* *Sub-second randomization & fixed intervals:* Random waits and random holds
  are chosen smoothly down to millisecond resolution between the configured min
  and max seconds.  Setting `min` equal to `max` (for example,
  `event1SelfTrigger = 30, 30`) uses a fixed 30-second wait between plays.
* *Independent of `eventNOffDelay`:* Any configured `eventNOffDelay` applies
  only to the physical input and is not added on top of a self-trigger's
  `<hold>` duration.
* *Empty folders ignored:* Self-triggering is ignored for any event folder
  that contains no valid audio files (and does not affect Ambient-Only Mode).

### Example `config.txt`

```ini
# Soft continuous river in /ambient, balanced event channels on top
ambientVolume = 45
event1Volume = 85
event2Volume = 100
event3Volume = 75
event4Volume = 80

# Bridge gaps between railcars on optical detectors connected to IN2 and IN3
event2OffDelay = 20    # 2.0 seconds
event3OffDelay = 15    # 1.5 seconds

# Internal random self-triggering (values in whole seconds)
# Physical inputs IN1-IN4 still work alongside self-triggering
event1SelfTrigger = 15, 60           # One-Shot: trigger every 15-60s
event2SelfTrigger = 30, 30           # One-Shot: trigger every 30 seconds exactly
event3SelfTrigger = 30, 120, 5       # Continuous/BME: every 30-120s, hold 5s
event4SelfTrigger = 45, 180, 3, 10   # Continuous/BME: every 45-180s, hold 3-10s

# Gentle fade-in and fade-out for level.opt / ambient mute
volumeUp = 10
volumeDown = 8
```

---

## Alternate Speakers

The SoundBytes Custom includes a compact 8-ohm speaker enclosure that mounts
easily under the benchwork and works well for most installations.  If you need
more output power, you have two options:

* *Use a larger speaker (4 to 8 ohms):* The onboard amplifier supports any
  4- to 8-ohm speaker and delivers up to approximately 1.3W into a 4-ohm load
  (compared to 0.8W into the included 8-ohm speaker).  To attach an alternate
  speaker, cut and splice the included speaker cable—connect the **yellow and
  red** wires to the positive (`+`) terminal and the **blue and black** wires
  to the negative (`-`) terminal.
* *Add a second 8-ohm speaker in parallel:* A second 8-ohm speaker module can
  be ordered from ISE and wired in parallel with the included speaker (forming
  a 4-ohm load).  Contact us at [support@iascaled.com](mailto:support@iascaled.com)
  for details.

---

## Upgrading Firmware

Updating your SoundBytes Custom takes only a few minutes and is done right through your web browser and a USB cable.  No special programmer or software installation is required.  If you ever run into trouble, there's no danger - you cannot permanently damage the board from a failed update.  You can simply retry the steps below from the beginning.

See the [USB Firmware Update](../Tips%20and%20Tricks/Updating%20Firmware/usb-update.md) page for details on how to update.  Note that the SoundBytes Custom does not have a bootloader button, so you must use *option A* to enter the bootloader in step 2 of the update process.

* [SoundBytes Custom firmware v2.0.0](https://github.com/IowaScaledEngineering/snd-player/raw/refs/heads/master/src/release/snd-player-2.0.0-16c1f6.bin) *(Dec 28, 2026)*
* [SoundBytes Custom firmware v1.0.0](https://github.com/IowaScaledEngineering/snd-player/raw/refs/heads/master/src/release/snd-player-1.0.0-549288.bin) *(Jan 20, 2026)*


### Firmware Differences

This manual covers the newer version 2 and later for the SoundBytes Custom, which included several notable changes and upgrades. Boards before January 2027 shipped with the original version 1 firmware.  The hardware is the same, and older boards can be updated to take advantage of the new capabilities.  See
[Upgrading Firmware](#upgrading-firmware) for instructions.

You can quickly tell which firmware a board is running by watching the **blue LED** at power-up (with a valid microSD card inserted): the original firmware flashes **four steady blinks**, while the polyphonic firmware flashes **two sets of fast double blinks** (`blink-blink ... blink-blink`).

### Summary of Differences

| Feature | V1 Firmware | V2+ Firmware |
| ------- | ----------------- | ------------------- |
| **Simultaneous Channels** | 1 channel at a time (monophonic); active events queue one after another | Up to 5 channels mixed simultaneously (`/ambient` + `/event1`–`/event4`) |
| **Ambient + Event Folders** | `/ambient` takes precedence and ignores any event folders on the card | **Combined Ambient + Event Mode**: `/ambient` plays automatically at power-up (no jumper needed) while events mix on top |
| **Audio Formats** | 16-bit mono WAV only | 16-bit WAV and MP3, mono or stereo (mixed down to mono automatically) |
| **Sample Rates** | 8, 16, 32, or 44.1 kHz | 8, 11.025, 12, 16, 22.05, 24, 32, 44.1, or 48 kHz (freely mixed, resampled in real time) |
| **Seamless Looping** | BME Mode only (when all files share the same sample rate); Continuous Mode has a gap between clips | Seamless in Ambient, Continuous, and BME modes—even across mixed sample rates and WAV/MP3 files |
| **Root-Directory Audio** | Not supported (requires an `/ambient` folder) | Files placed directly in `/` automatically play in Ambient-Only Mode |
| **Advanced Config (`config.txt`)** | Not supported | Optional `config.txt` for per-folder mix volumes, random self-triggering, sensor off-delays, ambient silence pauses, and fade rates |
| **Startup Blue LED** | 4 steady blinks | 2 sets of fast double blinks (`blink-blink ... blink-blink`) |

!!! note "Compatibility with Existing microSD Cards"
    Most microSD cards set up for the original firmware—including existing
    folder layouts, `.opt` option files, and `begin.wav`/`end.wav` filenames—work
    without modification after upgrading.  The one behavioral difference to keep
    in mind is having **both** `/ambient` and `/event1`–`/event4` folders on the
    same card: the original V1 firmware ignored the event folders, whereas the
    V2 firmware runs both together in
    [Combined Ambient + Event Mode](#combined-ambient-event-mode).

---

## Specifications

**Input Power:**  5 to 24 volts DC (or 5V via USB)  
**Audio Formats:**  WAV (16-bit PCM, mono/stereo) and MP3 (MPEG Layer III, mono/stereo, CBR/VBR)  
**Sample Rates:**  8, 11.025, 12, 16, 22.05, 24, 32, 44.1, and 48 kHz  
**Sound Channels:**  Up to 5 simultaneous channels (4 events + 1 ambient)  
**Storage:**  microSD card (FAT16 / FAT32)  
**Speaker Impedance:** 4 to 8 ohms (included speaker is 8 ohms)  
**Speaker Power:** Up to 0.8W into included 8 ohm speaker, 1.3W into 4 ohm speaker  
**Size (Control Board):**  3.75"(L) x 2.25"(W) x 0.5"(H)  
**Size (Speaker):**  1.25"(L) x 1.25"(W) x 1"(H)  

---

## Open Source

Iowa Scaled Engineering is committed to creating open designs that users are
free to build, modify, adapt, improve, and share with others.

The design of the SND-PLAYER hardware is open source hardware, and is made
available under the terms of the
[Creative Commons Attribution-Share Alike v3.0 license](http://creativecommons.org/licenses/by-sa/3.0/).
Design files can be found in the
[ckt-soundplay](https://github.com/IowaScaledEngineering/ckt-soundplay) project
on GitHub.

The firmware for the SND-PLAYER is free software: you can redistribute it and/or
modify it under the terms of the GNU General Public License as published by the
Free Software Foundation, either
[version 3 of the License](http://www.gnu.org/licenses/gpl.html), or any later
version (with a GPLv3 Section 7 linking exception for the RealNetworks Helix MP3
decoder; see `THIRD_PARTY_LICENSES.md` in the repository for full third-party
attributions).  Firmware for the snd-player can be found in the
[snd-player](https://github.com/IowaScaledEngineering/snd-player) project on
GitHub.