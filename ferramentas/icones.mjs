import fs from 'fs';const {chromium}=process.getBuiltinModule('module').createRequire(process.cwd()+'/')('playwright');
const svg=fs.readFileSync('../docs/icones/icone.svg','utf8'),b=await chromium.launch(),p=await b.newPage();
for(const[n,t,q]of[['192',192,0],['512',512,0],['apple-180',180,1],['mascara-512',512,1]]){await p.setViewportSize({width:t,height:t});await p.setContent(`<style>*{margin:0}svg{display:block;width:${t}px;height:${t}px}</style>`+(q?svg.replace(' rx="112"',''):svg));await p.screenshot({path:`../docs/icones/${n}.png`,omitBackground:true})}await b.close();
