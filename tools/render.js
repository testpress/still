const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const path=require('path');const root=path.resolve(__dirname,'../design-system');const nm=path.resolve(__dirname,'node_modules');const out=path.resolve(__dirname,'../screenshots');fs.mkdirSync(out,{recursive:true});
for(const c of process.argv.slice(2)){
 const src=fs.readFileSync(`${root}/components/${c}/preview.html`,'utf8');
 const w=+(/width=(\d+)/.exec(src.split('\n')[0])||[0,960])[1];
 const html=`<!doctype html><html data-theme="${process.env.THEME||"light"}"><head><link rel="stylesheet" href="file://${root}/tokens.css"><link rel="stylesheet" href="file://${root}/components/bundle.css">
<script src="file://${nm}/react/umd/react.production.min.js"></script><script src="file://${nm}/react-dom/umd/react-dom.production.min.js"></script><script src="file://${root}/components/bundle.js"></script></head><body>${src}</body></html>`;
 const f=require('os').tmpdir()+`/still_${c}.html`;fs.writeFileSync(f,html);
 const p=await b.newPage({viewport:{width:w,height:200},deviceScaleFactor:1});const errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()!=='log')errs.push(m.text())});
 await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 const h=await p.evaluate(()=>document.documentElement.scrollHeight);
 await p.screenshot({path:`${out}/${process.env.THEME||'light'}_${c}.png`,fullPage:true});console.log(c,w,'h',h,errs.join(' | '));}
await b.close();})();
