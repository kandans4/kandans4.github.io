import fs from 'node:fs/promises';
import path from 'node:path';
const origin='https://kandansaheba.me';
const pages=['index','projects','pam','abstraction-and-concreteness','performance-and-the-spectacle','mass-communication'];
const out='site';
await fs.mkdir(out,{recursive:true});
const assets=new Set(['style.css','theme.js','tour.js','gallery.css','gallery.js','Kandan-Saheba-Resume.pdf']);
for(const name of pages){
 const response=await fetch(origin+'/'+(name==='index'?'':name+'.html'));if(!response.ok)throw new Error('Cannot export '+name);
 let html=await response.text();
 const gallery=JSON.parse(html.match(/<script id="portfolio-gallery" type="application\/json">([\s\S]*?)<\/script>/)?.[1]||'[]');
 for(const image of gallery)assets.add('media/'+image.key.split('/').pop());
 html=html.replace(/<a\b[^>]*class="owner-edit-link"[^>]*>[\s\S]*?<\/a>/g,'').replace(/<script src="\/inline-editor.js"><\/script>/g,'').replace(/ data-field="[^"]*"/g,'');
 html=html.replace(/(src|href)="(?![a-z]+:|\/|#)([^"]+)"/g,'$1="/$2"');
 const canonical=origin+(name==='index'?'/':'/'+name+'/');
 html=html.replace('</head>',`<link rel="canonical" href="${canonical}"><meta property="og:site_name" content="Kandan Saheba"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website">${name==='index'?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'Kandan Saheba',alternateName:'Kandan Saheba Portfolio',url:origin+'/'})+'</script>':''}</head>`);
 await fs.writeFile(path.join(out,name+'.html'),html);
 if(name!=='index'){await fs.mkdir(path.join(out,name),{recursive:true});await fs.writeFile(path.join(out,name,'index.html'),html);}
}
for(const asset of assets){const response=await fetch(origin+'/'+asset);if(!response.ok)throw new Error('Missing asset '+asset);const target=path.join(out,asset);await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,Buffer.from(await response.arrayBuffer()));}
await fs.writeFile(path.join(out,'.nojekyll'),'');
await fs.writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await fs.writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(name=>'<url><loc>'+origin+(name==='index'?'/':'/'+name+'/')+'</loc></url>').join('')+'</urlset>');
await fs.writeFile(path.join(out,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found — Kandan Saheba</title><h1>Page not found</h1><p><a href="/">Return to my portfolio</a></p></html>');
console.log('Exported '+pages.length+' published pages and '+assets.size+' assets. Private drafts and server code were not exported.');
