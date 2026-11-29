// Extracteur de texte PDF à exécuter DANS la page Moodle (même origine, l'utilisateur déjà connecté).
// Aucune bibliothèque distante : décompression native (DecompressionStream) + lecture des opérateurs de texte.
// Usage dans la console de la page Moodle : const t = await pdfText('/pluginfile.php/.../CM1.pdf');
// Limites : formules en images ou polices mathématiques illisibles, PDF scannés, objets compressés (ObjStm).
async function inflate(b){const ds=new DecompressionStream('deflate');const w=ds.writable.getWriter(),rd=ds.readable.getReader(),ch=[];
 const pr=(async()=>{try{for(;;){const{value,done}=await rd.read();if(done)break;ch.push(value)}}catch(e){}})();
 w.write(b).catch(()=>{});w.close().catch(()=>{});await Promise.race([pr,new Promise(r=>setTimeout(r,1500))]);
 let n=0;ch.forEach(c=>n+=c.length);const o=new Uint8Array(n);let p=0;ch.forEach(c=>{o.set(c,p);p+=c.length});return o}
const lat=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return s};
// Polices TrueType en encodage Identity-H classées dans l'ordre standard Mac (fréquent dans les PDF exportés de PowerPoint/Word).
const HI="ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄¤‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔ ÒÚÛÙı";
const mac=g=>g>=3&&g<=97?String.fromCharCode(g+29):(g>=98&&g<98+HI.length?HI[g-98]:'');
const dec=s=>{if(s.length%2===0&&s.length){for(let i=0;i<s.length;i+=2)if(s.charCodeAt(i))return s;let o='';for(let i=1;i<s.length;i+=2)o+=mac(s.charCodeAt(i));return o}return s};
const unesc=s=>s.replace(/\\([nrtbf()\\]|[0-7]{1,3})/g,(m,c)=>/^[0-7]+$/.test(c)?String.fromCharCode(parseInt(c,8)):({n:'\n',r:'',t:' ',b:'',f:''}[c]??c));
function ext(c){let out='',arr=null,last=[];const re=/\((?:\\.|[^\\)])*\)|<[0-9A-Fa-f\s]*>|\[|\]|-?\d*\.?\d+|\/[^\s\/\[\]()<>]+|[A-Za-z'"*]+/g;let m;
 while((m=re.exec(c))){const t=m[0];let s=null;
  if(t[0]==='(')s=dec(unesc(t.slice(1,-1)));else if(t[0]==='<'&&t[1]!=='<'){const h=t.slice(1,-1).replace(/\s/g,'');s='';for(let i=0;i<h.length;i+=2)s+=String.fromCharCode(parseInt(h.substr(i,2),16));s=dec(s)}
  if(s!==null){arr?arr.push(s):last.push(s);continue}
  if(t==='[')arr=[];else if(t===']'){last.push(arr?arr.join(''):'');arr=null}
  else if(/^-?\d*\.?\d+$/.test(t)){if(arr&&parseFloat(t)<-200)arr.push(' ')}
  else if(['Tj','TJ',"'",'"'].includes(t)){out+=last.join('');last=[]}else if(['Td','TD','T*','Tm'].includes(t))out+=' ';else if(t==='ET'){out+='\n';last=[]}}
 return out}
async function pdfText(url){const buf=new Uint8Array(await(await fetch(url)).arrayBuffer()),txt=lat(buf),re=/(\d+) 0 obj([\s\S]*?)stream\r?\n/g,pages=[];let m;
 while((m=re.exec(txt))){const st=m.index+m[0].length,en=txt.indexOf('endstream',st);if(en<0)break;const d=m[2];re.lastIndex=en;
  if(/Length1|Subtype\s*\/Image/.test(d))continue;let data=buf.subarray(st,en);if(/FlateDecode/.test(d))data=await inflate(data);const c=lat(data);
  if(/BT[\s\S]*ET/.test(c))pages.push(ext(c).replace(/[^\S\n]+/g,' ').replace(/\n\s*\n+/g,'\n'))}
 return pages.join('\n--- page ---\n')}
// Afficher le texte pour le lire avec un outil de lecture de page (les sorties JavaScript longues sont tronquées) :
function showText(title,text){document.body.innerHTML='';const a=document.createElement('article'),p=document.createElement('pre');p.textContent='### '+title+'\n'+text;a.appendChild(p);document.body.appendChild(a);}
