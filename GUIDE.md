# Updating the December card

The Pages site publishes from the root of main. Keep the files in the same folder structure.

## Photos and audio

1. Open the photos folder in GitHub. Choose Add file, then Upload files. Select actual JPEG, PNG or WebP files. Export HEIC pictures as JPEG first. Renaming a file does not convert it.
2. Use names like 01.jpg and 02.jpg to control their order. Mixed extensions and spaces work. The first available picture is used for the birthday, the last for Christmas.
3. Upload a shareable MP3 to music/song.mp3. Music starts when the gift opens. The buttons control play, pause and mute.
4. Commit to main. Wait for the Pages run in Actions to finish. Reload the card. Do not publish private photos, location metadata or music without permission. All committed files can be seen publicly, including in Git history.

## Editing

- config.js controls names, dates, default theme, language and the final photo. The first picture has index 0. Set photos to an array of relative paths or song to an MP3 path for manual control.
- translations.js contains pairs of English and Khmer messages. Preserve matching paragraph breaks in both languages.
- style.css controls layout and colors. The art filter applies only to illustrations.
- script.js handles the nine screens. To share a theme, choose a color and language and use the copy link button. Shared choices take priority over saved browser preferences.

## Troubleshooting

GitHub Pages uses Jekyll to generate media.json from the deployed photos and music folders. Keep the front matter and leave Jekyll enabled. If media is missing, check the live media.json and the main branch for exact file names. Unsupported files and broken images are skipped. For a local preview without Jekyll, list local paths in config.js and open index.html in a browser. Restore the automatic settings before publishing.
