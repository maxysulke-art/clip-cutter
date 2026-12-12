const fs = require('fs');

const menuPath = 'components/add/AddMenuSheet.tsx';
let menu = fs.readFileSync(menuPath, 'utf8');
menu = menu.replace('  onBrowse: () => void;\n', '  onBrowse: () => void;\n  onStudio: () => void;\n');
menu = menu.replace('onSearch, onBrowse, returnFocusRef }: AddMenuSheetProps)', 'onSearch, onBrowse, onStudio, returnFocusRef }: AddMenuSheetProps)');
menu = menu.replace('<ListRow icon="network" title="Open the browser" subtitle={addMenu.browseHint} onPress={pick(onBrowse)} />', '<ListRow icon="film" title="TJR Clip Studio" subtitle="Edit clips and download video links" onPress={pick(onStudio)} />\n        <ListRow icon="network" title="Open the browser" subtitle={addMenu.browseHint} onPress={pick(onBrowse)} />');
if (!menu.includes('onStudio: () => void;') || !menu.includes('pick(onStudio)')) throw new Error('Could not patch AddMenuSheet safely');
fs.writeFileSync(menuPath, menu);

const screenPath = 'app/(tabs)/index.tsx';
let screen = fs.readFileSync(screenPath, 'utf8');
const marker = '            onBrowse={() => openBrowser(router)}\n';
if (!screen.includes(marker)) throw new Error('Could not find Transfers add-menu insertion point');
screen = screen.replace(marker, marker + "            onStudio={() => router.push('/tjr-studio')}\n");
fs.writeFileSync(screenPath, screen);

const appPath = 'app.json';
let app = fs.readFileSync(appPath, 'utf8');
app = app.replace('"name": "Maglev"', '"name": "TJR Clip Studio"');
app = app.replace('"slug": "maglev"', '"slug": "tjr-clip-studio"');
app = app.replace('"package": "com.maglev"', '"package": "com.tjr.clipstudio"');
app = app.replace('"scheme": "maglev"', '"scheme": "tjrclipstudio"');
fs.writeFileSync(appPath, app);
