---
title: User Manual
---
# RoadReady Crossing Gate Actuator Kit ![](img/roadready-logo.png){align=right style="height: 75px; margin-top:0px; margin-bottom: 0px"}<br>User Manual

## Overview

The Servo Rack & Pinion Mount Kit provides a simple way to mount common RC hobby "9g" metal gear servo motors and convert their output to true linear motion.  While it was intended for use with the [RoadReady Pro](../Pro%20Crossing/manual.md) grade crossing controller for moving model railroad crossing gates, it potentially has many more applications providing motion for scale models, such as driving semaphore signals.

The kit includes two servos, two brackets, two of each size pinion gear, and associated hardware.

![](img/servo-kit-parts.jpg)

### Features

* Quiet and powerful MG90S 9g-style hobby servos
* True linear motion output from rack-and-pinion drive
* Solid under-layout mounting - no fiddly mechanisms!
* Two pinion gear sizes to optimize for maximum travel or maximum resolution
* Reliable - tested to over 100,000 operations
* Optional adjustable bottom safety stop

---

## Assembly Guide

### Tools You'll Need

* Small Philips-head screwdriver
* 1.5mm hex screwdriver (recommended) or Allen wrench

---

### Video Guide

If you'd rather just watch a video walking you through the whole process, the initial one I made is available on our Youtube channel, or linked below.

![type:video](https://www.youtube.com/embed/9aKBBoTR230?si=jz1_2ruaGGgSDN6c)

### Step 1 - Select Pinion Gear

The first decision you need to make is which pinion gear you want to use.  It's a trade-off between total travel distance and how smoothly it moves over that distance.

**Short version:**  Choose the small pinion unless you need more than 3/8" of travel on the output.

**Long version:**  Common 9g-style servo motors are specified to travel 180 degrees.  That limits your overall travel to half the diameter of the pinion gear.  For the small gear, that's a maximum of about 3/8".  For the large gear, that's about 3/4".  Most drivers have a minimum step size, because they're inherently digital devices.  The RoadReady Pro, that works out to about 1 degrees per step. In order to make the output as smooth as possible, you want to make that step turn into as little linear motion as possible.  Otherwise it can look a bit jerky if that translates to large movements at the model.  

---

### Step 2 - Set Servo

The goal here is to set the upper travel limit of the servo to correspond with the top position of the rack.

With the servo unplugged, take one of the plastic servo horns that comes with it and carefully rotate it all the way counter-clockwise when looking at top of the servo (the end with the shaft).

On many MG90S-style servos, it will eventually reach a mechanical stop.  If yours does, great, you're ready to go on to step 4.

However, some may not.  These enforce their limits only electrically.  For these, you'll need to plug them into your control board (such as the RoadReady Pro) and set them all the way clockwise electrically.  For more details, see the [Servo Up & Down Position](../Pro%20Crossing/manual.md#servo-up-down-position) section of the RoadReady Pro configuration.  Just use the "UP" setting to keep moving the servo until it stops rotating in a clockwise direction.

---

### Step 3 - Install Servo

Using two of the 3/8" pan-head screws from the servo hardware package, mount the servo to the main bracket.  

If you plan to use the larger pinion gear, use the holes in the center of the servo opening as shown by the red arrow on the rendering below.  If you plan to use the smaller pinion gear, use the lower set of holes marked with the blue arrow.

![](img/servo-bracket-holes.jpg)

---

### Step 4 - Install Rack and Pinion

The rack is placed down through the square channel in the bracket with the teeth facing up towards where the servo shaft is mounted.

![](img/servo-install-rack.jpg)

Since your servo is at the counter-clockwise limit of travel from Step 1 (right?), now just set the rack to the top of travel and install the pinion gear.  The pinion gear has a tight friction fit on the shaft and is secured with the M2.5-8mm machine screw.  I would suggest getting the pinion started on the shaft and then use the screw to pull it on.  That will help it pull in evenly.  The outer edge of the pinion gear should be even with the edge of the track when you're done.  (For the small pinion, you may have to remove one of the servo screws and tilt it up a bit to get it installed.)

For the large pinion, you will want the top of the rack even with the top of the bracket to get maximum travel.  With the small pinion, it can be somewhat down from the top if you like.

---

### Step 5 - Safety Stop (Optional)

If you want to a mechanical lower stop, the included M3-35mm screw can be threaded in to provide a mechanical lower stop.  This can be useful in preventing damage to delicate signal models in the case the electronics go haywire.

![](img/servo-safety-screw.jpg)

---

### Step 6 - Installation

Congratulations!  Now you should have an assembled servo actuator.

Mount the bracket under your layout, with the rack directly below the signal you want to activate.  The bracket mounting holes are sized for truss-head #2 screws.  1/2" or 5/8" versions are recommended.  High strength double-sided tape can be used as well.

Once the bracket is secured, use the final small sharp-pointed screw from the servo hardware kit to secure the throw wire from the signal to the rack.  Do this step cautiously, as the servo drive has far more than enough power to destroy delicate signal models.  It's best to do several test runs testing the amount of travel before solidly securing the wire to the servo rack screw.

---


## Open Source 

Iowa Scaled Engineering is committed to creating open designs that users are free to build, modify,
adapt, improve, and share with others.  

The design of the servo bracket is open source hardware, and is made available under the
terms of the [Creative Commons Attribution-Share Alike v3.0 license](http://creativecommons.org/licenses/by-sa/3.0/).

Design files can be found in the [Model Railroad Signal Servo Rack/Pinion Drive](https://www.thingiverse.com/thing:7340212) project on Thingiverse.
