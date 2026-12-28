/* puts the source files into one page: node build.js */
const fs = require('fs'), r = f => fs.readFileSync(__dirname + '/src/' + f, 'utf8').trim();
const js = ['data', 'engine', 'cards', 'art', 'ui'].map(f => r(f + '.js')).join('\n\n');
new Function('"use strict";{' + js + '}');  // stops here on a typo, or on two functions with one name
const face = (name, file, weight) => `@font-face{font-family:"${name}";font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(__dirname + '/src/fonts/' + file).toString('base64')}) format("woff2")}`;
const fonts = [face('Alumni Sans Collegiate One', 'collegiate.woff2', 400), face('Libre Franklin', 'franklin.woff2', '100 900')].join('\n');
fs.writeFileSync(__dirname + '/index.html', r('shell.html').replace('/*FONTS*/', () => fonts).replace('/*STYLE*/', () => r('style.css')).replace('/*SCRIPT*/', () => js) + '\n');
console.log('index.html', Math.round(fs.statSync(__dirname + '/index.html').size / 1024) + ' KB');
