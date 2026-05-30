# Genshin-Character-Image

## Repository Purpose
This repository serves as a dedicated storage for all static character images used by the Discord bot. Its primary goal is to offload image hosting from the bot's local storage and deliver images fast and reliably through the jsDelivr CDN. This prevents the bot from buffering images in memory and eliminates local filesystem dependencies for static assets.

## Folder Structure
The repository structure is organized by character, where each character has their own dedicated folder containing their respective images and a metadata file.
```text
Genshin-Character-Image/
├── hutao/
│   ├── 10000001.jpg
│   ├── 10000002.jpg
│   └── metadata.json
│
├── furina/
│   ├── 10000001.jpg
│   └── metadata.json
│
└── README.md
```

## Naming Conventions
- **Folders**: One folder per character. Folder names must use lowercase English identifiers and avoid special characters (e.g., `hutao`, `furina`, `raiden`).
- **Files**: Image filenames must be unique within a character folder. Spaces in filenames should be avoided.
- **Supported Formats**: `.jpg`, `.jpeg`, `.png`, `.webp`.

## Upload Workflow
1. Add a new character folder (if the character doesn't exist yet) or place new images into the existing character folder.
2. Ensure filenames contain no spaces and match the supported formats.
3. Run the metadata generation script (`node generate_metadata.js`) to automatically update the `metadata.json` for all character folders.
4. Commit the changes and push to the GitHub repository.

## CDN URL Format
Images are served dynamically using the jsDelivr CDN.

**Base URL Pattern:**
`https://cdn.jsdelivr.net/gh/<github-username>/Genshin-Character-Image`

**Example:**
`https://cdn.jsdelivr.net/gh/<github-username>/Genshin-Character-Image/hutao/10000001.jpg`

## Examples for Adding New Characters and Images

### Adding a New Character
1. Create a folder named `yelan`.
2. Add your image files: `yelan/yelan_wish.png`, `yelan/yelan_burst.jpg`.
3. Run `node generate_metadata.js` which creates `yelan/metadata.json`.
4. Push to GitHub. The images can now be accessed at `https://cdn.jsdelivr.net/gh/<github-username>/Genshin-Character-Image/yelan/yelan_wish.png`.

### Adding Images to an Existing Character
1. Place the new image (e.g., `new_pic.jpg`) inside the existing `hutao/` folder.
2. Run `node generate_metadata.js` to update `hutao/metadata.json`.
3. Push the changes to GitHub.
