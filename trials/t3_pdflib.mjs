import { PDFDocument, StandardFonts } from 'pdf-lib';
import fs from 'node:fs';
const t0 = performance.now();
async function mk(label, pages){ const d = await PDFDocument.create(); const f = await d.embedFont(StandardFonts.Helvetica); for(let i=1;i<=pages;i++){ const p=d.addPage([595,842]); p.drawText(label+' page '+i,{x:60,y:760,size:28,font:f}); } return d.save(); }
const a = await mk('A',3), b = await mk('B',2);
const out = await PDFDocument.create();
for (const bytes of [a,b]) { const src = await PDFDocument.load(bytes); const pages = await out.copyPages(src, src.getPageIndices()); pages.forEach(p=>out.addPage(p)); }
// 页面重排：把最后一页移到最前
const last = out.getPage(out.getPageCount()-1); out.removePage(out.getPageCount()-1); out.insertPage(0, last);
const merged = await out.save(); fs.mkdirSync('out',{recursive:true}); fs.writeFileSync('out/merged.pdf', merged);
const chk = await PDFDocument.load(merged);
const ms = Math.round(performance.now()-t0);
const res = { tool:'pdf-lib', pages: chk.getPageCount(), bytes: merged.length, ms, network:'无', pass: chk.getPageCount()===5 && ms<30000 };
fs.writeFileSync('t3_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
