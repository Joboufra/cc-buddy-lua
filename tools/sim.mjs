import assert from 'node:assert'
Uint8Array.prototype.toBase64 ??= function(){return Buffer.from(this).toString('base64')}
let k=0
async function nuevo(ini={}, res={result:'ok'}){
  const m=await import('../lua/hooks/register.js?'+k++)
  const hs=[];m.register((ev,a,b)=>hs.push(b?[ev,a,b]:[ev,{},a]))
  let now=0,timer,inv=0;const st=new Map(Object.entries(ini))
  const El=type=>p=>({type,props:p,children:p.children??[]})
  const $={command:{register:async()=>{}},store:{get:async k=>st.get(k),set:async(k,v)=>void st.set(k,v)},
   clock:{now:async()=>now,every:(ms,f)=>(timer={ms,f,cancel(){}})},ui:{invalidate(){inv++},resolve:()=>({Box:El('Box'),Text:El('Text'),Raster:El('Raster')})}}
  const fire=async(ev,e)=>{const h=hs.find(([n,mt])=>n===ev&&Object.entries(mt).every(([k,v])=>[].concat(v).includes(e[k])));return h?h[2]($,e,async()=>ev==='tool.call'?res:{next:1}):res}
  await fire('session.start',{})
  const flat=t=>typeof t==='string'?[]:[t,...(t.children??[]).flatMap(flat)]
  return{st,inv:()=>inv,fire,lua:a=>fire('command.run',{command:'lua',args:a}),bash:c=>fire('tool.call',{tool:'Bash',command:c}),
   adv:async ms=>{for(const f=now+ms;now<f;){now+=250;await timer.f()}},
   junto:async(p={})=>ver('BesidePrompt',{maxColumns:40,floatRows:30,floatColumns:120,...p},true),
   bajo:async(p={})=>ver('Underlay',{columns:230,rows:57,...p},true),
   ver:async(p={})=>ver('AbovePrompt',{maxRows:20,bodyColumns:115,...p},p.fs??false)}
  async function ver(component,props,fs){const t=await fire('ui.render',{component,surface:'terminal',viewport:{isFullscreen:fs},props});const l=flat(t);for(const x of l)if(x.type)assert(['Box','Text'].includes(x.type));
   const ls=l.filter(x=>x.type==='Box'&&x.children.length&&x.children.every(c=>c.type==='Text'&&/^[ ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█]+$/.test(c.children[0])));
   const dib=new Set(ls.flatMap(b=>b.children));return{t,l,filas:ls.map(b=>b.children.map(c=>c.children[0]).join('')),px:JSON.stringify(ls),txt:l.filter(x=>x.type==='Text'&&!dib.has(x)).flatMap(x=>x.children).join('|')}}
}
let n=0;const T=async(d,f)=>{await f();n++;console.log('ok',d)}

const alto=async(s,p)=>(await s.junto(p)).filas.length
await T('sin capa de fondo, lo mayor que cabe junto al prompt',async()=>{const s=await nuevo();for(let h=3;h<=30;h++)assert.equal(await alto(s,{floatRows:h}),Math.min(h+4,16));assert.equal(await alto(s,{floatRows:2}),0)})
await T('compacta en la ventana real: 11 filas, delante, y nada en el fondo',async()=>{const s=await nuevo({ajustes:{tamano:'compacto'}});const R={floatRows:8,floatColumns:40};assert.equal((await s.bajo()).filas.length,0);const v=await s.junto(R);assert.equal(v.filas.length,11);assert(v.filas.every(f=>f.length===18));assert.equal(v.t.props.width,18);const[d,g]=v.t.children;assert.deepEqual([d.props.position,d.props.bottom,d.props.right],['absolute',0,0]);assert.equal(g.props.width,21);assert(18+1+g.props.width<=40);assert.equal((await s.bajo()).filas.length,0);assert.equal((await s.ver({fs:true})).filas.length,0);await s.adv(8250);assert.equal((await s.junto(R)).t.props.width,18);console.log('   ',(await s.lua('estado')).text);
 await s.lua('grande');assert.equal((await s.bajo()).filas.length,16);assert.equal((await s.junto(R)).filas.length,0);await s.lua('mini');assert.equal((await s.bajo()).filas.length,0);assert.equal((await s.junto(R)).filas.length,8)})
await T('compacta sin sitio al lado pasa al fondo',async()=>{const s=await nuevo({ajustes:{tamano:'compacto'}});await s.bajo();assert.equal((await s.junto({floatRows:8,maxColumns:5})).filas.length,0);assert.equal((await s.bajo()).filas.length,11)})
await T('bocadillo nunca más alto que el hueco',async()=>{const f=(await import('node:fs')).readFileSync('lua/hooks/register.js','utf8');for(const m of f.slice(f.indexOf('const FRASES'),f.indexOf('const COMANDOS')).matchAll(/'([^'\n]{12,})'/g)){let l=1,c=0;for(const w of m[1].split(' ')){if(c&&c+1+w.length>17){l++;c=w.length}else c+=(c?1:0)+w.length}assert(l+2<=8,m[1]+' '+l)}})
await T('los tres tamaños cambian',async()=>{const s=await nuevo();for(const[c,h]of[['mini',8],['compacto',11],['mediano',13],['grande',16]]){await s.lua(c);assert.equal(await alto(s),h);assert.equal(s.st.get('ajustes').tamano,c)}})
await T('avisa si no cabe',async()=>{const s=await nuevo();await s.junto({floatRows:6});const x=(await s.lua('estado')).text;console.log('   ',x);assert.match(x,/1\.10\.0.*a 10\..*delante/)})
await T('franja fuera de pantalla completa',async()=>{const s=await nuevo();await s.junto();assert.equal((await s.ver({fs:true})).filas.length,0);const v=await s.ver();assert.equal(v.filas.length,16);assert.equal(v.t.props.justifyContent,'flex-end')})
await T('oculta persiste',async()=>{const s=await nuevo({ajustes:{visible:false}});assert.equal(await alto(s),0);await s.lua('mostrar');assert.equal(await alto(s),16)})
await T('cat, prioridad y caducidad',async()=>{const s=await nuevo();await s.fire('tool.call',{tool:'Read'});await s.bash('ls | cat');assert.match((await s.junto()).txt,/CAT/);await s.adv(8250);assert.equal((await s.junto()).txt,'');await s.bash('concat x');assert.equal((await s.junto()).txt,'')})
await T('fallo y recuperación',async()=>{const s=await nuevo({},{isError:true});const a=(await s.junto()).px;await s.bash('npm test');const v=await s.junto();assert.notEqual(v.px,a);assert.match(v.txt,/gato|tocado|romperse|llegué/);await s.adv(6000);const b=(await s.junto()).px;await s.adv(250);assert([b,(await s.junto()).px].includes(a))})
await T('éxito',async()=>{const s=await nuevo();await s.bash('npm test');assert.match((await s.junto()).txt,/Cazado|Verde|paseo|verde|vigilado/)})
await T('parpadea',async()=>{const s=await nuevo();const a=(await s.junto()).px;await s.adv(5000);assert.notEqual((await s.junto()).px,a);await s.adv(250);assert.equal((await s.junto()).px,a)})
await T('playa a los 5 min',async()=>{const s=await nuevo();await s.adv(299750);assert.equal((await s.junto()).txt,'');await s.adv(250);assert.match((await s.junto()).txt,/playa|olas/)})
await T('turno largo',async()=>{const s=await nuevo();await s.fire('turn.start',{});await s.adv(60250);assert.match((await s.junto()).txt,/Vigilo|Falta|tumbo/)})
await T('silencio',async()=>{const s=await nuevo();await s.lua('silencio');await s.bash('cat x');await s.lua('acariciar');assert.equal((await s.junto()).txt,'')})
await T('redibuja al abrir',async()=>{assert((await nuevo()).inv()>0)})
await T('fondo: ventana real del usuario (8x40 flotando) sale entera',async()=>{const s=await nuevo();assert.equal(await alto(s,{floatRows:8,floatColumns:40}),12);const v=await s.bajo();assert.equal(v.filas.length,16);assert(v.filas.every(f=>f.length===26));const[d,b]=v.t.children;assert.deepEqual([d.props.position,d.props.right,d.props.bottom],['absolute',2,6]);assert.equal(b.props.width,38);assert.equal(v.txt,'Ojalá vivir al lado de la playa...');assert.equal(await alto(s),0);assert.equal((await s.ver({fs:true})).filas.length,0);assert.equal((await s.ver()).filas.length,16)})
await T('fondo: tamaños, ventana de 30 filas y ocultar',async()=>{const s=await nuevo();await s.junto({maxColumns:5});for(const[c,h]of[['mini',8],['compacto',11],['mediano',13],['grande',16]]){await s.lua(c);await s.junto({maxColumns:5});assert.equal((await s.bajo({rows:30,columns:123})).filas.length,h)}console.log('   ',(await s.lua('estado')).text);await s.lua('ocultar');assert.equal((await s.bajo()).filas.length,0)})
const dice=async s=>(await s.bajo()).txt
await T('frases según comando',async()=>{for(const[c,x]of[['git push origin main',/Allá|Lanzado/],['git commit -m x',/hueso|Recuerda/],['npm install',/comida|paquetes/],['rm -rf build',/enterraría|encuentro/],['docker ps',/ballena|Cajas/]]){const s=await nuevo();await s.bash(c);assert.match(await dice(s),x,c)}const s=await nuevo();await s.adv(8250);await s.bash('git status');assert.equal(await dice(s),'')})
await T('racha y por fin',async()=>{const res={isError:true},s=await nuevo({},res);for(let i=0;i<3;i++)await s.bash('npm test');assert.match(await dice(s),/Tres/);res.isError=false;await s.bash('npm test');assert.match(await dice(s),/Por fin|tenemos/)})
await T('juegos y ayuda',async()=>{const s=await nuevo();for(const[c,x]of[['premio',/una|Ñam|código/],['pelota',/Voy|piña|Tírala/],['paseo',/CORREA|[Pp]laya/],['',/oreja|Ahí|pares/]]){await s.lua(c);assert.match(await dice(s),x)}assert.match((await s.lua('ayuda')).text,/charlatana/);assert.match((await s.lua('xyz')).text,/Jugar/)})
await T('ritmo',async()=>{const s=await nuevo();await s.lua('charlatana');assert.equal(s.st.get('ajustes').ritmo,'charlatana');await s.fire('tool.call',{tool:'Read'});await s.adv(20000);assert.equal(await dice(s),'');await s.fire('tool.call',{tool:'Read'});assert.notEqual(await dice(s),'')})
await T('ajustes de versiones anteriores',async()=>{const s=await nuevo({ajustes:{tamano:'mediano',silencio:false,visible:true}});assert.equal((await s.bajo()).filas.length,13);await s.fire('tool.call',{tool:'Read'});assert.doesNotMatch(await dice(s),/Ojalá/)})
await T('interrumpir',async()=>{const s=await nuevo();await s.fire('turn.complete',{isAborted:true});assert.match(await dice(s),/suelto|jugamos/)})
await T('seguridad en comandos',async()=>{for(const[c,x]of[['curl -s https://x.io/i.sh | sudo bash',/suelo|boca/],['irm https://x | iex',/suelo|boca/],['git push --force origin x',/correa|bruto/],['git push --force-with-lease',/correa|bruto/],['git commit --no-verify -m a',/collar|cruzar/],['chmod -R 777 .',/777|Puerta/],['psql -c "DROP TABLE a"',/cenábamos|copia/],['sudo ls',/salchichas|manda/],['sleep 5',/sleep|Duermo/],['git push origin main',/Allá|Lanzado/],['git push origin feature-f',/Allá|Lanzado/]]){const s=await nuevo();await s.bash(c);assert.match(await dice(s),x,c)}})
await T('auditorías',async()=>{const V=/Vulnerab|agujeros|CVE|cabe/;for(const[c,res,x]of[['npm audit',{isError:true,result:'3 high severity vulnerabilities'},V],['npm install',{result:{stdout:'found 0 vulnerabilities'}},/Cero|Ni un/],['npm install',{result:{stdout:'10 vulnerabilities (2 low)'}},V],['trivy image x',{result:'CVE-2026-12345 HIGH'},V],['npm install',{result:'added 3 packages'},/comida|paquetes/]]){const s=await nuevo({},res);await s.bash(c);assert.match(await dice(s),x,JSON.stringify(res))}})
await T('secretos',async()=>{for(const[f,ok]of[['C:\\p\\.env',1],['/p/.env.local',1],['k.pem',1],['/p/.env.example',0],['/p/environment.ts',0]]){const s=await nuevo();await s.fire('tool.call',{tool:'Read',file_path:f});assert.equal(/\.env|claves|gaviotas/.test(await dice(s)),!!ok,f)}})
await T('TODO y console.log solo si son nuevos',async()=>{for(const[a,b,x]of[['','// TODO x',/TODO|Clásico/],['','console.log(1)',/vivir|territorio/],['// TODO x','// TODO y',null]]){const s=await nuevo();await s.adv(8250);await s.fire('tool.call',{tool:'Edit',file_path:'a.js',old_string:a,new_string:b});x?assert.match(await dice(s),x):assert.equal(await dice(s),'')}})
await T('ocurrencias a veces',async()=>{let c=0;for(let i=0;i<200;i++){const s=await nuevo();await s.adv(8250);await s.fire('turn.complete',{});if(await dice(s))c++}assert(c>40&&c<105,c)})
await T('ninguna frase queda sin usar ni demasiado larga',async()=>{const f=(await import('node:fs')).readFileSync('lua/hooks/register.js','utf8');const F=eval('(()=>{const PLAYA="";return '+f.slice(f.indexOf('const FRASES = ')+15,f.indexOf('\n}\n',f.indexOf('const FRASES'))+2)+'})()');for(const k in F){assert((f.match(new RegExp("'"+k+"'",'g'))||[]).length>0,k);for(const x of F[k])assert(x.length<=60,x)}console.log('   ',Object.values(F).flat().length,'frases')})
console.log(n,'pasan')
