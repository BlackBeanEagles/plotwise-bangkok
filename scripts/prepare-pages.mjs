import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
if(pkg.name!=='plotwise-bangkok')throw Error('Run from the Plotwise project directory.');
const from=path.join(root,'dist'),to=path.join(root,'docs');
if(!fs.existsSync(path.join(from,'index.html')))throw Error('Run npm run build first.');
fs.mkdirSync(to,{recursive:true});
fs.cpSync(from,to,{recursive:true});
fs.writeFileSync(path.join(to,'.nojekyll'),'');
console.log('Prepared docs/ for GitHub Pages.');
