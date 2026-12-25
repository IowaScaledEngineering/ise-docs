---
title: User Manual
---
# Talking Defect Detector User Manual

!!! warning "Please Note!"
    The Talking Defect Detector is a future product.  We are aiming for an
    initial release at the end of January 2027.  Updates and availability
    will be announced here and in our newsletter.

## Overview
<figure class="inline end" style="width: 400px" markdown>
![](img/title.jpg)
</figure>
The Iowa Scaled Engineering [Talking Defect Detector](https://www.iascaled.com/store/CKT-DEFECT)
makes it easy to add an extra layer of realism and immersion to your model
railroad by mimicking prototype defect detectors in model form. 
Out-of-the-box, it delivers a believable trackside experience, yet also
supports full customization for hyper-specific prototype applications.  True
axle-counting, with speed and direction, combine with a randomization
algorithm to flag simulated defects at a rate you choose to suit your
operations.  Comes complete with control board, axle counters, Scale Sound Systems speaker,
and a fascia display that acts as a visual repeater and an intuitive configuration
interface.  Full customtization of messages and voices can be accomplished
with the addition of a microSD card.

### Typical Uses

* Model railroads with mainline running
* Layouts set in the 1980s to modern day
* Club layouts
* Modular layouts

### Key Features

* Quick and easy out-of-the-box experience: Simple installation with easy-to-use interface for basic customization
* Pre-programmed with realistic built-in messages
* Fully customizable: all messages can be tailored to match a specific prototype or freelance style
* Custom and expandable word vocabulary from our ever expanding library or your own recordings
* Adjustable defect randomization
* Configured using the included screen and an (optional) external SD card
* Support for up to two tracks (double track)
* Reports actual axle count, scale speed, and direction
* Includes a high-performance Scale Sound Systems speaker
* Powered from 6V to 24V DC power, DCC, or Micro USB

***Note: does not detect actual problems with the model!***

---

## History

If you've been trackside with a scanner from the 1980s onward, you probably
know that characteristic sound "Defect Detector, Milepost 123.4, No Defects,
Repeat, No Defects.  Detector Out!".  Used by railfans to keep track of
approaching trains, the real purpose for the railroads is to spot problems
before they become major incidents.  Anything from hot journals, to high
impact wheels, to dragging equipment or oversized loads can be detected and
reported to the train crews and dispatcher.  A reported defect requires
train crews to stop their train and visually inspect it, possibly setting
out any cars that have problems, or proceeding at restricted speed to the
next siding or station where the problem can be dealt with or fixed.  Defect
detectors can also detect problems in the track infrastructure, reporting
rock slides or high water, for example.

Originally, detecting problems in a train relied on manual inspection by
train crews or other railroad employees or the rear-end crews seeing and
smelling the distinctive smoke and smell of a hot (and burning) bearing.  In
the mid-20th century, railroads starting experimenting with mechanical
equipment to detect problems.  Brittle bar or flap-type detectors could be
used to detect dragging equipment, and some early primitive thermal
detectors were deployed to detect hot bearings.  These often reported the
results using lights beside the track that the crew in the caboose would
monitor and report to the engineer.

In the 1960s, Searboard Air Line started testing some "talking" defect
detectors that would report problems over the radio.  Originally, these were
just pre-recorded messages, but over time have improved to report live data
about the train and the environment.  The detection technology has also
improved considerably and can distinguish between hot bearings (bad bearing)
and hot wheels (stuck brakes) along with many other advanced inspection
techniques.  The latest defect detectors employ advanced computer processing
and non-destructive evaluation techniques to find issues before they become
even bigger problems.

The Iowa Scaled Engineering Talking Defect Detector aims to bring this
trackside experince to your model railroad.  Anything from simple randomized
defects to hyper-specific, prototype detector messages are possible.

---

## Quick Start Guide

!!! warning "Please Note"
    All wiring and setup of the board should be done with the power off.  This significantly reduces the chances of accidentally slipping and causing a short circuit that damages the board, the block detectors, or the signals.

### Step 1 - xxxxx

---

## Specifications

**Input Power:**  6 to 24 volts DC or DCC, or Micro USB  
**Input Supply Current:**  TBD milliamps @ 12V (typical)  
**Size:**  3.75"(L) x 2.25"(W) x 0.5"(H) (main board); 3.75"(L) x 2.25"(W) x 0.5"(H) (display)

---

## Open Source 

Iowa Scaled Engineering is committed to creating open designs that users are free to build, modify,
adapt, improve, and share with others.

The design of the CKT-DEFECT, CKT-AXLE, and I2C-HEADUNIT hardware is open source hardware, and is made available under the
terms of the [Creative Commons Attribution-Share Alike v3.0 license](http://creativecommons.org/licenses/by-sa/3.0/). 
Design files can be found in the
[ckt-defect](https://github.com/IowaScaledEngineering/ckt-defect),
[ckt-axle](https://github.com/IowaScaledEngineering/ckt-axle), and
[i2c-headunit](https://github.com/IowaScaledEngineering/i2c-headunit)
projects on GitHub.

The firmware for the CKT-DEFECT and I2C-HEADUNIT is free software: you can redistribute it and/or modify it under the 
terms of the GNU General Public License as published by the Free Software Foundation, either [version 3 of the 
License](https://www.gnu.org/licenses/gpl.html), or any later version.  Firmware for the ckt-defect can be 
found in the [ckt-defect](https://github.com/IowaScaledEngineering/ckt-defect) project on GitHub. Firmware for the
i2c-headunit can be found in the [i2c-headunit](https://github.com/IowaScaledEngineering/i2c-headunit) project on GitHub.

Portions of the voice library used by the Talking Defect Detector are derived from the
[LibriTTS-R](https://www.openslr.org/141/) speech corpus (*LibriTTS-R: A Restored
Multi-Speaker Text-to-Speech Corpus*, Yuma Koizumi, Heiga Zen, Shigeki Karita, Yifan Ding,
Kohei Yatabe, Nobuyuki Morioka, Michiel Bacchiani, Yu Zhang, Wei Han, and Ankur Bapna),
licensed under the [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)
license. Source audio was processed and adapted for use in this product; no endorsement by
the original authors is implied.

The pneumatic horn sound effect is based on "[Pneumatic Horn, Double #3](https://bigsoundbank.com/sound-1832-pneumatic-horn-double-3.html)"
(Sound #1,832) by Joseph Sardin on [BigSoundBank](https://bigsoundbank.com/), released into the
public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) and resampled for
use in the Talking Defect Detector.
