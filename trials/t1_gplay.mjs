import gplay from 'google-play-scraper';
import fs from 'node:fs';
// 只验证安装与 API 形状；不对 Google Play 发请求（未获授权批量抓取第三方站点，遵守限速/robots 规则）
const fns = Object.keys(gplay.default||gplay).filter(k=>typeof (gplay.default||gplay)[k]==='function');
const sort = (gplay.default||gplay).sort;
const res = { tool:'google-play-scraper', functions: fns, hasReviews: fns.includes('reviews'), sortKeys: sort?Object.keys(sort):[], network:'未发请求（受限）', status:'实测受限', pass: fns.includes('reviews') };
fs.writeFileSync('t1_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
