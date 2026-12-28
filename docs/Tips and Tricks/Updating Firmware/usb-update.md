---
title: USB Update
---
# USB Update Method (for ESP32-S2)

Iowa Scaled Engineering products based on the ESP32-S2 - such as the
[SoundBytes Custom](../../SoundBytes%20Custom/manual.md) and
[Squealer](../../Squealer/manual.md) - can be updated right from your web browser
using a USB cable.  No software installation or special programmer is required.

If anything goes wrong during an update, you cannot permanently damage the
board.  The bootloader is in ROM on the processor.  Just unplug it and repeat the steps below.

---

## Before You Start

* Use a desktop or laptop computer running Google Chrome, Microsoft Edge, or Firefox (version 151 or later).  Other browsers that support the WebSerial standard may work, whereas Safari (which does not support WebSerial) definitely does not work.
* Disconnect external layout power from the board before plugging it into your computer so it is powered only through USB during the update.

---

## Step 1: Download the Firmware File

Download the `.bin` firmware file from your product's documentation or product page
and save it somewhere easy to find on your computer, such as your *Downloads*
folder or desktop.

---

## Step 2: Open the Web Tool and Enter Bootloader Mode

Open the ISE ESP Web Tool in Chrome or Firefox:

**[https://esptool.iascaled.com/](https://esptool.iascaled.com/)**

![ISE ESP Web Tool start screen](img/esptool-start.svg)

Before you can upload new firmware, your board must be in *bootloader mode*.
Follow option A or option B depending on your product.

### Option A: Boards Without a Boot Button (Squealer, SoundBytes Custom)

1. Plug the board into your computer using a USB data cable.
2. Click the **Enter Bootloader** button on the webpage.
3. When your browser pops up a serial port list, select your board's port.  It's likely to be called "TinyUSB CDC" or something related to the product name.
4. Wait 2–3 seconds while the board restarts into bootloader mode.  You probably will get an error about port not connecting or some such.  That's okay!

### Option B: Boards With a Boot Button or Switch

1. Put the board into bootloader mode using its hardware button or switch as
   described in your product's manual (for example, holding the `BOOT` button
   or setting the bootloader switch while plugging in USB or pressing Reset).
2. Go straight to step 3.

---

## Step 3: Connect and Verify in the Output Window

1. Click the red **Connect** button on the webpage.
2. A browser popup will ask you to choose a serial port.  Select the
   bootloader port.  It will usually labeled **ESP32-S2** (such as `ESP32-S2 (COM5)` on
   Windows, `cu.usbmodem...` on macOS, or `ttyACM0` on Linux).  Click **Connect**.

![Selecting the serial port in Web Serial](img/esptool-port-select.svg)

!!! note "Expect a Different Port After Clicking Enter Bootloader"
    When a board restarts into bootloader mode from **Option A**, your computer
    sees it as a new USB device—often with a **different COM port number** or
    name than the one you selected in Step 2.  Wait 2–3 seconds after Step 2 so
    the new **ESP32-S2** port has time to appear, then select it here.

3. Check the **Output** window at the bottom of the page.  If it's not open, click the little arrow or check box next to the word **Output** to expand it. Verify that it shows
   `Connected to ESP32-S2` before continuing.

![Output terminal confirming Connected to ESP32-S2](img/esptool-connected-output.svg)

---

## Step 4: Select the Firmware File and Program

1. Verify that the **`0x`** address box is set to **`0`** and that the
   **Multiple files** toggle is off.  *(All ISE firmware updates are
   combined `.bin` files flashed at address `0`.)*
2. Click **Select** and choose the `.bin` firmware file you saved in Step 1.
3. Click the green **Program** button.

![Selecting the firmware file and programming the board](img/esptool-program.svg)

4. Watch the **Output** window at the bottom as the firmware uploads (this
   usually takes under a minute).  **Do not unplug the USB cable or close the
   browser tab** while programming is in progress.
5. Wait until the **Output** window prints `Done!` and `To run the new firmware please reset your device.`

---

## Step 5: Restart Your Device

1. Click **Disconnect** (or close the browser tab).
2. If your product uses a hardware bootloader switch, return the switch to its
   normal operating position.
3. Unplug the USB cable and, upon the next power-up, your device will run the updated firmware!

---

## Troubleshooting

* **No serial port appears in the popup:** Try a different USB cable (many
  cables are charge-only and lack data wires), verify external layout power is
  disconnected, and repeat Step 2.
* **The browser says Web Serial is not supported:** Switch to Google
  Chrome, Microsoft Edge, or Firefox (version 151 or greater) on a desktop or laptop computer.
* **Cannot connect after clicking Enter Bootloader:** Wait a few seconds for
  your computer to recognize the restarted bootloader port, click **Connect**
  again, and select the new **ESP32-S2** port.
* **Still need help?** Contact us at
  [support@iascaled.com](mailto:support@iascaled.com) with details of what's going on and we may be able to help.  Alternately, find us at a show and we'd be happy to update anything for you.