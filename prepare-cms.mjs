import fs from 'node:fs/promises';
await fs.mkdir('templates',{recursive:true});await fs.mkdir('content',{recursive:true});await fs.mkdir('public',{recursive:true});
const names={index:'Home',projects:'Projects',pam:'PAM','abstraction-and-concreteness':'Writing · Abstraction and Concreteness','performance-and-the-spectacle':'Writing · Performance and the Spectacle','mass-communication':'Writing · Mass Communication'};
const decode=s=>s.replace(/<br\s*\/?>/g,'\n').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ');
const config={media:{input:'public/media',output:'/media',extensions:['png','jpg','jpeg','webp','pdf']},content:[]};
for(const [name,label]of Object.entries(names)){
 let html=await fs.readFile('site/'+name+'.html','utf8'),index=0;const data={},fields=[];
 html=html.replace(/<(p|h1|h2|h3|h4|dt|dd|small|a|span|li)(\s[^>]*)?>((?:[^<]|<br\s*\/?>)*?)<\/\1>/g,(all,tag,attrs='',inner)=>{
  if(!inner.trim()||attrs.includes('theme-')||attrs.includes('class="skip"'))return all;
  const key='text_'+index++;const text=decode(inner);data[key]=text;fields.push({name:key,label:text.replace(/\s+/g,' ').slice(0,70),type:'text'});
  return `<${tag}${attrs}>{{${key}}}</${tag}>`;
 });
 await fs.writeFile('templates/'+name+'.html',html);await fs.writeFile('content/'+name+'.json',JSON.stringify(data,null,2)+'\n');
 config.content.push({name,label,type:'file',path:'content/'+name+'.json',format:'json',fields});
}
config.content.push({name:'pam-gallery',label:'PAM screenshots',type:'file',path:'content/gallery.json',format:'json',fields:[{name:'screenshots',label:'Screenshots',type:'object',list:true,fields:[{name:'image',label:'Screenshot',type:'image',required:true},{name:'title',label:'Tab title',type:'string',required:true},{name:'caption',label:'What this shows',type:'text'},{name:'alt',label:'Image description',type:'string'}]}]});
await fs.writeFile('.pages.yml',JSON.stringify(config,null,2)+'\n');
await fs.writeFile('content/gallery.json',JSON.stringify({screenshots:[]},null,2)+'\n');
for(const file of await fs.readdir('site',{withFileTypes:true})){if(file.isFile()&&!file.name.endsWith('.html')&&!['robots.txt','sitemap.xml','.nojekyll'].includes(file.name))await fs.copyFile('site/'+file.name,'public/'+file.name);if(file.name==='media')await fs.cp('site/media','public/media',{recursive:true});}
await fs.mkdir('public/media',{recursive:true});await fs.writeFile('public/media/.gitkeep','');
