import store from 'app-store-scraper';
import fs from 'node:fs';
const s = store.default||store;
const fns = Object.keys(s).filter(k=>typeof s[k]==='function');
const res = { tool:'app-store-scraper', functions: fns, hasReviews: fns.includes('reviews'), sortKeys: s.sort?Object.keys(s.sort):[], network:'未发请求（受限）', status:'实测受限', pass: fns.includes('reviews') };
fs.writeFileSync('t2_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
