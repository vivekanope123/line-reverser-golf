import fs from 'fs';
const a=process.env.MAKEFUN_INPUT_DIR??'/input',b=process.env.MAKEFUN_OUTPUT_DIR??'/output',c=fs.readdirSync(a)[0],d=fs.readFileSync(a+'/'+c)+'';
fs.writeFileSync(b+'/'+c.slice(0,-3)+'.out',d.split('\n').map(e=>[...e].reverse().join('')).join('\n')+(d.endsWith('\n')||!d?'':'\n'));
