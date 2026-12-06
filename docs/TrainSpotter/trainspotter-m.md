---
title: Motion
---
# TrainSpotter-M Motion Detector ![](img/trainspotter-m-logo.png){align=right style="height: 55px; margin-top:0px; margin-bottom: 0px"}<br>User Manual

## Overview
<figure class="inline end" style="width: 400px" markdown>
![](img/ckt-motion.jpg)
<figcaption>The TrainSpotter-M Motion Detector</figcaption>
</figure>
The Iowa Scaled Engineering [TrainSpotter-M](https://www.iascaled.com/store/CKT-MOTION)
(CKT-MOTION) is an optical motion detector that senses true motion of a train moving over the
sensor.  Unlike standard proximity or block detectors that indicate whether a train is present,
the TrainSpotter-M only activates while equipment is actively moving across it — and provides
separate outputs for each direction of travel.

!!! warning "Motion Detector — Not a Position Detector"
    This is a **motion detector**, NOT a position detector.  If you are adding detectors for
    signaling, grade crossings, or the [Motorman](../Motorman/manual.md), you do **not** want
    this sensor — use one of the standard [TrainSpotter](trainspotter.md) position sensors
    instead.  If you are adding a sensor to the [Squealer](../Squealer/manual.md), then this
    **is** the sensor you want.

### Features

* Small size (0.25" x 2.25")
* Simple, discrete under-track installation
* True optical motion detection — only triggers while equipment is moving
* Two open-collector outputs, one for each direction of travel
* Each output rated for 250mA at up to 35V DC
* 20" leads attached to sensor
* Powered from 5V to 24V DC
* Optional [mounting bracket](https://www.iascaled.com/store/ACC-IRBKT3D-3X) available

### Typical Applications

* [Flange squeal](../Squealer/manual.md) (with the ISE [Squealer](https://www.iascaled.com/store/SND-SQUEAL))
* Triggering arrival station announcements (such as with an ISE [SoundBytes Custom](https://www.iascaled.com/store/SND-PLAYER))
* Direction-sensitive triggered sound effects or animations

---

## Installation

![](img/ckt-motion-installation.png){align=right style="width: 150px; margin-left: 16px"}

The TrainSpotter-M is designed to be installed up through the benchwork in a 3/8" (10 mm) hole.
Because the sensor itself is so small, only a single hole is required and no complicated drilling
jigs are needed.

To install in existing track:

1. Drill a 1/16" pilot hole down through the benchwork between the ties.
2. From the bottom, drill a 3/8" hole up to just under the ties, using the pilot hole as a guide.
3. Align the motion sensor with the top of the ties, ensuring that the full face of the emitter
   opening and imaging array is clear of any ballast or obstruction.

The sensor can be secured in the hole using hot glue, a tapered shim or piece of paper towel
gently wedged into the hole, or an optional
[mounting bracket](https://www.iascaled.com/store/ACC-IRBKT3D).

<div style="clear: both;"></div>

!!! warning "Handling & Ballasting Precautions"
    The sensor is not water resistant, so be careful when ballasting and keep the emitter opening
    and imaging array clear of glue, ballast, or other obstructions.  Take standard electronic
    precautions — avoid static electricity, keep the board dry, and keep conductive materials away
    from the exposed electronics.

### Sensor Orientation

For proper operation, the TrainSpotter-M **must** be installed in the correct orientation relative
to the track and the motion it is trying to detect.  Train movement across the sensor must follow
the direction of the **green** arrows below; motion in the direction of the **red** arrows will
result in intermittent or no detection.

![](img/ckt-motion-direction.png){style="width: 450px"}

---

## Electrical Connections

The TrainSpotter-M needs 5V to 24V of clean direct current (DC) power to operate.  Connect the
red wire to the positive side of the power supply and the black wire to the negative
(ground) side.

!!! warning "Do not use power packs"
    Please do not use old power packs as a source of DC power.  Their DC outputs are usually unfiltered and generally have peak voltages that far exceed the nominal voltage listed, or what most meters will indicate, since they average the voltage they see.  Often these peaks are 35+ volts, and those peaks exceed the rated input for the TrainSpotter-M and will destroy them quickly.  For more details, read [Your Old Power Pack Isn't a DC Supply](../Tips%20and%20Tricks/Articles/power-pack.md).

Two directional outputs are provided on the white and blue wires — one activates for
"left" motion and the other activates for "right" motion:

| Wire Color | Function |
| ---------- | -------- |
| **Red**    | +5V to +24V DC power |
| **Black**  | Ground / negative |
| **White**  | Active (low / conducts to ground) when motion is detected in one direction ("left") |
| **Blue**   | Active (low / conducts to ground) when motion is detected in the opposite direction ("right") |

Both outputs are "open drain" (also known as "open collector") and act like a switch to the
ground/negative lead.  For more details on using open collector outputs, check out
[Let's Talk About Open Collector Outputs](../Tips%20and%20Tricks/Articles/opencollector.md).

!!! warning "Output Maximum Current/Voltage"
    Do not exceed 35V DC on either of the two output wires.  Also, do not attach loads that will
    draw more than 250mA of current or the output transistors will be damaged.

---

## Operation

When a train moves across the TrainSpotter-M along its sensing axis, the sensor detects the
direction of travel and pulls the corresponding output (white or blue) low to ground after
a brief activation debounce (0.2 seconds).  Once a direction is active, the output remains low
while motion continues and releases 0.1 seconds after motion stops.  If a train stops over the
sensor, both outputs remain inactive.

Solder jumper **JP1** on the back of the stalk selects between two motion sensitivity thresholds:

* **JP1 open (default):** Standard sensitivity for typical model railroad speeds.
* **JP1 shorted:** Higher motion threshold (lower sensitivity) if you need to reduce sensitivity
  to minor vibrations or slow movements.

---

## Frequently Asked Questions

**Q: Why doesn't the sensor trigger when a train stops over it?**  
**A:** That is normal — the TrainSpotter-M only detects **movement**, not stationary presence.
Once a train comes to a stop, both outputs turn off after 0.1 seconds.  If you need to detect a
stopped train (for signals, grade crossings, staging yards, or the Motorman), use a standard
[TrainSpotter](trainspotter.md) instead.

**Q: Why doesn't the sensor detect moving trains (or only triggers intermittently)?**  
**A:** Check these three common causes:

* **Orientation (most common cause):** The sensor must be rotated so trains travel in the direction
  of the **green** arrows in [Sensor Orientation](#sensor-orientation).  If rotated 90° (along the
  red arrows), detection will be erratic or won't work at all.
* **Contamination:** The sensor is actually a tiny infrared camera, and is very sensitive to contamination from things like skin oils or dust.  To clean the sensor, turn the power off and use a cotton swab with just a bit of 91% or higher isopropyl alchol (IPA) to carefully clean the silver lens.  Wait one hour for the sensor to thoroughly dry, as some IPA will get under the lens and takes a while to evaporate, and then try again.
* **Height and clearance:** The top of the sensor should sit flush with the top of the ties, and
  the full rectangular sensor window must be completely clear of ballast, glue, or ties.
* **Distance:** Make sure the underside of your rolling stock passes within close range of the
  sensor (high-clearance cars or recessed mounting can prevent the sensor from seeing motion).

**Q: I only see the red LED light up in one direction — is my sensor broken?**  
**A:** The onboard red indicator LED is wired only to the white wire ("left" motion)
output.  Motion in the opposite direction activates the blue wire output without lighting the
onboard red LED.  If connected to a [Squealer](../Squealer/manual.md), you can confirm both
directions using the blue detection LED on the Squealer control board.

**Q: Do I need both the white and blue wires?**  
**A:** It depends on whether you care about direction:

* **To detect motion in either direction:** You can connect the white and blue wires together so motion in *either* direction triggers the  input.
* **To detect only one direction of travel:** Connect just the wire for the direction you want (white or blue) and clip or tape off the unused wire so it cannot short against anything.

**Q: I connected an LED (or voltmeter) between white/blue and black, and nothing happens!**  
**A:** Both outputs are open-collector switches to ground — they do not supply voltage on their
own.  To drive an LED, wire the LED (with a current-limiting resistor, such as 1k ohm for 12V
power) between the **positive supply (red wire)** and the **white** or **blue** wire.  See
[Let's Talk About Open Collector Outputs](../Tips%20and%20Tricks/Articles/opencollector.md) for
details.

**Q: Can I extend the wires?**  
**A:** Yes — the 20" leads can be spliced and extended with regular hookup wire.  There is no real limit on length.

**Q: Is the white 4-pin plug a Qwiic / I2C connector?**  
**A:** No.  Although the connector physically matches a Qwiic cable (with a benign pinout to
prevent damage), the TrainSpotter-M is **not** an I2C device.

---

## Specifications

**Input Power:**  5 to 24 volts DC  
**Operating Current:**  10mA
**Outputs:**  Two directional open drain (left / right), max 35V / 250mA  
**Activation Delay:**  0.2 seconds  
**Release Delay:**  0.1 seconds  
**Wire Leads:**  20" 4-wire: red, black, white, blue
**Mounting Hole:**  3/8" (10 mm)  
**Size:**  2.25"(L) x 0.25"(W) x 0.25"(H)

---

## Open Source

Iowa Scaled Engineering is committed to creating open designs that users are free to build, modify,
adapt, improve, and share with others.

The design of the TrainSpotter-M (`CKT-MOTION`) hardware is open source hardware, and is made
available under the terms of the
[Creative Commons Attribution-Share Alike v3.0 license](http://creativecommons.org/licenses/by-sa/3.0/).
Complete design files can be found on GitHub:

* Sensor Head & Source Code: [ckt-motion](https://github.com/IowaScaledEngineering/ckt-motion)
* Stalk: [ckt-irsense](https://github.com/IowaScaledEngineering/ckt-irsense)

The firmware for the TrainSpotter-M is open source software: you can redistribute it and/or modify it
under the terms of the GNU General Public License as published by the Free Software Foundation,
either [version 3 of the License](https://www.gnu.org/licenses/gpl.html), or any later version.
Firmware source code can be found in the
[ckt-motion](https://github.com/IowaScaledEngineering/ckt-motion) project on GitHub.

New firmware can be flashed through the six land pads on the back of the stalk, which implement
the standard AVR 6-pin ISP header on a footprint compatible with the Tag-Connect TC2030 cable.