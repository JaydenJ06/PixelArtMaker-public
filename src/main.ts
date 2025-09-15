/** WORK IN THIS FILE! */

import { DrawingTool, PixelArtMakerEngine } from "./engine";

// Defines the `PixelArtMakerEngine` instance that will be used by this application.
const engine = new PixelArtMakerEngine();

// Defines a helper variable to determine if the mouse is pressed or not.
// HINT: You should make use of this to figure out how to manage drawing on the canvas!
// HINT 2: You will need to find a way to toggle this variable to see if the mouse is
//         pressed or not anywhere on the website...
let isMouseDown = false;

// Defines a new `cellCursor` HTML element that should be placed inside of cells
// if they are hovered over whenever the user is not drawing (not pressed down).
// This will highlight which cell the user is pointing on.
const cellCursor = document.createElement("div");
cellCursor.style.backgroundColor = "white";
cellCursor.style.opacity = "0.3";
cellCursor.style.width = "100%";
cellCursor.style.height = "100%";

/** --------------------------------------------------------------------------- */
/** | All to-dos are listed below!                                            | */
/** --------------------------------------------------------------------------- */

// TODO: Implement the `syncCanvasWithEngine` method below.

/**
 * Helper function that syncs the HTML canvas with the state of the canvas in
 * the `canvas` property of the engine.
 *
 * This means that calling this function should change the colors of all of the
 * cells on the canvas to the color stored in the canvas. The canvas should
 * store background color values as a string, exactly what the CSS should
 * be set to.
 *
 * Note: Examine `index.html` to figure out how to refer to each cell object
 *       using DOM methods!
 */
const syncCanvasWithEngine = () => {
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 16; col++) {
      const cell = document.getElementById(`r${row}_c${col}`);
      if (cell) {
        (cell as HTMLElement).style.backgroundColor = engine.canvas[row][col];
      }
    }
  }
};

// Syncs the canvas at the start.
syncCanvasWithEngine();

// TODO: Through creating event handlers, correctly toggle `isMouseDown` to
//       represent the state of whether the mouse is pressed down or not!

document.addEventListener("mousedown", () => (isMouseDown = true));
document.addEventListener("mouseup", () => (isMouseDown = false));
document.addEventListener("mouseleave", () => (isMouseDown = false));

// TODO: Create the correct event handlers to handle the user clicking on
//       **or dragging *through* ** each cell to paint on the canvas!
//       Utilize the `engine` methods and `syncCanvasWithEngine` to
//       accomplish this.
//
// HINT: Just using "click" as the event will not be sufficient, for
//       two reasons:
//       - Click only will activate when the user *lifts up* the mouse
//         button and not immediately when pressing, which is not the
//         feel we want when drawing.
//       - Often, users will want to drag across *many* cells at once
//         to paint all of them! It will be up to you to find the correct
//         combination of event handlers to implement this functionality.

for (let row = 0; row < 16; row++) {
  for (let col = 0; col < 16; col++) {
    const cell = document.getElementById(`r${row}_c${col}`);
    if (!cell) continue;

    cell.addEventListener("mousedown", (event) => {
      event.preventDefault();
      engine.paintCell(row, col);
      syncCanvasWithEngine();
    });

    cell.addEventListener("mouseenter", (event) => {
      event.preventDefault();
      if (isMouseDown) {
        engine.paintCell(row, col);
        syncCanvasWithEngine();
      } else {
        cell.appendChild(cellCursor);
      }
    });

    cell.addEventListener("mouseleave", (event) => {
      event.preventDefault();
      if (cell.contains(cellCursor)) {
        cell.removeChild(cellCursor);
      }
    });
  }
}
// TODO: Create the correct event handler to change the selected color once
//       the user picks a new color. Then, change the color icon to reflect
//       the newly selected color. Note that the color input and color icon
//       are separate HTML elements - try to find them in the HTML!
//
// NOTE: Check out the following official documentation to learn a bit more
//       about the type of event handler needed here...
//       https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event
//
// HINT: If you are having issues with `event.target` not having the property
//       `value`, that is because of a TypeScript quirk. This error would
//       disappear if you first cast: (event.target as HTMLInputElement)

const pick = document.getElementById("color-picker") as HTMLInputElement;
const icon = document.getElementById("color-icon") as HTMLElement;

if (pick) {
  pick.addEventListener("change", (event) => {
    const newColor = (event.target as HTMLInputElement).value;
    engine.activeColor = newColor;
    if (icon) {
      icon.style.color = newColor;
    }
  });
}

// TODO: Create the correct event handlers to change the engine's active tool
//       to the pencil, bucket, or eraser when these buttons are pressed!
//
// HINT: You can find the HTML elements to work with in the #options-drawer element.
//       Remember, these three tools are option buttons..
//
//       Note that by default, the pencil button has a grey background to indicate
//       that it is the selected tool. Make sure to update the background colors to
//       reflect the new active tool every time it is changed.
//       Selected background color:     "#f2f2f2"
//       Not selected background color: "#ffffff" (white)

const tools: { [key: string]: DrawingTool } = {
  pencil: DrawingTool.Pencil,
  bucket: DrawingTool.Bucket,
  eraser: DrawingTool.Eraser,
};

Object.keys(tools).forEach((tool) => {
  const button = document.getElementById(tool);
  if (button) {
    button.addEventListener("click", () => {
      Object.keys(tools).forEach((t) => {
        const btn = document.getElementById(t);
        if (btn) btn.style.backgroundColor = "#ffffff";
      });
      button.style.backgroundColor = "#f2f2f2";
      engine.activeTool = tools[tool];
    });
  }
});

// TODO: Create the correct event handler to download the current image when
//       the "save" / download button is pressed. Use a similar method to above
//       to find which element you need to work with here.

const save = document.getElementById("save");
if (save) {
  save.addEventListener("click", () => {
    engine.downloadImageFromCanvas();
  });
}

// TODO: Create the correct event handler to *show a confirmation alert* prompting
//       the user when the user presses the "clear" image button. If the user pressed
//       "OK", clear the image. Otherwise, do nothing. Use `syncCanvasWithEngine`!
//
// NOTE: For more information on how to show alerts, check out this resource:
//       https://www.w3schools.com/js/js_popup.asp

const clear = document.getElementById("clear");
if (clear) {
  clear.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear the canvas?")) {
      engine.clearCanvas();
      syncCanvasWithEngine();
    }
  });
}

// TODO: Finally, you want to make use of the reference to the `cellCursor` HTML element.
//       You want this cursor to appear in the cell that the user is currently hovering
//       over *if they are not actively drawing*. This cursor should then slightly whiten
//       / highlight the cell, allowing the user to see what cell they are about to click
//       as they draw on the canvas. To make the cursor appear, simply add it as a child
//       element to the cell. Other requirements:
//       -  If the user presses down to start to draw, the cursor should disappear.
//       - Once the user releases the mouse button, the cursor should reappear.
//       - If the user's mouse leaves the canvas window (for example, to change tools),
//         the cursor should disappear also rather than staying stuck in a random cell.
//
// NOTE: You are recommended to modify event handlers from above to accomplish this, but
//       feel free to create new event handlers if you wish.

/* . . . */

// FINAL STEP: Congratulations! Now, try drawing something cool!
