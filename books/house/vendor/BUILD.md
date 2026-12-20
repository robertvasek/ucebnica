# Three.js pro prostorové modely

Web načítá místní soubor `three-viewer.min.js`. Je to jediný sbalený soubor knihovny, aby čtečka fungovala i po otevření `dist/index.html` přímo ze složky. Autorská logika a geometrie modelů jsou v čitelných souborech nad touto složkou.

Pro reprodukci zkopíruj `three-entry.mjs` do dočasného adresáře a použij následující příkazy.

```sh
npm install --ignore-scripts --no-audit --no-fund --save-exact three@0.182.0 esbuild@0.25.12
./node_modules/.bin/esbuild three-entry.mjs --bundle --platform=browser --target=es2020 --format=iife --global-name=HouseThree --minify --outfile=three-viewer.min.js
```

Vytvořený balík patří do této složky vedle licence Three.js. Nasazený web nevyžaduje npm ani vzdálené načítání knihovny.
