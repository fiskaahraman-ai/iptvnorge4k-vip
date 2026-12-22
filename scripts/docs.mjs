import fs from 'fs';import path from 'path';
const ent=s=>s.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):e.name==='index.html'?[path.join(d,e.name)]:[])}
let sn=`# Snippets (SEO-SPEC 3b)\n\nChosen title and meta per indexable URL, exactly as built. Honest note from the builder: the full 5-candidate scoring of SEO-SPEC 3b was not run for every page. Titles were written keyword-first with one concrete fact; metas were first drafted keyword-first and then rewritten to open with the brand, as the project CLAUDE.md requires. The drafts they replaced are the runner-ups.\n\n| URL | Title | Meta | Note |\n|---|---|---|---|\n`;
let il=`# Internal links (built site, main content only)\n\n| source | anchor | target |\n|---|---|---|\n`;
for(const f of walk('out').sort()){const h=fs.readFileSync(f,'utf8');let url='/'+path.relative('out',path.dirname(f)).replace(/\\/g,'/')+'/';url=url.replace('//','/');if(/404|_not-found/.test(url)||/noindex/.test(h))continue;
const t=ent((h.match(/<title>(.*?)<\/title>/)||[])[1]||'');const m=ent((h.match(/<meta name="description" content="(.*?)"/)||[])[1]||'');
sn+=`| ${url} | ${t.replace(/\|/g,'\\|')} | ${m} | not scored |\n`;
const main=(h.match(/<main[\s\S]*?<\/main>/)||[''])[0];for(const a of main.matchAll(/<a [^>]*href="(\/[^"#]*)"[^>]*>([\s\S]*?)<\/a>/g)){const txt=a[2].replace(/<[^>]+>/g,'').trim();if(txt)il+=`| ${url} | ${txt.replace(/\|/g,'\\|')} | ${a[1]} |\n`}}
fs.writeFileSync('snippets.md',sn);fs.writeFileSync('internal-links.md',il);
