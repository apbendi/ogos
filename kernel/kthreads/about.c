/**
 * @file about.c
 * @author Joe Bayer (joexbayer)
 * @brief About and readme threads
 * @version 0.1
 * @date 2024-01-10
 * 
 * @copyright Copyright (c) 2024
 * @copyright Copyright (c) 2026 Ben DiFrancesco
 * 
 */

#include <kthreads.h>
#include <gfx/window.h>
#include <gfx/gfxlib.h>
#include <kernel.h>
#include <colors.h>
#include <gfx/icons.h>

#define WIDTH  200
#define HEIGHT 250

#define SECTION(w, x, y, width, height, header)\
    w->draw->box(w, x, y, width, height, COLOR_FACE);\
    w->draw->rect(w, x+6, y-3, strlen(header)*8, 8, COLOR_FACE);\
    w->draw->text(w, x+6, y-3, header, COLOR_INK);

void __kthread_entry about(int argc, char* argv[])
{
    struct window* w = gfx_new_window(WIDTH, HEIGHT, 0);
    if(w == NULL){
        warningf("Failed to create window for about");
        return;
    }

    kernel_gfx_set_title("About");

    w->draw->rect(w, 0, 0, WIDTH, HEIGHT, COLOR_FACE);

    w->ops->move(w, 50, 50);

    SECTION(w, 12, 12, WIDTH-24, HEIGHT-24, "About");

    /* draw logo in middle */
    const struct image* logo = icon_get("logo");
    w->draw->image(w, (WIDTH/2) - (logo->width/2), 30, logo);

    /* about page information from kernel.h */
    w->draw->textf(w, 16, 150, COLOR_INK,  "Kernel:   %s", KERNEL_NAME);
    w->draw->textf(w, 16, 160, COLOR_INK,  "Version:  %s", KERNEL_VERSION);
    w->draw->textf(w, 16, 170, COLOR_INK,  "Build:    %s", KERNEL_RELEASE);
    w->draw->textf(w, 16, 180, COLOR_INK,  "Built on: %s",  KERNEL_DATE);
    w->draw->textf(w, 16, 190, COLOR_INK,  "Arch:     %s",  "i386");

    /* Kernel drawing doesn't mark the window changed */
    gfx_commit();

    while (1){
        struct gfx_event event;
        int ret = gfx_event_loop(&event, GFX_EVENT_BLOCKING);
        if(ret == -1) continue;

        switch (event.event){
        case GFX_EVENT_EXIT:
            return;
        default:
            break;
        }

    }
}
EXPORT_KTHREAD(about);

/* The window is 28 characters wide */
static const char* readme_text[] = {
    "Welcome to OgOs,",
    "The OG Operating System.",
    " ",
    "OgOs is a 32-bit OS for real",
    "and virtual PCs. It's here",
    "to bring old PCs back to",
    "life, and to be used, not",
    "only looked at.",
    " ",
    "The Up and Down arrows",
    "scroll this page.",
    " ",
    "SOURCE AND BUGS",
    "The source code is at:",
    "github.com/apbendi/ogos",
    "Found a bug? Report it",
    "there.",
    " ",
    "GETTING AROUND",
    "The OgOs button opens the",
    "menu. Click 1 to 4 beside",
    "it, or press Alt+1 to Alt+4,",
    "to switch workspaces.",
    " ",
    "Alt+Tab  next window",
    "Alt+F4   close window",
    "F10      full screen, and",
    "         back again",
    " ",
    "COMMANDS",
    "Type help in the Terminal to",
    "list them. To start a",
    "program from /bin:",
    "exec -d /bin/edit.o",
    " ",
    "WRITING C",
    "Open /hello.c in the Editor.",
    "It's a small program, and",
    "says how to compile and run",
    "itself with TinyCC, the C",
    "compiler.",
    " ",
    "KEEP YOUR FILES SAFE",
    "Close a file before you",
    "delete, move or rename it.",
    "Doing that while it's open",
    "can damage the disk.",
    " ",
    "A virtual disk is kept in",
    "memory, so its files are",
    "gone when the PC turns off.",
};

// Function to display a window with scrollable text from a string array
void __kthread_entry display_note(const char* title, const char** text_array, int num_strings)
{
    const int width = 250;
    const int height = 300;

    int from = 0;
    int to = 28;

    struct window* w = gfx_new_window(width, height, 0);
    if (w == NULL) {
        warningf("Failed to create window for text display");
        return;
    }

    kernel_gfx_set_title(title);

    w->ops->move(w, 50, 50);
    while (1) {
        w->draw->rect(w, 0, 0, width, height, COLOR_FACE);
        w->draw->box(w, 10, 10, width - 20, height - 20, COLOR_PAPER);

        // Draw the text from the provided array
        for (int i = from; i < to && i < num_strings; i++) {
            w->draw->text(w, 12, 12 + (i - from) * 10, text_array[i], COLOR_INK);
        }

        gfx_commit();

        struct gfx_event event;
        int ret = gfx_event_loop(&event, GFX_EVENT_BLOCKING);
        if (ret == -1) continue;

        switch (event.event) {
            case GFX_EVENT_EXIT:
                return;
            case GFX_EVENT_KEYBOARD: {
                switch (event.data) {
                    case KEY_DOWN:
                        if (to < num_strings) {
                            from++;
                            to++;
                        }
                        break;
                    case KEY_UP:
                        if (from > 0) {
                            from--;
                            to--;
                        }
                        break;
                }
            }
            break;
            default:
                break;
        }
    }
}

void __kthread_entry readme(int argc, char* argv[])
{
    display_note("Readme", readme_text, sizeof(readme_text) / sizeof(readme_text[0]));
}
EXPORT_KTHREAD(readme);


