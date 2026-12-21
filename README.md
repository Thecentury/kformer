# Белоснежка и звёздная палочка

Open `index.html` in a browser to play locally. Use ← and → to move, Space to jump,
↓ to cast magic, and Escape to pause. Touch controls appear on mobile devices.

Progress saves automatically in the browser's local storage every two seconds
when the game state changes, and when you pause or leave the tab. Reopen the
game in the same browser profile at the same address to continue. Selecting a
level in the pause menu starts that level over and replaces the current save.
The hosted game and the offline copy keep separate saves.

## Deploy to GitHub Pages

1. Push this project, including `.github/workflows/pages.yml`, to the default branch of a GitHub repository with Pages available.
2. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
3. Open **Actions → Deploy game to GitHub Pages → Run workflow**, select the default branch, and run it. This also works if the first push ran before Pages was enabled.
4. Follow the deployment link in the completed run. For a project repository, the usual URL is `https://<owner>.github.io/<repository>/`.

Later pushes to the default branch deploy automatically. The workflow publishes only
`index.html`, `art.js`, and `game.js`. The scripts use relative URLs so the game
works under a repository path.

## Offline copy

Run `node build.mjs` to update the self-contained `Белоснежка.html` after editing
the source files. The Pages deployment uses the source files directly.
