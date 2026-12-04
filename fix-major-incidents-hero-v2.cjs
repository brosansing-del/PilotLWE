/** Remove only the Major Incidents landing hero from the actual source that renders it.
 * Run from the Astro project root: node fix-major-incidents-hero-v2.cjs
 * Stops without editing when an unambiguous hero cannot be found.
 */
const fs=require('fs'); const path=require('path');
const ROOT=process.cwd();
if(!fs.existsSync(path.join(ROOT,'astro.config.mjs')) && !fs.existsSync(path.join(ROOT,'package.json'))){
 console.error('ERROR: Run this in the website project root (beside package.json).');process.exit(1);
}
const needles=[/Beyond\s*(?:<[^>]*>\s*)*the\s*(?:<[^>]*>\s*)*numbers/i,/Major\s*(?:<[^>]*>\s*)*incidents/i];
const allowedExt=new Set(['.astro','.html','.htm','.jsx','.tsx']);
let files=[];
for(const d of ['src','public']){
 const start=path.join(ROOT,d);if(!fs.existsSync(start)) continue;
 const stack=[start];while(stack.length){const cur=stack.pop();for(const name of fs.readdirSync(cur)){
  const f=path.join(cur,name);const st=fs.statSync(f);
  if(st.isDirectory()){if(!['node_modules','dist','.git','.astro'].includes(name))stack.push(f);}
  else if(allowedExt.has(path.extname(name).toLowerCase()) && st.size<7e6) files.push(f);
 }}
}
const matches=[];
for(const f of files){const t=fs.readFileSync(f,'utf8'); if(needles[0].test(t))matches.push({file:f,src:t});}
if(!matches.length){
 console.error('ERROR: Could not find the banner phrase in source files.');
 console.log('These are the major-incidents-related files in your project:');
 files.filter(f=>/major.?incidents?/i.test(f)).forEach(f=>console.log('  '+path.relative(ROOT,f)));
 console.log('The page may load the banner from a different asset. Send the files listed above for an exact fix.');process.exit(2);
}
console.log('Found phrase in:');matches.forEach(m=>console.log('  '+path.relative(ROOT,m.file)));
// Match element tags with a forward stack. Only remove a section/header/div explicitly
// identified as a hero or banner, and containing the exact phrase, not other data panels.
const proposals=[];
for(const o of matches){
 const src=o.src; const hit=needles[0].exec(src);
 const tok=/<\s*(\/?)\s*(section|header|div|article|main)\b([^>]*?)>/gi;
 const nodes=[];const roots=[];let m;
 while((m=tok.exec(src))){
   if(m[1]){
     const idx=nodes.map(x=>x.tag).lastIndexOf(m[2].toLowerCase());
     if(idx>=0){const obj=nodes[idx];nodes.length=idx;obj.end=tok.lastIndex;obj.text=src.slice(obj.start,obj.end);roots.push(obj);}
   }else if(!/\/\s*>$/.test(m[0])) nodes.push({tag:m[2].toLowerCase(),attrs:m[3],start:m.index,openEnd:tok.lastIndex});
 }
 const enclosing=roots.filter(x=>x.start<=hit.index && hit.index<x.end);
 const named=enclosing.filter(x=>/\b(hero|banner|masthead|page-intro|intro-panel)\b/i.test(x.attrs));
 const expected=named.sort((a,b)=>a.start-b.start)[0] || enclosing.filter(x=>x.tag==='section').sort((a,b)=>b.start-a.start)[0];
 if(!expected){console.log('No safe section containing title in '+path.relative(ROOT,o.file));continue;}
 const str=expected.text;
 if(str.length>110000 || !needles[1].test(str) || !needles[0].test(str)){
  console.log('Unable to isolate banner without touching data in '+path.relative(ROOT,o.file));continue;
 }
 if(/(?:incident-records|incident-table|incident-grid|filter-panel|data-table)/i.test(expected.attrs)){
  console.log('Refusing to remove a data section in '+path.relative(ROOT,o.file));continue;
 }
 proposals.push({file:o.file,src,start:expected.start,end:expected.end});
}
if(proposals.length!==1){console.error('ERROR: Found '+proposals.length+' safe banner candidates; expected 1. No files changed.');process.exit(3);}
const p=proposals[0];const out=p.src.slice(0,p.start)+p.src.slice(p.end);
if(needles[0].test(out)){
 console.error('ERROR: Banner phrase still present after removal; leaving original untouched.');process.exit(4);
}
fs.copyFileSync(p.file,p.file+'.before-major-hero-v2.bak');
fs.writeFileSync(p.file,out);
console.log('SUCCESS: Removed the Major Incidents green hero.');
console.log('UPDATED FILE: '+path.relative(ROOT,p.file));
console.log('BACKUP: '+path.relative(ROOT,p.file)+'.before-major-hero-v2.bak');
console.log('Next: npm.cmd run dev, then review /PilotLWE/data-visuals/major-incidents/');
