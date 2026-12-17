import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import test from 'node:test';
const root=new URL('../dist/client/',import.meta.url);
const site='https://artishazy.com';
const sitemap=await readFile(new URL('sitemap.xml',root),'utf8');
const routes=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
const htmlFor=route=>readFile(new URL(route==='/'?'index.html':`${route.slice(1)}.html`,root),'utf8');
function tags(html,tag){return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`,'g'))].map(match=>Object.fromEntries([...match[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map(attr=>[attr[1],attr[2]])))}
test('shared page URLs ending in a slash have the same content',async()=>{
 for(const route of routes.filter(route=>route!=='/')){
  const alias=await readFile(new URL(`${route.slice(1)}/index.html`,root),'utf8');
  assert.equal(alias,await htmlFor(route),route);
 }
});
test('published routes have a unique heading, canonical URL and share image',async()=>{
 for(const route of routes){
  const html=await htmlFor(route);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,route);
  const canonical=tags(html,'link').find(tag=>tag.rel==='canonical')?.href;
  assert.equal(new URL(canonical).pathname,route,`canonical: ${route}`);
  const og=tags(html,'meta').find(tag=>tag.property==='og:image')?.content;
  assert.ok(og,`share image: ${route}`);
  await access(new URL(new URL(og).pathname.slice(1),root));
 }
});
test('internal links, PDF downloads and original image files exist in the export',async()=>{
 const checked=new Set();
 for(const route of routes){
  const html=await htmlFor(route);
  assert.ok(!html.includes('/optimized/'),`optimized image on ${route}`);
  assert.ok(!html.includes('УВЕЛИЧИТЬ'),`zoom control on ${route}`);
  if(route.startsWith('/work/'))assert.ok(!html.includes('ОБСУДИТЬ ПРОЕКТ'),`project discussion CTA on ${route}`);
  const refs=[...tags(html,'a').map(tag=>tag.href),...tags(html,'img').map(tag=>tag.src)].filter(Boolean);
  for(const ref of refs){
   const url=new URL(ref,site+route);
   if(url.origin!==site||checked.has(url.pathname))continue;
   checked.add(url.pathname);
   const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
   try{await access(new URL(path,root))}catch{await access(new URL(`${path}.html`,root))}
  }
 }
 assert.ok(checked.size>100,'Expected route, PDF and image coverage');
});
test('homepage retains portfolio projects and shows ArtStation work in the art gallery',async()=>{
 const html=await htmlFor('/');
 const art=html.match(/<div class="art-expand-row">([\s\S]*?)<\/section>/)?.[1];
 assert.ok(art);
 const links=tags(art,'a').filter(tag=>tag.class==='art-expand-card').map(tag=>tag.href);
 assert.equal(new Set(links).size,16);
 assert.ok(links.every(href=>href.startsWith('https://www.artstation.com/artwork/')));
 for(const path of ['/work/rankings','/work/rankings-builder','/work/colorist','/graphic/wave-identity'])assert.ok(html.includes(`href="${path}"`),path);
 for(const path of ['/work/dreamy','/work/landings'])assert.ok(!html.includes(`href="${path}"`),path);
 assert.ok(html.includes('https://t.me/art_is_hazy'));
});

test('internal section links point to an existing element in the static export',async()=>{
 const pages=new Map();
 for(const route of [...routes,'/404','/v2']) pages.set(route,await htmlFor(route));
 for(const [route,html] of pages){
  for(const {href} of tags(html,'a')){
   if(!href)continue;
   const url=new URL(href,site+route);
   if(url.origin!==site||!url.hash)continue;
   const target=url.pathname.replace(/\/$/,'')||'/';
   const destination=pages.get(target)??await htmlFor(target);
   const id=decodeURIComponent(url.hash.slice(1));
   assert.ok(destination.includes(` id="${id}"`),`${route} links to missing section ${href}`);
  }
 }
});
