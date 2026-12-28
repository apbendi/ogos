<div align="center">

<img src="brand/examples/readme-banner.png" width="816" alt="OgOs: The OG Operating System">

**A 32-bit OS for real and virtual PCs.**

[What it can do](#what-it-can-do) · [Screenshots](#screenshots) · [Run it](#run-it) · [How it works](#how-it-works) · [Develop](#develop)

<img src=".github/images/desktop.png" width="800" alt="The OgOs desktop: the Start menu open, a C program in the Editor, and the program compiled and run in a Terminal, where it prints a rising sun">

</div>

## What is OgOs?

OgOs is an operating system for x86 PCs: an old one brought back to life, or a virtual one on the computer you have now. It has its own bootloader, kernel, window system, desktop and apps, and it can compile C programs without leaving the desktop.

It's also small enough to get to know. The kernel, drivers, window system and libraries are about 38,000 lines of C and assembly.

OgOs is in alpha, at version 0.0.5.

### Why it exists

> **TODO:** Ben to write.

### Where it came from

OgOs is a fork of [RetrOS-32](https://github.com/joexbayer/RetrOS-32) by [Joe Bayer](https://github.com/joexbayer), who started it in 2022 and wrote most of the system it's built on.

## What it can do

- **A full desktop:** windows you can move, resize, minimize and maximize, four workspaces, a Start menu, and copy and paste between apps.
- **Write C on it, and run it there:** an editor with syntax coloring, find and undo; [TinyCC](https://bellard.org/tcc/), a C compiler; and a standard C library.
- **A real shell:** command history, Tab completion, scrollback and scripts.
- **Files other computers can read:** FAT12, FAT16 and FAT32 disks, with long file names.
- **Many programs at once:** preemptive multitasking, with each program in its own protected memory.
- **Networking:** TCP, UDP, DNS and DHCP, a socket API, and a small web server.
- **Apps and games:** Finder, Calc, a system monitor, Breakout, a 3D maze, and Snake in text mode.
- **A text mode,** for when you don't want a desktop at all.

## Screenshots

<table>
  <tr>
    <td align="center"><img src=".github/images/apps.png" width="400" alt="Finder, System Information, About, Calc and the Clock"><br>Finder, SysInfo, About, Calc and the Clock</td>
    <td align="center"><img src=".github/images/games.png" width="400" alt="Wolfstein, a 3D maze, with Breakout and a spinning cube"><br>Wolfstein, Breakout and Cube</td>
  </tr>
  <tr>
    <td align="center"><img src=".github/images/boot-menu.png" width="400" alt="The boot menu, listing screen resolutions"><br>The boot menu</td>
    <td align="center"><img src=".github/images/text-mode.png" width="400" alt="The shell in text mode, after the about and ls commands"><br>Text mode</td>
  </tr>
</table>

> **TODO:** a photo of OgOs running on the Dell Inspiron 11.

## Run it

There's no download yet, so you build OgOs first. Then pick where to run it:

| | Good for | You need | Network |
|---|---|---|---|
| [**QEMU**](#in-qemu) | Trying OgOs, and working on it | QEMU | Yes |
| [**86Box**](#in-86box) | Seeing it on an emulated 1997 PC, with that PC's own BIOS | 86Box and its ROMs | No |
| [**A real PC**](#on-a-real-pc) | The real thing | A PC that fits, and a USB drive | With a supported Intel card |

### Build the disk image

The build runs in a container, so all you need is Git and [Docker](https://docs.docker.com/get-docker/).

```sh
git clone https://github.com/apbendi/ogos.git
cd ogos
docker compose up
```

It ends with `Finished creating the image.`, and the result is `ogos-debug.img`, a 32 MB disk with OgOs and its apps on it. The first build takes several minutes. Later ones rebuild only what changed.

### In QEMU

1. Install [QEMU](https://www.qemu.org/download/). On a Mac, that's `brew install qemu`.
2. Start OgOs:
   ```sh
   make qemu
   ```
3. At the boot menu, press a number to pick a resolution. **3**, 1024×768, is a good one.

- **The mouse:** if QEMU captures it, Ctrl+Alt+G lets it go. On a Mac, that's Control+Option+G.
- **A small window on a Retina Mac:** `brew install apbendi/tap/qemu-hidpi` installs a build of QEMU that fixes it, and `make qemu` uses it from then on.
- **Port 8080 is taken:** `HOSTFWD_PORT=8081 make qemu` uses another. It's the port that reaches OgOs's web server.
- **Your files:** QEMU runs `ogos-debug.img` itself, so what you save in OgOs is still there next time. The next build replaces it with a fresh one.

### In 86Box

[86Box](https://86box.net/) emulates real PC hardware with its original BIOSes. OgOs runs on its ASUS KN97, a Pentium II board from 1997.

1. **Install 86Box and the ROM set for its version.** On a Mac:
   ```sh
   brew install --cask 86box
   curl -L -o /tmp/86box-roms.zip https://github.com/86Box/roms/archive/refs/tags/v6.0.zip
   unzip -q /tmp/86box-roms.zip -d /tmp
   mv /tmp/roms-6.0 ~/Library/Application\ Support/net.86box.86Box/roms
   ```
   Elsewhere, see [86Box's documentation](https://86box.readthedocs.io/).
2. **Open 86Box once.** It shows the folder it keeps virtual machines in. On a Mac, that's `~/Library/Application Support/86Box/Virtual Machines/`.
3. **Make a folder there called `OgOs`,** and save the settings below in it as `86box.cfg`, with `hdd_01_fn` set to your image's full path.
4. **Restart 86Box, start OgOs,** and pick a resolution at the boot menu.

<details>
<summary><b>86box.cfg</b></summary>

```ini
[Machine]
machine = kn97
cpu_family = pentium2_klamath
cpu_speed = 266666666
cpu_multi = 4
cpu_use_dynarec = 1
fpu_type = internal
mem_size = 32768
time_sync = local

[Video]
gfxcard = millennium_ii

[Input devices]
keyboard_type = keyboard_ps2
mouse_type = ps2

[Hard disks]
hdd_01_fn = /full/path/to/ogos/ogos-debug.img
hdd_01_ide_channel = 0:0
hdd_01_parameters = 63, 16, 66, 0, ide
hdd_01_speed = ramdisk

[Ports (COM & LPT)]
serial1_device = stdio

[Virtual Console (COM) #1]
mode = 3
command = exec 2>/dev/null <"$PTY" >serial.log; stty raw -echo; exec cat
command_terminal = 0
```

The last two sections save OgOs's log to `serial.log` in the same folder. They've been tried only on a Mac. On Windows, leave them out.

</details>

Don't rebuild OgOs, or start it in QEMU, while 86Box is running it: they share the image.

### On a real PC

OgOs is tested on a **Dell Inspiron 11 3147**, a small laptop from 2015. Its drivers cover only some hardware, so check yours first:

| Part | What OgOs needs |
|---|---|
| Processor | A Pentium Pro, Pentium II or later |
| Memory | 16 MB. It doesn't use any more than that yet |
| Startup | A BIOS, or UEFI firmware with a legacy boot option |
| Disk | An IDE drive on an Intel PIIX3 controller, or a SATA drive on Intel Bay Trail, set to IDE or ATA mode |
| Screen | A graphics card with 256-color VESA modes. Text mode works without them |
| Keyboard and mouse | PS/2, as most laptops' built-in ones are. There's no USB support |
| Network, if you want it | An Intel PRO/1000 MT (82540EM), wired |

**To look around without installing,** write `ogos-debug.img` to a USB drive with `dd` or a tool like [balenaEtcher](https://etcher.balena.io/), and boot from it in legacy mode. This erases the USB drive. OgOs will start, but it can't read USB drives, so its files and most of its apps won't be there.

**To install it,** you make a USB drive that copies OgOs onto the PC's internal drive.

> [!WARNING]
> Installing erases everything on the PC's internal drive.

1. **Build the installer,** after building OgOs. It downloads about 1.4 GB the first time.
   ```sh
   docker compose run --rm install-drive
   ```
2. **Write it to a USB drive** of at least 4 GB. The image is `tools/install-drive/out/install-drive.img`.
3. **Set up the PC:** in its BIOS settings, turn on legacy boot, and set the disk controller to IDE or ATA mode.
4. **Boot from the USB drive,** pick the first entry, and at the prompt, press Up and then Enter. The installer shows what's on the internal drive and asks you to confirm before it erases anything.
5. **Type `poweroff`,** take out the USB drive, and turn the PC back on.

The [install drive guide](tools/install-drive/README.md) has the full steps, including the exact settings for the Dell and how to install a newer build.

### First steps

There's no login: OgOs starts at the desktop, with a Terminal open. The **OgOs** button at the bottom left opens the Start menu.

Your first C program is already on the disk. In the Terminal, compile it and run it:

```
exec /bin/tcc.o hello.c -o hello
exec hello
```

- **Change it:** `exec -d /bin/edit.o hello.c` opens it in the Editor. `-d` leaves the Terminal free while it's open.
- **See what else there is:** `help` lists the shell's commands.
- **Serve a web page,** in QEMU: `exec -d /bin/webserv.o`, then open `http://localhost:8080/home` in your own browser.

## How it works

```mermaid
flowchart TB
    subgraph user["Programs, each in its own memory"]
        apps["OgOs apps<br>libcore, libgraphic"]
        cprog["C programs<br>standard C library"]
    end
    subgraph kernel["Kernel"]
        sys["System calls"]
        gfx["Window server"]
        core["Scheduler and memory"]
        fs["Files<br>FatFs"]
        net["Network stack"]
        drv["Drivers"]
    end
    hw["PC hardware, real or virtual"]
    apps --> sys
    cprog --> sys
    sys --> gfx & core & fs & net
    gfx & core & fs & net --> drv
    drv --> hw
```

### From power-on to desktop

1. **The BIOS** loads the bootloader from the start of the disk.
2. **The bootloader** loads the kernel, asks which resolution you want, and switches the processor to 32-bit mode.
3. **The kernel** sets up interrupts, memory, drivers and the disk, then starts its own threads: the window server, networking and a few helpers.
4. **The window server** starts `login`, which runs `/sysutil/startup.sh`.
5. **The startup script** opens the Clock, the taskbar and a Terminal.

### The main parts

- **The kernel** runs programs in ring 3, each with its own page tables, and a timer interrupts 250 times a second so that no program can hog the processor. Many parts of the system you can see, like the Terminal, the taskbar and SysInfo, are threads in the kernel itself.
- **Graphics** are 256 colors, drawn in software. Each window has its own buffer. The window server combines them and redraws only the parts of the screen that changed.
- **Files** go through one layer, `fs/fs.c`, to [FatFs](https://elm-chan.org/fsw/ff/), which reads and writes the FAT disk.
- **Networking** is OgOs's own stack, from Ethernet frames up to TCP sockets.
- **Programs** come in two kinds. OgOs apps use its own libraries and can open windows. C programs use a standard C library, built from [musl](https://musl.libc.org/), and run in the Terminal.

### Where things are

| Folder | What's in it |
|---|---|
| `boot/` | The bootloader |
| `kernel/` | The scheduler, memory, system calls and terminal. `kernel/kthreads/` has the shell, taskbar and other built-in windows |
| `graphics/` | The window server, windows and drawing |
| `drivers/` | Screen, keyboard, mouse, disk, network card, clock |
| `fs/`, `net/` | The file system and the network stack |
| `lib/`, `include/` | Libraries that apps link with, and headers for everything |
| `libc/` | The standard C library |
| `apps/` | The apps, including TinyCC |
| `rootfs/` | The files that go on the disk |
| `images/` | The few images built into the kernel |
| `tools/` | The disk image builder, the image converter and the install drive |
| `tests/` | The test suites |
| `brand/` | The [OgOs brand kit](brand/README.md): logo, colors, icons and how to use them |
| `legacy/`, `versions/` | Old code and releases from RetrOS-32 |

## Develop

### Edit, build, run

1. Change something.
2. Build it: `docker compose up`
3. Run it: `make qemu`

- **The log:** `make qemu` prints OgOs's log in your terminal: what the kernel is doing, and everything written to a Terminal window. `dbgprintf` in kernel code writes to it.
- **A clean build** is needed only after you change compiler flags: `docker compose run --rm builder clean`, then `docker compose up`.
- **Build in the container, not on your Mac.** `make img` on the Mac leaves Mac programs in `bin/`, which the container then can't run. If that happens, `rm bin/build bin/bmptool` and build again.

### Write an app

An app is a C++ or C program that opens a window. Here's a whole one, `apps/hello/hello.cpp`:

```cpp
#include <utils/Graphics.hpp>
#include <lib/syscall.h>
#include <colors.h>

class Hello : public Window {
public:
    Hello() : Window(200, 60, "Hello", 0)
    {
        drawRect(0, 0, 200, 60, COLOR_PAPER);
        drawText(36, 26, "Hello from OgOs!", COLOR_INK);
    }
};

int main()
{
    Hello window;
    struct gfx_event e;

    while (1) {
        gfx_get_event(&e, GFX_EVENT_BLOCKING);
        if (e.event == GFX_EVENT_EXIT) return 0;
    }
}
```

1. Give it a `Makefile`:
   ```make
   APP_NAME := hello
   APP_OUTPUT := hello.o
   APP_LIBS := -lcore -lgraphic

   include ../app.mk
   ```
2. Add `hello` to `APPS` in `apps/Makefile`.
3. Build, and start it from the Terminal: `exec -d /bin/hello.o`

`apps/cube`, `apps/calc` and `apps/breakout` are good ones to read next.

### Write a C program

A program that doesn't need a window can be plain, standard C. Write it in the Editor and compile it on OgOs, as in [First steps](#first-steps), or put the source in `rootfs/` so the next build copies it onto the disk. Signals, exit codes and thread safety aren't there yet. [`libc/README.md`](libc/README.md) has the details.

### Test

| What it tests | Command | Runs in |
|---|---|---|
| The C library, TinyCC and the kernel under them, compared with Linux | `tests/c/run.py --native` | Docker and QEMU |
| The file system, compared with other FAT tools | `docker compose run --rm --entrypoint tests/fs/run.sh builder` | Docker |
| The Editor | `tests/editor/run.sh tests` | Your computer |
| The image reader | `tests/images/run.sh` | Your computer |

**When it crashes,** the screen and the log show the error and a backtrace. `bin/symbols` has the kernel's debug info, so lldb can turn an address from it into a line of code:

```sh
lldb --batch -o "target create --arch i386 bin/symbols" -o "image lookup -a 0x1b036"
```

### Contribute

- **Bugs and ideas** go in the [issues](https://github.com/apbendi/ogos/issues).
- **Changes** branch from `development`, and pull requests go back to it. Keep each commit to one change, and say in its message what the problem was and why the change fixes it.
- **[`AGENTS.md`](AGENTS.md)** has the deep detail on how each part works and what's easy to get wrong. It's written for AI coding agents, and it's just as useful to people.

## Credits and license

OgOs is built on [RetrOS-32](https://github.com/joexbayer/RetrOS-32), by Joe Bayer. It's released under the [MIT License](LICENSE.txt).

These parts come from other projects and keep their own licenses:

| Folder | Project | License |
|---|---|---|
| `fs/fatfs` | [FatFs](https://elm-chan.org/fsw/ff/), the FAT file system code | FatFs license, BSD-style ([`LICENSE.txt`](fs/fatfs/LICENSE.txt)) |
| `apps/tcc/tinycc` | [TinyCC](https://bellard.org/tcc/), the C compiler | LGPL 2.1 ([`COPYING`](apps/tcc/tinycc/COPYING)); its runtime library is GPL with a linking exception |
| `libc/musl` | [musl](https://musl.libc.org/), the base of the C library | MIT ([`COPYRIGHT`](libc/musl/COPYRIGHT)) |
| `brand/fonts/jost` | [Jost](https://github.com/indestructible-type/Jost), a typeface in the brand kit | SIL Open Font License 1.1 ([`OFL.txt`](brand/fonts/jost/OFL.txt)) |
