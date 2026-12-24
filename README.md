# Белоснежка и звёздная палочка

Open `index.html` in a browser to play locally. Use ← and → to move, Space to jump,
↓ to cast magic, and Escape to pause. Touch controls appear on mobile devices.

Cast at a star pedestal to build a bridge. Chests contain ten emeralds and a
shield that absorbs one hit. Ride the moving platforms by standing still on
them. A red exclamation point warns that a vent is about to erupt. Jump to
avoid the rolling snowball and the palace guardian's blasts.

Progress saves automatically in the browser's local storage every two seconds
when the game state changes, and when you pause or leave the tab. Reopen the
game in the same browser profile at the same address to continue. Selecting a
level in the pause menu starts that level over and replaces the current save.
The hosted game and the offline copy keep separate saves. Existing saves
from the older layouts start at the entrance of the same level with the
previously unlocked worlds still available. The old save is left intact.

## Development

Edit the routes in `levels.js`, scenery and platform graphics in `world.js`,
characters and drawing helpers in `art.js`, and gameplay in `game.js`.
Painted panoramas and sprite sheets live in `assets/`. Register new WebP
images in the hidden image list in `index.html` so the offline build embeds them.
In `art.js`, `faces` maps expressions to neck pivots and masks on `hero.webp`.
`frames` defines the pieces on `rig.webp` and `wings.webp` and the other sprite
crops. `advanceMotion` tracks stride distance, air time and landings during
simulation. Keep drawing independent of the frame rate so the same motion
plays at both 60 fps (default) and 30 fps (economy mode).

In `world.js`, the panorama, `midground.webp`, canopy and foreground scroll at
different rates. Keep wind and wave phases tied to the simulation clock and
world positions. The ponds share a reduced reflection of the current frame,
captured after the actors and before water and interface elements. Check
reflections at both frame rates and after resizing the canvas.

Run `node test.mjs` to simulate all four levels and check the new encounters
and saved state. The test uses Node's built-in modules.

## Deploy to GitHub Pages

1. Push this project, including `.github/workflows/pages.yml`, to the default branch of a GitHub repository with Pages available.
2. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
3. Open **Actions → Deploy game to GitHub Pages → Run workflow**, select the default branch, and run it. This also works if the first push ran before Pages was enabled.
4. Follow the deployment link in the completed run. For a project repository, the usual URL is `https://<owner>.github.io/<repository>/`.

Later pushes to the default branch deploy automatically. The workflow publishes only
`index.html`, `art.js`, `world.js`, `levels.js`, `game.js`, and `assets/`. The scripts use relative URLs so the game
works under a repository path.

## Offline copy

Run `node build.mjs` to update the self-contained `Белоснежка.html` after editing
the source files. The Pages deployment uses the source files directly.
