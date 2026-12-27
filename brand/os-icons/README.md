# The OS's icons

Each icon in the OS, drawn as code, a pixel at a time at its real size. "The OS's icons" in [GUIDE.md](../GUIDE.md#the-oss-icons) has the rules for how they look.

| File | What's there |
|---|---|
| `icons.mjs` | The drawings, each named after its image |
| `lib.mjs` | What they're drawn with: the OS's colors, a pixel grid with basic shapes, and shared parts, like a page, a folder, an isometric box, a small window and the brand's sun and monitor |

The About window's logo and the Start button's sun and name aren't here: they're kit assets, listed in `LOCKUPS` in `tools/os-icons.mjs`.

## Changing an icon

From `brand/`:

1. Change its drawing in `icons.mjs`.
2. Look at it, enlarged and at its real size:
   ```sh
   npm run os-icons-preview -- preview.png calc_24 folder_16
   ```
   `--zoom 16` enlarges it more, and `--on paper` or `--on blue` changes what it's on.
3. Write the OS's images, all of them or only some:
   ```sh
   npm run os-icons
   npm run os-icons -- calc_24
   ```
4. Build the OS.

Writing them needs a C compiler, `cc`, and all of them, Chrome too, for the two that are kit assets. A drawing that uses a color the OS doesn't have, or a color that doesn't match the OS's palette, stops with an error.

## Adding one

Add an `icon('name_24', 24, (g) => ...)` to `icons.mjs`. The name is the image's, ending in its size. Its image goes in `rootfs/sysutil/icons/`, where the kernel reads it with `icon_get("name_24")` and apps with `gfx_load_icon("name_24", &image)`. One that has to show with no disk is built into the kernel instead, with `{ builtIn: true }`: its image goes in `images/`, and its name has to be a C identifier.

- **Sizes:** 24 × 24 in the Start menu, 32 × 32 in Finder, the message boxes and System Information, and 16 × 16 in lists, file trees and toolbars.
- **Colors** are single letters, from `COLORS` in `lib.mjs`: the brand's first, then others from the OS's palette. `'.'` is transparent. To use another of the palette's colors, add its entry number and the color the OS shows for it, in hex.
