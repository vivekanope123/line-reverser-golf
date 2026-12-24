const fs=require("fs"),e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",o=e.MAKEFUN_OUTPUT_DIR||"/output",n=fs.readdirSync(i)[0],t=fs.readFileSync(i+"/"+n)+"";
fs.writeFileSync(o+"/"+n.slice(0,-3)+".out",t.split("\n").map(l=>[...l].reverse().join("")).join("\n")+(t.endsWith("\n")||!t?"":"\n"));
