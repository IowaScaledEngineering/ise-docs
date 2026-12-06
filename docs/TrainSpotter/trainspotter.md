---
title: Standard & Right-Angle
---
# TrainSpotter & Right-Angle ![](img/trainspotter-logo.png){align=right style="height: 55px; margin-top:0px; margin-bottom: 0px"}<br>User Manual

## Overview

The Iowa Scaled Engineering [TrainSpotter](https://www.iascaled.com/store/CKT-IRSENSE) line of sensors make optical detection of model trains simple and reliable.  No time-consuming or frustrating adjustments!  The sensors work under any room lighting conditions, or even in the dark, and provide open-collector outputs that are compatible with many other model railroad signal products.  

The basic sensors come in two forms - the [standard under-track version](https://www.iascaled.com/store/CKT-IRSENSE), and a [right angle version](https://www.iascaled.com/store/CKT-IRSENSE-RA).  The standard version is meant to be discretely installed in the track facing up, and with the sensor on the end of the stalk, detects equipment passing over it.  The right angle version moves the sensor to look out the side of the board, and is meant to be mounted beside the track.

<div style="display: flex; flex-wrap: wrap; gap: 16px;" markdown>
<figure style="width: 300px; margin: 0;" markdown>
![](img/ckt-irsense.png)
<figcaption>Standard TrainSpotter<br/>(CKT-IRSENSE)</figcaption>
</figure>
<figure style="width: 300px; margin: 0;" markdown>
![](img/ckt-irsense-ra.png)
<figcaption>Right-Angle TrainSpotter<br/>(CKT-IRSENSE-RA)</figcaption>
</figure>
</div>

### Features

* Small size (0.25" x 2.25")
* No adjustment needed!
* Simple, discrete under-track installation (CKT-IRSENSE) or beside-track installation (CKT-IRSENSE-RA)
* Selectable release time of 0.1s (default) or 5 seconds via solder jumper (custom times available)
* Two opposite polarity, open-collector outputs (35V / 250mA capable)
* Works in all lighting conditions, including in the dark
* 20" leads attached to the sensor with a connector
* Powered from 5V to 24V DC
* Optional [mounting brackets](https://www.iascaled.com/store/ACC-IRBKT3D-3X) available

### Typical Applications

* Activate grade crossing signals
* Detect trains for signal systems
* Indicate end-of-track in hidden staging yards
* Trigger sounds
* Build an [automatic interchange](https://www.iascaled.com/blog/automatic-interchange-mrvp/)

### Overview Video

![type:video](https://www.youtube.com/embed/QwFA5wocBYw)

---

## Installation

![](img/ckt-irsense-installation.png){align=right style="width: 150px; margin-left: 16px"}

The standard TrainSpotter (`CKT-IRSENSE`) is designed to be installed up through the benchwork in
a 3/8" (10 mm) hole.  Because the sensor itself is so small, only a single hole is required and no
complicated drilling jigs are needed.

To install in existing track:

1. Drill a 1/16" pilot hole down between the ties.
2. From the bottom, drill a 3/8" hole up toward the track, using the pilot hole as a guide.  Work
   slowly and be very careful not to damage the ties (you may want to remove a couple of ties
   first and reinsert them after drilling the hole).
3. Insert the TrainSpotter up through the hole so that both lenses are clear to shine up between
   the ties and ballast.

The TrainSpotter with Right-Angle Sensor (`CKT-IRSENSE-RA`) can be installed in a similar manner
beside the track.  Make sure the sensor points toward the track, is not obstructed, and will not
reflect off any other stationary objects nearby.

The TrainSpotter can be secured in the hole using a variety of methods such as hot glue or an
optional [mounting bracket](https://www.iascaled.com/store/ACC-IRBKT3D) (also available in a
[3-pack](https://www.iascaled.com/store/ACC-IRBKT3D-3X)).

<div style="clear: both;"></div>

!!! warning "Ballasting & Moisture"
    The module is not water resistant, so be careful when ballasting.  Some amount of
    water resistance can be added by coating everything *other than the lenses* with liquid
    electrical tape or a similar sealant.  Be very careful not to cloud or cover the sensor
    lenses.

---

## Electrical Connections

Input power needs to be 5V to 24V of clean direct current (DC) for proper operation.  Noisy power
supplies may cause issues with detection, and supply voltages exceeding 24V DC may damage the
device.  Connect the red wire to the positive side of the power supply and the black wire
to the negative (ground) side.

!!! warning "Do not use power packs"
    Please do not use old power packs as a source of DC power.  Their DC outputs are usually unfiltered and generally have peak voltages that far exceed the nominal voltage listed, or what most meters will indicate, since they average the voltage they see.  Often these peaks are 35+ volts, and those peaks exceed the rated input for the TrainSpotter and will destroy them quickly.  For more details, read [Your Old Power Pack Isn't a DC Supply](../Tips%20and%20Tricks/Articles/power-pack.md).

![](img/ckt-irsense-connections.png)

| Wire Color | Function |
| ---------- | -------- |
| **Red**    | +5V to +24V DC power |
| **Black**  | Ground / negative |
| **White**  | Active (low / conducts to ground) when an object **is** detected |
| **Blue**   | Active (low / conducts to ground) when an object **is NOT** detected |

Two opposite-polarity outputs are provided on the white and blue wires.

Both outputs are "open drain" (also known as "open collector").  This means they act like a switch
to the ground/negative lead — when an output is active, it conducts current to ground; when
inactive, it acts like an open circuit and does not pass any current.  For a thorough explanation
of how open collector outputs work and how to use them, check out
**[Let's Talk About Open Collector Outputs](../Tips%20and%20Tricks/Articles/opencollector.md)**.

!!! warning "Output Maximum Current/Voltage"
    Do not exceed 40V DC on either of the two output wires.  Also, do not attach loads that will
    draw more than 250mA of current or the output transistors will be damaged.

---

## Operation & Timing

### Sensing Distance

Detection distance will vary based on the reflectivity of the object being sensed. The sensor is pre-calibrated to an average detection range of ~1.5", but that will vary from 1" on a round, matte black surface to 3+" on a shiny white surface.  

The range is not user-adjustable, but can be changed with custom programming.  Contact us at [support@iascaled.com](mailto:support@iascaled.com) for custom programmed devices — the detection range can be adjusted from approximately 0.5" to 3".

### Activation Time

The activation time is the delay between when the sensor first sees an object and when the output changes to indicate that, if the object is still there.  This helps eliminate false triggers caused by dust or other transient reflections.

The activation time is preset to 0.1 seconds. If longer or shorter activation times are required, custom programmed devices are available upon request.

### Release Time

The release time is the time from when the sensor no longer saw something to when the output changes.  By default, the release time is preset to 0.1 seconds.

The release came can be increased to 5 seconds by shorting solder jumper JP1 on the back side of the board with a blob of solder.

Custom release times up to 23 minutes are available upon request — contact [support@iascaled.com](mailto:support@iascaled.com) for details.

---

## Frequently Asked Questions

**Q: Can the TrainSpotter be used with other vendors' crossings?**  
**A:** Yes — TrainSpotters can be wired to several popular third-party grade crossing controllers
(including Logic Rail's Grade Crossing Pro/2 and WeHonest master boards).  See
**[Using TrainSpotters and SoundBytes With Other Crossing Modules](../Tips%20and%20Tricks/Articles/other-crossings.md)**
for wiring details and compatibility notes.

**Q: Does it work with my scale?**  
**A:** S, HO, N, and Z scale should work without issue.  O scale is right on the edge.  The sensing distance to a matte black, high bottom car like a tank car in O scale gets to be questionable.  Some people find it works acceptably well, some find it loses detection.  A lot depends upon mounting location and the coloration / weathering of the cars.

**Q: What do I do with the blue wire if I'm not using it?**  
**A:** For most applications (grade crossing controllers, sound modules, indicator LEDs, Motorman,
etc.), you only need the red, black, and white wires.  Simply clip or tape off the end
of the unused blue wire so it cannot accidentally short against something.

**Q: I connected an LED (or voltmeter) to the white wire and black wire, and nothing happens!**  
**A:** The white and blue outputs do **not** put out voltage on their own — they act like a switch
to ground (negative).  To light an LED, connect it (in series with a current-limiting resistor,
such as 1k ohm for 12V power) between the positive supply (red wire) and the white (or
blue) wire, with the negative (short) leg of the LED toward the white wire.  See
[Let's Talk About Open Collector Outputs](../Tips%20and%20Tricks/Articles/opencollector.md) for a
visual walkthrough.

**Q: Why does the output flicker on and off in the gaps between freight cars?**  
**A:** By default, the TrainSpotter releases almost immediately (0.1 seconds) after the sensor
clears, so it can briefly turn off between cars.  (Often it's fine, and will sense the coupler between cars.)  Bridge solder jumper **JP1** on the back of the board with a small blob of solder to add a 5-second hold delay after the sensor clears.

**Q: It doesn't work! How do I figure out what's wrong?**  
**A:** Work through these three steps in order to narrow down where the problem is:

1. **Verify power is connected** Make sure the red wire is connected to positive (+5V to +24V
   DC) and the **black** wire is connected to negative/ground, and that the small white 4-pin plug
   is firmly seated on the board.  If you have a multimeter, measure DC voltage across the red and
   black wires to confirm you are getting between 5V and 24V DC (not AC, and not reversed).
2. **Watch the red indicator LED** Hold or wave your hand about 1" in front of the sensor lenses
   and watch the small red LED on the TrainSpotter circuit board.  It should turn on when
   your hand is in front of the sensor and turn off when you pull your hand away.  If the red light goes on and off with your hand, the board is getting power and the sensor is working.  The problem is between the sensor and the circuit you're driving.
3. **Check the connector** Sometimes if the connector is not inserted straight in, a pin can get bent inside the connector.  This often results in all sorts of strange behaviour, since effectively it looks like a wire isn't connected.  Check inside the connector for a pin bent over as is shown in the picture below, and if you find one, gently straighten it with tweezers.  Always be sure to insert the connector straight into the socket, and not at an angle.
   ![](img/jst-bent-pin.jpg)
4. **Check the output wires** If the red LED turns on and off properly when you wave your hand, the sensor itself is working.  Measure the two output wires (white and blue) relative to ground (black) with your external circuit hooked up.  The voltage should change when the sensor activates.  White should go low (near 0V) when something is detected, and blue should go low when nothing is detected.  If the voltage never changes, it's possible that the output transistor is blown from excessive current/voltage, or the rest of the circuit isn't hooked up properly.

**Q: Why isn't the sensor detecting a dark or high-clearance car?**  
**A:** Detection range varies slightly depending on the color and reflectivity of the underside or
side of the car (matte black surfaces reflect less infrared light than lighter colors).  Make sure
the sensor lenses sit flush with the top of the ties (not recessed deep down in the hole) and are
completely clear of ballast.  On a `CKT-IRSENSE-RA`, move the sensor slightly closer to the track.

**Q: Can I extend the wires?**  
**A:** Yes — the 24" leads can be spliced and extended with ordinary hookup wire (such as 22–26
AWG) with no practical length limit for typical layouts.  If you only need red, black, and white
wires, we also offer an optional 8-foot replacement cable
([ACC-SNS3WIRE-245](https://www.iascaled.com/store/ACC-SNS3WIRE-245)) that plugs directly into the
board.

**Q: Is the white 4-pin plug a Qwiic / I2C connector?**  
**A:** No.  Although the connector physically resembles a SparkFun Qwiic cable (and uses a benign
pinout so plugging one in won't cause damage), the `CKT-IRSENSE` and `CKT-IRSENSE-RA` are **not**
I2C devices.  If you need an I2C version, see the
[I2C-IRSENSE](https://www.iascaled.com/store/I2C-IRSENSE).

**Q: Is there a longer wire available?**  
**A:** Two optional longer cables are available.  Both are only three wires - black, red, and white - and omit the blue connection.  One version - the [ACC-SNS3WIRE-245](https://www.iascaled.com/store/ACC-SNS3WIRE-245) - has the JST connector on only one end.  This is great if you need to connect in to a terminal block or solder the wires into another board.  It's what's included with the sensors in our [Motorman](../Motorman/manual.md).  The other version - the [ACC-SNS3PLUG-245](https://www.iascaled.com/store/ACC-SNS3PLUG-245) - has JST plugs on both ends.  This is the version included with our [RoadReady Grade Crossing System](../RoadReady%20Grade%20Crossing%20System/introduction.md) and (SimpleSig Modular Signal System)[../SimpleSig/introduction.md] products.

**Q: Can I use this with an Arduino?**  
**A:** Yes!  Just connect the white or blue wire into your microcontroller input pin.  You will need a pull-up resistor to your logic voltage - usually 3.3V or 5V - to the wire as well, or use the internal pull-up in the microcontroller via pinMode(INPUT_PULLUP).  Note: The TrainSpotter must share the same ground connection (black wire) with the Arduino.

**Q: Can I turn on an LED when the sensor triggers?**  
**A:** Yes!  Connect a resistor from the red wire (positive power supply) to the positive side of your LED.  Connect the negative side of the LED to either the white wire if you want it to light when something is detected, or the blue wire if you want it to light when nothing is detected.  The resistor should be sized for the power supply voltage, but a 1k would usually be safe for anything up to 12-15V.

To make it even easier, we offer packs of pre-wired 12V LEDs that include the resistor in the [Model Railroad Accessories](https://www.iascaled.com/store/ModelRailroad/Accessories) section of our store.

**Q: Can I use multiple sensors together?**  
**A:**  If you want the white output line to be active whenever any of the sensors are triggered, then yes.  This is great for covering larger sections of track and not just detecting a car at one point.  Just connect all the wires of the same color together (red to red, black to black, white to white), and the white line will be active (low) whenever any sensor in the group is triggered.

---

## Specifications

**Input Power:**  5 to 24 volts DC  
**Operating Current:**  10mA  
**Outputs:**  Two opposite-polarity open drain, max 35V / 250mA  
**Sensing Distance:**  ~1.5" typical (varies with reflectivity)  
**Activation Time:**  0.1 seconds
**Release Time:**  0.1 seconds (default) or 5 seconds (JP1 shorted)
**Wire Leads:**  20" 4-wire: red, black, white, blue 
**Mounting Hole:**  3/8" (10 mm)  
**Size:**  2.25"(L) x 0.25"(W) x 0.25"(H)

---

## Open Source

Iowa Scaled Engineering is committed to creating open designs that users are free to build, modify,
adapt, improve, and share with others.

The design of the TrainSpotter (`CKT-IRSENSE` and `CKT-IRSENSE-RA`) hardware is open source hardware, and is made available under the terms of the [Creative Commons Attribution-Share Alike v3.0 license](http://creativecommons.org/licenses/by-sa/3.0/).  Complete gEDA design files can be found in the [ckt-irsense](https://github.com/IowaScaledEngineering/ckt-irsense) project on GitHub, along with PDF schematics for the [CKT-IRSENSE](https://github.com/IowaScaledEngineering/ckt-irsense/raw/master/pg/ckt-irsense-panel-v4.1-fd210cc/ckt-irsense.pdf)
and [CKT-IRSENSE-RA](https://github.com/IowaScaledEngineering/ckt-irsense/raw/master/pg/ckt-irsense-ra-panel-v4.1-9db1f3e/ckt-irsense.pdf).

The firmware for the TrainSpotter is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either [version 3 of the License](https://www.gnu.org/licenses/gpl.html), or any later version.  Firmware source code can be found in the [ckt-irsense](https://github.com/IowaScaledEngineering/ckt-irsense) project on GitHub.

New firmware can be flashed into the `CKT-IRSENSE` and `CKT-IRSENSE-RA` through the six land pads at J1 on the back of the board, which implement the standard AVR 6-pin ISP header on a footprint compatible with the Tag-Connect TC2030 cable. 