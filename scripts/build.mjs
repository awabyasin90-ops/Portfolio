import {cp,mkdir} from 'node:fs/promises';
await mkdir('app/static/vendor/three',{recursive:true});
await cp('node_modules/three/build','app/static/vendor/three/build',{recursive:true});
await cp('node_modules/three/examples/jsm','app/static/vendor/three/addons',{recursive:true});
console.log('Local 3D viewer dependencies prepared.');
