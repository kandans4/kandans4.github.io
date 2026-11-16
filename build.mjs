import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const origin='https://kandansaheba.me';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\n/g,'<br>');
await fs.mkdir('dist',{recursive:true});await fs.cp('public','dist',{recursive:true});
const gallery=JSON.parse(await fs.readFile('content/gallery.json','utf8')).screenshots||[];
const images=gallery.map(g=>{assert.ok(/^\/media\/[\w./ -]+\.(png|jpg|jpeg|webp)$/i.test(g.image),'Screenshot must be an uploaded image');return{image:g.image,title:g.title||'',caption:g.caption||'',alt:g.alt||g.title||''};});
const files=(await fs.readdir('templates')).filter(f=>f.endsWith('.html'));
for(const file of files){let html=await fs.readFile('templates/'+file,'utf8');const data=JSON.parse(await fs.readFile('content/'+file.replace('.html','.json'),'utf8'));
 html=html.replace(/\{\{(text_\d+)\}\}/g,(_,key)=>{assert.equal(typeof data[key],'string','Missing field '+key);return escape(data[key]);});
 html=html.replace(/(<script id="portfolio-gallery" type="application\/json">)[\s\S]*?(<\/script>)/,(_,open,close)=>open+JSON.stringify(images).replace(/</g,'\\u003c')+close);
 html=html.replace('</footer>','<a href="https://app.pagescms.org" rel="nofollow" style="font:12px Arial;color:var(--c-777);align-self:flex-end">Edit site</a></footer>');
 assert.ok(!html.includes('/api/editor')&&!html.includes('/inline-editor.js'));
 await fs.writeFile('dist/'+file,html);if(file!=='index.html'){const slug=file.replace('.html','');await fs.mkdir('dist/'+slug,{recursive:true});await fs.writeFile('dist/'+slug+'/index.html',html);}
}
let js=await fs.readFile('dist/gallery.js','utf8');js=js.replace("'/media/'+item.key.split('/').pop()","item.image");await fs.writeFile('dist/gallery.js',js);
await fs.writeFile('dist/.nojekyll','');
await fs.writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await fs.writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+files.map(f=>'<url><loc>'+origin+(f==='index.html'?'/':'/'+f.replace('.html','')+'/')+'</loc></url>').join('')+'</urlset>');
await fs.copyFile('site/404.html','dist/404.html');
console.log('Built and checked '+files.length+' static pages and '+images.length+' screenshots.');
