# LEPTO Visuals Generator

## Open the generator

1. Extract the ZIP and open a terminal in the LEPTO-Visuals-Generator folder.
2. Start a local server with Python 3.

   ```sh
   python3 -m http.server 8761 --bind 127.0.0.1
   ```

   On Windows, use `py -3` in place of `python3`.

3. In a Chromium browser, open [the generator](http://127.0.0.1:8761/generator/).
   For the three individual icons, use the Fields section in the generator library.

The generator includes its fonts and JavaScript libraries. Scene settings saved with **Save as default settings** are stored in the current browser. The standalone HTML files contain the export presets.

## Open the exports

- Open any file in `scenes/` directly in a browser. The 15 scenes animate offline at a 16:9 aspect ratio.
- `png/` contains Full HD stills of the combined Signal icons scene and its three individual icons.
