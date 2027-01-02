{
const $=id=>document.getElementById(id), R=Math.PI/180;
const LANG=document.documentElement.lang||'es',tx=(es,en)=>LANG==='es'?es:LANG==='en'?en:((window.I18N&&I18N[LANG]&&I18N[LANG][en])??en),
  LOC={es:'es-ES',en:'en-GB',it:'it-IT',de:'de-DE',fr:'fr-FR',nl:'nl-NL',sv:'sv-SE',no:'nb-NO',fi:'fi-FI',ru:'ru-RU',zh:'zh-CN'}[LANG]||'en-GB';
const CFG=document.body.dataset;
const SW='https://services.swpc.noaa.gov/';
const API='/api/';
let ptLabel=null,space=null, pt=null, wx=null, grid=null, selH=0, map, layer, mk;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pct=x=>Math.round(x*100)+' %';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg=t=>$('msg').textContent=t;

// ---------- parseo de Google Maps ----------
function parsePoint(s){
  s=decodeURIComponent(s.trim());
  let m=s.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/)||s.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/)||
        s.match(/[?&](?:q|query|ll|center|destination)=(-?\d+\.?\d*),\s*(-?\d+\.?\d*)/)||
        s.match(/^\s*(-?\d+\.?\d*)\s*[,; ]\s*(-?\d+\.?\d*)\s*$/);
  if(m){const la=+m[1],lo=+m[2];if(Math.abs(la)<=90&&Math.abs(lo)<=180)return{lat:la,lon:lo};}
  m=s.match(/(\d+)°\s*(\d+)'\s*([\d.]+)"?\s*([NS])\W+(\d+)°\s*(\d+)'\s*([\d.]+)"?\s*([EWO])/i);
  if(m){const d=(a,b,c,h)=>(+a+b/60+c/3600)*(/[SWO]/i.test(h)?-1:1);return{lat:d(m[1],m[2],m[3],m[4]),lon:d(m[5],m[6],m[7],m[8])};}
  return null;
}
async function geocode(name){const g=await getJ(API+'geocode?q='+encodeURIComponent(name)+'&lang='+LANG);return g.found?g:null;}

// ---------- astronomía ----------
const M=window.AuroraModel,{sunEl,dark,moonIllum,magLat,effCloud,clearOf,consensus}=M;

// ---------- NOAA ----------
const rows=j=>Array.isArray(j)&&Array.isArray(j[0])?j.slice(1).map(r=>Object.fromEntries(j[0].map((k,i)=>[k,r[i]]))):j;
const tt=s=>{s=String(s).replace(' ','T');return Date.parse(/Z|[+-]\d\d:?\d\d$/.test(s)?s:s+'Z');};
async function getJ(u){const r=await fetch(u,{cache:'no-store'});if(!r.ok){let why='';try{const e=await r.json();why=e.error||e.reason||'';}catch(e){}const er=new Error('HTTP '+r.status+(why?': '+why:''));er.status=r.status;throw er;}return r.json();}
async function loadSpace(){
  // el servidor junta NOAA y GFZ y lo guarda unos minutos para todo el mundo
  const j=await getJ(API+'space');
  spaceRaw={...j,ov:(j.ov||[]).filter(x=>x[2]>0)};
  if(j.ov)j.ov=M.ovGrid(j.ov);
  return j;
}
const kpAt=t=>M.kpAt(space,t),ovEff=(lat,lon)=>M.ovEff(space,lat,lon),pAurora=(lat,lon,t,h)=>M.pAurora(space||{},lat,lon,t,h);

// ---------- tiempo ----------
const cacheGet=k=>{try{const o=JSON.parse(localStorage.getItem(k));return o&&Date.now()-o.ts<20*6e4?o.d:null;}catch(e){return null;}};
const cacheSet=(k,d)=>{try{localStorage.setItem(k,JSON.stringify({ts:Date.now(),d}));}catch(e){}};
// nubes del punto: MET Norway (yr.no) en todo el mundo y, en los países nórdicos, también la previsión MEPS
// y la nubosidad observada del FMI. El servidor lo guarda 20 minutos y lo comparte entre usuarios.
async function loadWx(p){
  const j=await getJ(API+'point?lat='+p.lat.toFixed(2)+'&lon='+p.lon.toFixed(2));
  const ok=(j.models||[]).filter(m=>m.t&&m.t.some(v=>v!=null));
  if(!ok.length)throw new Error('sin modelos');
  const master=ok[0];
  const t0=Math.floor(Date.now()/36e5)*3600-3*3600,time=master.time.filter(x=>x>=t0);
  const models=ok.map(m=>{const ix=new Map(m.time.map((x,i)=>[x,i]));const pick=a=>time.map(x=>{const i=ix.get(x);return a&&i!=null?a[i]:null;});
    return{n:m.n,t:pick(m.t),l:pick(m.l),m:pick(m.m),h:pick(m.h),ta:m.ta?pick(m.ta):null,ws:m.ws?pick(m.ws):null,t0:m.time[0],t1:m.time[m.time.length-1]};});
  return{hourly:{time},models,tried:j.nordic?2:1,errs:j.errs,obs:j.obs,tz:j.tz||null,upd:master.upd||null,got:Date.now()};
}
// ---------- rejilla del mapa de calor ----------
// El mundo se divide en teselas fijas de 5×5 puntos. Quien mire la misma zona usa la misma tesela,
// que el servidor guarda 1 hora: así 1000 personas en Laponia cuestan lo mismo que una.
let viewReq=0,viewTimer=null,heat=null,overlay=null,selT=null;
const wrap=x=>((x+540)%360)-180;
const STEPS=[4,2,1,.5,.25],TN=5,tiles=new Map();
function pickStep(b){
  const c=Math.cos(clamp(map.getCenter().lat,-80,80)*R),span=Math.max(b.getNorth()-b.getSouth(),(b.getEast()-b.getWest())*c),target=span/9;
  let best=STEPS[0];for(const s of STEPS)if(Math.abs(Math.log(s/target))<Math.abs(Math.log(best/target)))best=s;
  return best;
}
function getTile(s,i,j){
  const per=Math.round(360/(TN*s)),jj=((j%per)+per)%per,key=s+':'+i+':'+jj,old=tiles.get(key);
  if(old&&Date.now()-old.ts<20*6e4)return old.p;
  const c=cacheGet('t:'+key);
  const p=c?Promise.resolve(c):getJ(API+'tile?s='+s+'&i='+i+'&j='+jj).then(d=>{cacheSet('t:'+key,d);return d;});
  p.catch(()=>tiles.delete(key));
  tiles.set(key,{ts:Date.now(),p});return p;
}
async function loadView(){
  if(!map)return;
  const req=++viewReq,bd=map.getBounds();let s=pickStep(bd),a0,a1,b0,b1;
  for(;;){
    a0=Math.max(Math.ceil(-85/s),Math.floor(Math.max(-85,bd.getSouth())/s)-1);a1=Math.min(Math.floor(85/s),Math.ceil(Math.min(85,bd.getNorth())/s)+1);
    b0=Math.floor(bd.getWest()/s)-1;b1=Math.ceil(Math.min(bd.getEast(),bd.getWest()+359)/s)+1;
    const nt=(Math.floor(a1/TN)-Math.floor(a0/TN)+1)*(Math.floor(b1/TN)-Math.floor(b0/TN)+1);
    if(nt<=12||s===STEPS[0])break;s=STEPS[STEPS.indexOf(s)-1];
  }
  const need=new Map();
  for(let ti=Math.floor(a0/TN);ti<=Math.floor(a1/TN);ti++)for(let tj=Math.floor(b0/TN);tj<=Math.floor(b1/TN);tj++)need.set(ti+':'+tj,getTile(s,ti,tj));
  $('heatSt').textContent=tx('Calculando mapa…','Calculating map…');
  const keys=[...need.keys()],res=await Promise.allSettled([...need.values()]);
  if(req!==viewReq)return;
  const T=new Map();let fails=0,err='';
  keys.forEach((k,n)=>{if(res[n].status==='fulfilled')T.set(k,res[n].value);else{fails++;err=res[n].reason.status===429?tx('demasiadas consultas, prueba en un minuto','too many requests, try again in a minute'):(res[n].reason.message||tx('sin conexión','no connection'));}});
  const pts=[],E=[];
  for(let a=a0;a<=a1;a++)for(let c=b0;c<=b1;c++){
    pts.push({lat:a*s,lon:wrap(c*s)});
    const ti=Math.floor(a/TN),tj=Math.floor(c/TN),t=T.get(ti+':'+tj),e=t&&t.e[(a-ti*TN)*TN+(c-tj*TN)];
    E.push(e?{t0:t.t0,e}:null);
  }
  grid={N:a1-a0+1,M:b1-b0+1,s:a0*s,n:a1*s,w:b0*s,e:b1*s,pts,E,noClouds:fails===keys.length,partial:fails>0&&fails<keys.length,err};
  renderHeat(selT||Date.now());
}
function scheduleView(){clearTimeout(viewTimer);viewTimer=setTimeout(loadView,650);}
// nubes que tapan: bajas y medias cuentan enteras; solo se descuenta un poco si es nube alta sola
function modelClouds(i){
  const out=[];
  for(const M of wx.models){const t=M.t[i];if(t==null)continue;out.push({n:M.n,t,l:M.l[i],m:M.m[i],h:M.h[i],e:effCloud(t,M.l[i],M.m[i],M.h[i])});}
  return out;
}
// ---------- cálculo ----------
// fuentes esperadas a esa hora (ver triedAt en model.js)
const triedAt=i=>M.triedAt(wx.models.map(m=>({time:[m.t0,m.t1]})),wx.hourly.time[i],wx.tried);
function hourIdx(){const T=wx.hourly.time,now=Date.now()/1000;let i=0;while(i<T.length-1&&T[i+1]<=now)i++;return i;}
function probAt(i){
  const t=wx.hourly.time[i]*1000,mc=modelClouds(i),tr=triedAt(i);
  return{...M.prob(space||{},pt.lat,pt.lon,t,mc,tr,wx.obs),mc,tr};
}
function color(p){
  const st=[[0,[22,50,74]],[.15,[31,111,139]],[.3,[47,191,143]],[.45,[156,255,106]],[.6,[255,228,92]],[.8,[255,92,138]]];
  for(let k=1;k<st.length;k++)if(p<=st[k][0]){const[a,c1]=st[k-1],[b,c2]=st[k],f=(p-a)/(b-a);return'rgb('+c1.map((v,i)=>Math.round(v+(c2[i]-v)*f))+')';}
  return'rgb(255,92,138)';
}
// qué significa el número, en palabras: «en noches así se ve más o menos 1 de cada N»
function meaning(p){if(p<.03)return tx('En noches así casi nunca se ve.','On nights like this it is almost never seen.');const n=Math.round(1/p);
  if(n<=1)return tx('En noches así se ve casi siempre.','On nights like this it is seen almost every time.');
  return tx('En noches así se ve más o menos 1 de cada ','On nights like this you would see it about 1 in ')+n+tx(' veces.',' times.');}
// qué frena más (o qué hacer si todo acompaña), en una frase
function reason(r){const S=pt&&pt.lat<0;
  if(r.dk<.3)return tx('Todavía no es de noche: hace falta oscuridad.','It is not dark yet: you need darkness.');
  if(r.p>=.25)return S?tx('Sal a un sitio oscuro y mira al sur.','Head to a dark spot and look south.'):tx('Sal a un sitio oscuro y mira al norte.','Head to a dark spot and look north.');
  const f=[[r.clear,tx('Lo que más frena ahora: las nubes.','What holds it back most now: clouds.')],[r.a,tx('Lo que más frena ahora: hay poca actividad auroral aquí.','What holds it back most now: little aurora activity here.')],[r.dk,tx('Lo que más frena ahora: todavía no está oscuro del todo.','What holds it back most now: it is not fully dark yet.')],[1-(1-r.moon)*2,tx('Lo que más frena ahora: la luz de la Luna.','What holds it back most now: moonlight.')]];
  return f.sort((a,b)=>a[0]-b[0])[0][1];}
function verdict(p){return p>=.5?tx('Muy buenas opciones','Very good chances'):p>=.3?tx('Opciones razonables','Reasonable chances'):p>=.12?tx('Posible, con suerte','Possible, with luck'):p>=.03?tx('Poco probable','Unlikely'):tx('Prácticamente nula','Practically none');}
// Horas de la previsión en la hora del lugar (PTZ) cuando la sabemos (páginas de destino); si no, la del móvil.
let PTZ=null;
const tzo=o=>PTZ?Object.assign({timeZone:PTZ},o):o,
  fmtT=t=>new Date(t).toLocaleString(LOC,tzo({weekday:'short',hour:'2-digit',minute:'2-digit'})),
  hmP=t=>new Date(t).toLocaleTimeString(LOC,tzo({hour:'2-digit',minute:'2-digit'})),
  hmB=t=>new Date(t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'}),
  hrP=t=>{if(!PTZ)return new Date(t).getHours();try{return +new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:PTZ}).format(new Date(t))%24;}catch(e){return new Date(t).getHours();}},
  // ¿la hora del lugar es distinta de la del móvil?
  tzDiff=t=>!!PTZ&&hmP(t)!==hmB(t),
  hmTz=(t,tz)=>{try{return new Date(t).toLocaleTimeString(LOC,tz?{hour:'2-digit',minute:'2-digit',timeZone:tz}:{hour:'2-digit',minute:'2-digit'});}catch(e){return hmB(t);}};

let dialI0=0,dialN=36,YT='';
function drawDial(i0,N,r){const d=$('dial');if(!d)return;dialI0=i0;dialN=N;
  const C=150,R=118,r0=86,P=[];let best=i0;for(let i=i0;i<i0+N;i++){const q=probAt(i);P.push(q);if(q.p>P[best-i0].p)best=i;}
  const pt_=(a,rr)=>(C+rr*Math.sin(a)).toFixed(1)+','+(C-rr*Math.cos(a)).toFixed(1);let s='';
  P.forEach((q,k)=>{const i=i0+k,sel=i===selH,R2=sel?R+9:R,a0=k/N*2*Math.PI+.02,a1=(k+1)/N*2*Math.PI-.02,c=q.dk===0?null:solid(q.p);
    s+='<path d="M'+pt_(a0,R2)+' A'+R2+','+R2+' 0 0 1 '+pt_(a1,R2)+' L'+pt_(a1,r0)+' A'+r0+','+r0+' 0 0 0 '+pt_(a0,r0)+'Z" fill="'+(c||'var(--track)')+'"'+(sel?' stroke="var(--ink)" stroke-width="2.5"':'')+(q.dk===0?' opacity=".55"':'')+'/>';
    const hr=hrP(q.t);if(hr%6===0&&k>1&&k<N-2){const am=(k+.5)/N*2*Math.PI,lb=hr===0?new Date(q.t).toLocaleDateString(LOC,tzo({weekday:'short'})):String(hr).padStart(2,'0')+'h';s+='<text x="'+(C+(R+22)*Math.sin(am)).toFixed(1)+'" y="'+(C-(R+22)*Math.cos(am)+4).toFixed(1)+'" class="dl'+(hr===0?' dday':'')+'">'+esc(lb)+'</text>';}
    if(i===best&&q.p>=.03){const am=(k+.5)/N*2*Math.PI;s+='<text x="'+(C+(r0-14)*Math.sin(am)).toFixed(1)+'" y="'+(C-(r0-14)*Math.cos(am)+5).toFixed(1)+'" class="dstar">★</text>';}});
  s+='<circle cx="'+C+'" cy="'+(C-R-12)+'" r="4" fill="var(--ink)"/>';
  const b=P[best-i0],dh=selH-i0,tm=hmP(r.t),wd=new Date(r.t).toLocaleDateString(LOC,tzo({weekday:'short'}));
  s+='<text x="'+C+'" y="'+(C-30)+'" class="dsm">'+esc(dh===0?tx('ahora','now'):wd+' · +'+dh+' h')+'</text>';
  s+='<text x="'+C+'" y="'+(C+6)+'" class="dbig">'+esc(tm)+'</text>';
  {const kd=kpAt(r.t);s+='<text x="'+C+'" y="'+(C+32)+'" class="dpct"><tspan fill="'+(solid(r.p)||'var(--mute)')+'">'+pct(r.p)+'</tspan>'+(kd==null?'':'<tspan class="dkp" fill="var(--mute)"> · Kp '+esc(kd.toLocaleString(LOC,{maximumFractionDigits:1}))+'</tspan>')+'</text>';}
  if(b.p>=.03)s+='<text x="'+C+'" y="'+(C+54)+'" class="dsm">★ '+esc(new Date(b.t).toLocaleDateString(LOC,tzo({weekday:'short'}))+' '+hmP(b.t))+' · '+pct(b.p)+'</text>';
  d.innerHTML=s;d.setAttribute('aria-valuetext',fmtT(r.t)+' · '+pct(r.p));}
function render(){
  if(!wx||!pt)return;
  const i0=hourIdx(),N=Math.min(36,wx.hourly.time.length-i0);
  if(selH<i0||selH>=i0+N)selH=i0;
  const r=probAt(selH);
  YT=!PTZ&&Math.abs(Math.round(pt.lon/15)+new Date().getTimezoneOffset()/60)>=2?' '+tx('(tu hora)','(your time)'):'';
  $('big').textContent=pct(r.p);{const bw=$('bigW');if(bw){if(!bw.dataset.n)bw.dataset.n=bw.textContent;bw.textContent=selH===i0?bw.dataset.n:new Date(r.t).toLocaleDateString(LOC,tzo({weekday:'short'}))+' '+hmP(r.t)+(PTZ?'':YT);}}$('verdict').textContent=verdict(r.p);{const pm=$('pmean');if(pm)pm.innerHTML='<b>'+esc(reason(r))+'</b> '+esc(meaning(r.p))+' <a href="'+tx('/como-calculamos/','/en/how-it-works/')+'#pct">'+esc(tx('¿Qué significa el %?','What does the % mean?'))+'</a>';}
  const g=$('gauge');if(g){g.style.setProperty('--p',Math.round(r.p*100));const c=solid(r.p);g.style.setProperty('--c',c||'var(--track)');}
  $('when').textContent=fmtT(r.t)+(tzDiff(r.t)?' '+tx('hora local','local time'):YT)+(selH===i0?tx(' (ahora)',' (now)'):'')+(tzDiff(r.t)?' · '+hmB(r.t)+' '+tx('en tu hora','your time'):'')+
    (r.mc.length<r.tr?tx(' · ⚠ falta alguna fuente, poco fiable',' · ⚠ a source is missing, less reliable'):r.mc.length>1&&r.sd>=30?tx(' · las fuentes discrepan mucho',' · sources differ a lot'):'');
  chips(r);
  // reloj de 36 horas: empieza arriba (ahora) y sigue como las agujas; tocar o girar elige la hora
  renderKp(r,selH===i0);
  drawDial(i0,N,r);{const hp=$('hxPlace');if(hp)hp.textContent=placeName();}
  const obsRow=wx.obs?'<tr><td><b>'+(wx.obs.st?tx('Observado ','Observed ')+esc(wx.obs.st):tx('Observado FMI','FMI observed'))+'</b> ('+Math.round(wx.obs.dist)+' km, '+esc(hmP(wx.obs.t))+')</td><td>'+Math.round(wx.obs.cl)+' %</td><td colspan="3">'+wx.obs.octas+tx('/8 octas','/8 oktas')+'</td></tr>':'';
  const errRows=Object.entries(wx.errs||{}).filter(([k,v])=>v).map(([k,v])=>'<tr><td>'+esc(k)+'</td><td colspan="4" class="ko">✗ '+esc(v)+'</td></tr>').join('');
  $('mods').innerHTML=obsRow+r.mc.map(m=>'<tr><td>'+esc(m.n)+'</td>'+[m.t,m.l,m.m,m.h].map(v=>'<td>'+(v==null?'–':Math.round(v)+' %')+'</td>').join('')+'</tr>').join('')+errRows||'<tr><td colspan="5">'+tx('Sin datos','No data')+'</td></tr>';
  renderSpace(r);renderHeat(r.t);renderFresh();v2(i0);
}
// Kp de la hora elegida frente al que hace falta en este sitio (misma barra que la portada)
function renderKp(r,isNow){const el=$('kpRow');if(!el||!pt)return;const k=kpAt(r.t);if(k==null){el.innerHTML='';return;}
  const need=M.kpNeed(pt.lat,pt.lon),f=x=>x.toLocaleString(LOC,{maximumFractionDigits:1}),L=x=>(Math.min(9,Math.max(0,x))/9*100).toFixed(1)+'%';
  const lv=k>=need+2?[tx('Actividad de sobra aquí','Plenty of activity here'),'ok2']:k>=need?[tx('Actividad suficiente aquí','Enough activity here'),'ok']:k>=need-1?[tx('Justo por debajo de lo necesario','Just below what is needed'),'mid']:[tx('Falta actividad para verla aquí','Not enough activity to see it here'),'lo'];
  el.innerHTML='<div class="kp-h"><span class="kp-n">Kp <b>'+esc(f(k))+'</b> <small>'+esc(isNow?tx('ahora','now'):hmP(r.t))+'</small></span><span class="kp-lv '+lv[1]+'">'+esc(lv[0])+'</span></div>'+
    '<div class="hx-bar kpb" role="img" aria-label="Kp '+esc(f(k))+' · '+esc(tx('aquí basta con Kp ','Kp needed here: ')+need)+'"><u style="left:'+L(need)+'"></u><i style="left:'+L(k)+'"></i></div>'+
    '<div class="kp-s"><span class="'+(need<=2?'a0':need>=7?'a1':'')+'" style="left:'+L(need)+'">'+esc(tx('aquí basta con Kp ','Kp needed here: ')+need)+'</span></div>';}
function renderSpace(r){
  const s=space||{},kpNow=kpAt(Date.now());
  const next=(s.kp||[]).filter(x=>x.t>Date.now()-3*36e5&&x.t<Date.now()+24*36e5).map(x=>x.kp);
  const ov=ovEff(pt.lat,pt.lon);
  const K=[[kpNow==null?'–':kpNow.toFixed(1),tx('Kp ahora (tiempo real)','Kp now (real time)')],
    [s.kp1m==null?'–':s.kp1m.toFixed(1),tx('Kp estimado 1 min (NOAA)','Estimated Kp, 1 min (NOAA)')],[s.hp30==null?'–':s.hp30.toFixed(1),'Hp30 (GFZ Potsdam)'],[next.length?Math.max(...next).toFixed(1):'–',tx('Kp máx. próximas 24 h','Max Kp next 24 h')],
    [kpAt(r.t)==null?'–':kpAt(r.t).toFixed(1),tx('Kp a la hora elegida','Kp at selected hour')],
    [s.bz==null?'–':s.bz.toFixed(1)+' nT','Bz (30 min)'+(s.bz!=null&&s.bz<-3?tx(' · sur, favorable',' · southward, favourable'):'')],
    [s.speed==null?'–':Math.round(s.speed)+' km/s',tx('Viento solar','Solar wind')],[s.dens==null?'–':s.dens.toFixed(1)+' p/cm³',tx('Densidad','Density')],
    [ov==null?'–':Math.round(ov)+' %',tx('OVATION visible desde aquí','OVATION visible from here')],[magLat(pt.lat,pt.lon).toFixed(1)+'°',tx('Latitud geomagnética','Geomagnetic latitude')],
    [Math.round(moonIllum(r.t)*100)+' %',tx('Luna iluminada','Moon illuminated')],[sunEl(r.t,pt.lat,pt.lon).toFixed(0)+'°',tx('Altura del Sol','Sun altitude')]];
  $('sw').innerHTML=K.map(([b,sp])=>'<div class="k"><b>'+esc(b)+'</b><span>'+esc(sp)+'</span></div>').join('');
  const st=s.st||{},nm={ovation:'OVATION',kp:tx('Kp previsto','Kp forecast'),kp1m:'Kp 1 min',hp30:'Hp30 GFZ',mag:tx('Campo magnético','Magnetic field'),plasma:'Plasma'};
  $('st').innerHTML=tx('Estado: ','Status: ')+Object.keys(nm).map(k=>'<span class="'+(st[k]?'ok':'ko')+'">'+nm[k]+(st[k]?' ✓':' ✗')+'</span>').join(' · ')+
    ' · <span class="'+(wx&&wx.models.length>=wx.tried?'ok':'ko')+'">'+tx('Nubes: ','Clouds: ')+(wx?wx.models.length+'/'+wx.tried+tx(' fuentes',' sources'):'✗')+'</span> · <span class="'+(wx&&wx.obs?'ok':'ko')+'">'+tx('Nubes observadas ','Observed clouds ')+(wx&&wx.obs?'✓':'✗')+'</span>'+(s.ovTime?tx(' · OVATION válido para ',' · OVATION valid for ')+esc(fmtT(tt(s.ovTime))):'');
}
// colores de probabilidad: transparente si no hay opciones, de turquesa a verde aurora, amarillo y magenta
const PAL=[[0,[0,170,200,0]],[.03,[0,190,210,.30]],[.12,[30,230,140,.55]],[.25,[150,255,60,.70]],[.4,[255,235,40,.80]],[.55,[255,140,30,.86]],[.75,[255,40,140,.90]]];
function rgbaOf(p){
  for(let k=1;k<PAL.length;k++)if(p<=PAL[k][0]){const[a,c1]=PAL[k-1],[b,c2]=PAL[k],f=(p-a)/(b-a);return c1.map((v,i)=>v+(c2[i]-v)*f);}
  return PAL[PAL.length-1][1];
}
// color sólido de la paleta para indicadores (null si es casi 0)
const solid=p=>{if(p==null||p<.03)return null;const c=rgbaOf(Math.max(p,.08));return'rgb('+c.slice(0,3).map(Math.round)+')';};
// nubes: velo blanco, más opaco cuanto más cubierto
const cloudRGBA=cl=>[232,238,245,Math.pow(clamp(cl/100,0,1),1.3)*.78];
let heatMode='prob',overlayC=null;
function bil(A,N,M,fi,fj){
  fi=clamp(fi,0,N-1);fj=clamp(fj,0,M-1);const i=Math.min(N-2,Math.floor(fi)),j=Math.min(M-2,Math.floor(fj)),u=fi-i,v=fj-j;
  const g=(a,b)=>A[a*M+b];const q=[g(i,j),g(i,j+1),g(i+1,j),g(i+1,j+1)];if(q.some(x=>x==null))return q.find(x=>x!=null)??null;
  return(1-u)*((1-v)*q[0]+v*q[1])+u*((1-v)*q[2]+v*q[3]);
}
function heatAt(lat,lon){
  if(!heat)return null;const g=heat.g;let lo=lon;while(lo<g.w)lo+=360;while(lo>g.w+360)lo-=360;
  const fi=(lat-g.s)/(g.n-g.s)*(g.N-1),fj=(lo-g.w)/(g.e-g.w)*(g.M-1);
  if(fi<0||fi>g.N-1||fj<0||fj>g.M-1)return null;
  return{p:bil(heat.P,g.N,g.M,fi,fj),cl:bil(heat.C,g.N,g.M,fi,fj)};
}
function renderHeat(t){
  selT=t;if(!map||!grid)return;
  const g=grid,ahead=(t-Date.now())/36e5,moon=1-.25*moonIllum(t),P=[],C=[];
  g.pts.forEach((q,n)=>{const d=g.E[n],k=d?Math.round((t/1000-d.t0)/3600):-1,cl=d&&k>=0&&k<d.e.length?d.e[k]:null;
    C.push(cl);P.push(pAurora(q.lat,q.lon,t,ahead)*dark(sunEl(t,q.lat,q.lon))*clearOf(cl)*moon);});
  heat={g,P,C};
  const z=map.getZoom(),a=map.project([g.n,g.w],z),b=map.project([g.s,g.e],z),pw=b.x-a.x,ph=b.y-a.y;
  const W=180,Hh=clamp(Math.round(W*ph/pw),40,360),cv=document.createElement('canvas');cv.width=W;cv.height=Hh;
  const cv2=document.createElement('canvas');cv2.width=W;cv2.height=Hh;
  const ctx=cv.getContext('2d'),img=ctx.createImageData(W,Hh),ctx2=cv2.getContext('2d'),img2=ctx2.createImageData(W,Hh);
  const rowLat=[...Array(Hh)].map((_,y)=>map.unproject([a.x,a.y+ph*(y+.5)/Hh],z).lat);
  const colLon=[...Array(W)].map((_,x)=>g.w+(g.e-g.w)*(x+.5)/W);
  const showP=heatMode!=='cloud',showC=heatMode!=='prob';
  for(let y=0;y<Hh;y++){const fi=(rowLat[y]-g.s)/(g.n-g.s)*(g.N-1);
    for(let x=0;x<W;x++){const fj=(colLon[x]-g.w)/(g.e-g.w)*(g.M-1),o=(y*W+x)*4;
      if(showP){const p=bil(P,g.N,g.M,fi,fj);if(p!=null){const c=rgbaOf(p);img.data[o]=c[0];img.data[o+1]=c[1];img.data[o+2]=c[2];img.data[o+3]=255*c[3];}}
      if(showC){const cl=bil(C,g.N,g.M,fi,fj);if(cl!=null){const c=cloudRGBA(cl);img2.data[o]=c[0];img2.data[o+1]=c[1];img2.data[o+2]=c[2];img2.data[o+3]=255*c[3]*(showP?.7:1);}}}}
  ctx.putImageData(img,0,0);ctx2.putImageData(img2,0,0);
  if(overlay)overlay.remove();if(overlayC)overlayC.remove();overlay=overlayC=null;
  const bb=[[g.s,g.w],[g.n,g.e]];
  if(showP)overlay=L.imageOverlay(cv.toDataURL(),bb,{interactive:false,className:'heat'}).addTo(map);
  if(showC)overlayC=L.imageOverlay(cv2.toDataURL(),bb,{interactive:false,className:'heat'}).addTo(map);
  const mx=Math.max(...P.filter(x=>x!=null));
  $('heatSt').textContent=fmtT(t)+tx(' · máx. ',' · max. ')+(isFinite(mx)?pct(mx):'–')+(g.noClouds?tx(' · SIN NUBES (',' · NO CLOUD DATA (')+g.err+')':g.partial?tx(' · faltan nubes en parte del mapa',' · cloud data missing for part of the map'):'');
}

// ---------- sin cobertura: última previsión guardada (hasta 24 h, mismo sitio ±30 km) ----------
let spaceRaw=null,offline=null;
function lastSet(p,sr,w){try{localStorage.setItem('aur-last',JSON.stringify({p,ts:Date.now(),s:sr,w}));}catch(e){try{localStorage.removeItem('aur-last');}catch(e2){}}}
function lastGet(p){try{const o=JSON.parse(localStorage.getItem('aur-last'));if(!o||Date.now()-o.ts>24*36e5)return null;
  const d=Math.hypot(o.p.lat-p.lat,(o.p.lon-p.lon)*Math.cos(p.lat*R))*111;return d<30?o:null;}catch(e){return null;}}
// ---------- hora de los datos: cuánto hace de cada fuente y aviso si alguna está vieja ----------
function ago(t){const m=Math.max(0,Math.round((Date.now()-t)/6e4));return m<60?m+' min':Math.round(m/60)+' h';}
function renderFresh(){
  let el=$('fresh');if(!el){const w=$('when');if(!w)return;el=document.createElement('p');el.id='fresh';el.className='fresh';w.after(el);}
  const s=space||{},ov=s.ovTime?tt(s.ovTime):null,up=wx&&wx.upd;
  const oldSun=!ov||Date.now()-ov>60*6e4||(s.ts&&Date.now()-s.ts>30*6e4),oldCl=up?Date.now()-up>9*36e5:false,stale=!!offline||oldSun||oldCl;
  const parts=[],r0=wx?probAt(hourIdx()):null,o=wx&&wx.obs;
  if(r0&&r0.usedObs&&o)parts.push(tx('Nubes: {s} ({d} km), hace {m}','Clouds: {s} ({d} km), {m} ago').replace('{s}',o.st||'FMI').replace('{d}',Math.round(o.dist)).replace('{m}',ago(o.t)));
  else if(up)parts.push(tx('Nubes: previsión {s}, hace {m}','Clouds: {s} forecast, {m} ago').replace('{s}',String(wx.models[0].n).replace(/\s*\(.*\)/,'')+(wx.models.length>1?' +'+(wx.models.length-1):'')).replace('{m}',ago(up)));
  if(s.ts)parts.push(tx('Actividad: NOAA, hace {m}','Activity: NOAA, {m} ago').replace('{m}',ago(s.ts)));
  el.innerHTML=(parts.length?esc(parts.join(' · ')):'')+(offline?'<b class="ko"> · '+esc(tx('sin conexión, previsión guardada a las ','offline, forecast saved at ')+new Date(offline).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'}))+'</b>':stale?'<b class="ko"> · ⚠ '+esc(tx('algún dato lleva rato sin actualizarse: toma el % con cautela','some data has not updated for a while: take the % with caution'))+'</b>':'');
  ['big','gauge','verdict','pmean'].forEach(id=>{const x=$(id);if(x)x.classList.toggle('stale',stale);});
}


// ---------- versión 2: el porqué en 4 etiquetas, barras por hora, próximas 7 noches y «Ahora en…» ----------
const f1=x=>(+x).toLocaleString(LOC,{maximumFractionDigits:1});
const cls=(v,g,b)=>v>=g?'ok':v>=b?'mid':'lo';
function chips(r){const el=$('factors');if(!el||!pt)return;const k=kpAt(r.t),cl=r.cl,mi=moonIllum(r.t),se=sunEl(r.t,pt.lat,pt.lon);
  const dk=se<-12?['🌑',tx('Noche cerrada','Full darkness'),'ok']:se<-6?['🌆',tx('Crepúsculo','Twilight'),'mid']:['☀️',tx('De día','Daylight'),'lo'];
  const aw=r.a>=.4?tx('buena','good'):r.a>=.15?tx('media','moderate'):tx('baja','low');
  el.innerHTML='<span class="chip">⚡ '+esc(tx('Actividad','Activity'))+' <b class="'+cls(r.a,.4,.15)+'">'+esc(aw)+'</b>'+(k==null?'':' <i>Kp '+esc(f1(k))+'</i>')+'</span>'+
    '<span class="chip">☁ '+esc(tx('Nubes','Clouds'))+' <b class="'+(cl==null?'':cls(100-cl,70,40))+'">'+(cl==null?'–':Math.round(cl)+' %')+'</b> <i>'+esc(r.usedObs?tx('medidas','measured'):tx('previstas','forecast'))+'</i></span>'+
    '<span class="chip">'+dk[0]+' <b class="'+dk[2]+'">'+esc(dk[1])+'</b></span>'+
    '<span class="chip">🌙 '+esc(tx('Luna','Moon'))+' <b class="'+cls(1-mi,.6,.3)+'">'+Math.round(mi*100)+' %</b></span>';}
function hours(i0){const el=$('hrs'),lb=$('hrsL'),bw=$('bestW');if(!el)return;const T=wx.hourly.time,L=[];
  for(let i=i0;i<Math.min(T.length,i0+24);i++){const h=hrP(T[i]*1000);if(h>=17||h<=5)L.push(i);else if(L.length)break;}
  if(!L.length){el.innerHTML='';lb.innerHTML='';bw.textContent='';return;}
  const P=L.map(i=>probAt(i)),mx=Math.max(...P.map(q=>q.p)),sc=Math.max(mx,.25);
  el.style.gridTemplateColumns='repeat('+L.length+',1fr)';
  el.innerHTML=P.map((q,k)=>'<button type="button" data-i="'+L[k]+'"'+(L[k]===selH?' class="sel"':'')+' aria-label="'+esc(hmP(q.t)+' · '+pct(q.p))+'"><i style="height:'+Math.max(5,Math.round(q.p/sc*100))+'%;background:'+(q.dk===0?'var(--track)':solid(q.p)||'var(--track)')+'"></i></button>').join('');
  const n=L.length,ix=[...new Set([0,Math.round((n-1)/3),Math.round(2*(n-1)/3),n-1])];
  lb.innerHTML=ix.map(k=>'<span style="left:'+((k+.5)/n*100).toFixed(1)+'%">'+String(hrP(P[k].t)).padStart(2,'0')+' h</span>').join('');
  el.onclick=e=>{const b=e.target.closest('button');if(b){selH=+b.dataset.i;render();}};
  if(mx<.05){bw.textContent=tx('Esta noche no se esperan buenas horas aquí.','No good hours are expected here tonight.');return;}
  let a=P.findIndex(q=>q.p===mx),b=a;while(a>0&&P[a-1].p>=mx*.7)a--;while(b<n-1&&P[b+1].p>=mx*.7)b++;
  bw.innerHTML='<b>'+esc(tx('Mejor de {a} a {b}','Best from {a} to {b}').replace('{a}',hmP(P[a].t)).replace('{b}',hmP(P[b].t+36e5)))+'</b>'+(tzDiff(P[a].t)?' '+esc(tx('(hora local)','(local time)')):'');}
// próximas 7 noches: 3 primeros días con nubes previstas y Kp real; después, Kp a 27 días de NOAA y nubosidad media del mes
let o27=null,n7for=0,nwFor=0;
const ymdP=t=>{try{return new Intl.DateTimeFormat('en-CA',tzo({year:'numeric',month:'2-digit',day:'2-digit'})).format(new Date(t));}catch(e){return new Date(t).toISOString().slice(0,10);}};
function nights(){const box=$('n7w');if(!box||!wx||!space)return;if(n7for===wx.got&&o27!==null)return;n7for=wx.got;
  const cm=JSON.parse(box.dataset.c||'[]'),S=space.kp||[],last=S.length?S[S.length-1].t:Date.now(),ext=[];
  if(o27&&o27.days)for(const x of o27.days){const t0=Date.parse(x.d+'T00:00Z');for(let h=0;h<8;h++){const t=t0+h*3*36e5;if(t>last)ext.push({t,kp:x.kp});}}
  const S2={...space,kp:[...S,...ext]},T=wx.hourly.time,ix=new Map(T.map((x,i)=>[x*1000,i])),N={},K=[];
  const h0=Math.floor(Date.now()/36e5)*36e5;
  for(let t=h0;t<h0+8*864e5;t+=36e5){const h=hrP(t);if(!(h>=17||h<=6))continue;const key=ymdP(t-12*36e5);if(!(key in N)){if(K.length>=7)break;K.push(key);N[key]={p:0,dk:0};}
    let q;const i=ix.get(t);
    if(i!=null&&modelClouds(i).length)q=probAt(i);
    else{const c=cm[+key.slice(5,7)-1];const mc=c==null?[]:[{n:'clim',t:c,l:c,m:null,h:null,e:c}];q=M.prob(S2,pt.lat,pt.lon,t,mc,mc.length,null);}
    N[key].p=Math.max(N[key].p,q.p);N[key].dk=Math.max(N[key].dk,q.dk);}
  const W=p=>p>=.4?[tx('Sí','Yes'),'var(--acc)',3]:p>=.2?[tx('Puede','Maybe'),'var(--y)',2]:p>=.05?[tx('Difícil','Hard'),'var(--o)',1]:[tx('No','No'),'#3a4f66',0];
  box.innerHTML=K.map((k,n)=>{const v=N[k],w=v.dk?W(v.p):[tx('Sin noche','No dark'),'#3a4f66',0];return '<div style="opacity:'+(n<3?1:(1-(n-2)*.1).toFixed(2))+'"><b>'+esc(new Date(k+'T12:00Z').toLocaleDateString(LOC,{weekday:'short',timeZone:'UTC'}))+'</b><span class="dot" style="background:'+w[1]+'">'+Math.round(v.p*100)+'</span>'+esc(w[0])+'</div>';}).join('');
  // «Desde ayer»: foto de cada día en este dispositivo
  const chg=$('n7c'),key='aur-n7-'+(CFG.dest||'x'),today=K[0];let st={};try{st=JSON.parse(localStorage.getItem(key))||{};}catch(e){}
  const cur=Object.fromEntries(K.map(k=>[k,W(N[k].p)[2]]));
  if(st.cur&&st.cur.d!==today)st.prev=st.cur;st.cur={d:today,v:cur};try{localStorage.setItem(key,JSON.stringify(st));}catch(e){}
  if(chg&&st.prev){let best=null;for(const k of K){const a=st.prev.v[k];if(a==null)continue;const d=cur[k]-a;if(d&&(!best||Math.abs(d)>Math.abs(best.d)))best={k,d,a,b:cur[k]};}
    const wd=k=>new Date(k+'T12:00Z').toLocaleDateString(LOC,{weekday:'long',timeZone:'UTC'}),nm=[tx('No','No'),tx('Difícil','Hard'),tx('Puede','Maybe'),tx('Sí','Yes')];
    chg.innerHTML=best?esc(tx('Desde ayer:','Since yesterday:'))+' <b>'+esc(wd(best.k)+' '+(best.d>0?tx('sube','goes up'):tx('baja','goes down')))+'</b> '+esc(tx('de «{a}» a «{b}».','from “{a}” to “{b}”.').replace('{a}',nm[best.a]).replace('{b}',nm[best.b])):esc(tx('Desde ayer: sin cambios importantes.','Since yesterday: no big changes.'));chg.hidden=false;}
}
function nowIn(){const box=$('nowin');if(!box||!wx||nwFor===wx.got)return;nwFor=wx.got;
  // temperatura (MET Norway) y sensación térmica con el viento
  const Mm=wx.models.find(m=>m.ta),i=hourIdx(),ta=Mm&&Mm.ta[i],ws=Mm&&Mm.ws?Mm.ws[i]:null,tE=$('nwT');
  if(tE&&ta!=null){const v=ws!=null?ws*3.6:0,fl=ta<=10&&v>4.8?13.12+.6215*ta-11.37*Math.pow(v,.16)+.3965*ta*Math.pow(v,.16):ta;
    tE.innerHTML='<b>🌡 '+Math.round(ta)+' °C</b><span>'+esc(Math.round(fl)!==Math.round(ta)?tx('sensación {t} °C','feels like {t} °C').replace('{t}',Math.round(fl)):tx('viento {v} km/h','wind {v} km/h').replace('{v}',Math.round(v)))+'</span>';}
  else if(tE)tE.hidden=true;
  // horas de noche cerrada (Sol 12° bajo el horizonte) alrededor de ahora
  const nE=$('nwN');if(nE){const now=Date.now(),st=10*6e4,dk=t=>sunEl(t,pt.lat,pt.lon)<-12;let a=null,b=null,t=now;
    if(dk(now)){a=now;while(a>now-864e5&&dk(a-st))a-=st;b=now;while(b<now+864e5&&dk(b+st))b+=st;}
    else{while(t<now+864e5&&!dk(t))t+=st;if(t<now+864e5){a=t;b=t;while(b<a+864e5&&dk(b+st))b+=st;}}
    nE.querySelector('span').textContent=a==null?tx('no llega a oscurecer del todo','it does not get fully dark'):b-a>=23*36e5?tx('oscuro todo el día','dark all day'):tx('oscuro de {a} a {b}','dark from {a} to {b}').replace('{a}',hmP(a)).replace('{b}',hmP(b));}
  // avistamiento más cercano de las últimas 24 h (300 km)
  const sE=$('nwS');if(sE)fetch('/api/sightings',{cache:'no-store'}).then(r=>r.json()).then(j=>{const L=(j.list||[]).filter(x=>x.lvl>0&&Date.now()-x.ts<864e5).map(x=>({...x,d:6371*2*Math.asin(Math.sqrt(Math.sin((x.lat-pt.lat)*R/2)**2+Math.cos(x.lat*R)*Math.cos(pt.lat*R)*Math.sin((x.lon-pt.lon)*R/2)**2))})).filter(x=>x.d<300).sort((a,b)=>b.ts-a.ts);
    sE.innerHTML=L.length?'<b>🟢 '+esc(tx('Avistamiento','Sighting'))+'</b><span>'+esc(tx('hace {t} · a {d} km','{t} ago · {d} km away').replace('{t}',ago(L[0].ts)).replace('{d}',Math.round(L[0].d)))+'</span>':'<b>⚪ '+esc(tx('Avistamientos','Sightings'))+'</b><span>'+esc(tx('ninguno cerca en 24 h','none nearby in 24 h'))+'</span>';}).catch(()=>{});
}
function v2(i0){hours(i0);nowIn();
  if(o27===null&&$('n7w')){o27=false;fetch('/api/outlook27').then(r=>r.ok?r.json():null).then(j=>{o27=j||{};n7for=0;nights();}).catch(()=>{o27={};n7for=0;nights();});}
  nights();}

// ---------- flujo ----------
async function go(p,label,keepView,noSave){
  pt=p;ptLabel=label;if(!keepView)selH=0;wx=null;
  PTZ=CFG.tz&&Math.abs(p.lat-CFG.lat)<.05&&Math.abs(p.lon-CFG.lon)<.05?CFG.tz:(!CFG.lat&&Math.abs(p.lat-66.5039)<.01&&Math.abs(p.lon-25.7294)<.01?'Europe/Helsinki':null);
  if(!label)nearName(p);
  if(!noSave)try{localStorage.setItem('aur-pt',JSON.stringify(p));}catch(e){}
  $('where').textContent=(label?label+' · ':'')+p.lat.toFixed(4)+', '+p.lon.toFixed(4);
  msg(tx('Consultando NOAA y modelos meteorológicos…','Checking NOAA and weather models…'));
  if(map){if(!keepView){map.setView([p.lat,p.lon],6);scheduleView();}if(mk)mk.remove();mk=L.circleMarker([p.lat,p.lon],{radius:7,color:'#fff',weight:2,fillColor:'#ff5c8a',fillOpacity:1}).addTo(map);}
  const [s,w]=await Promise.allSettled([space?Promise.resolve(space):loadSpace(),loadWx(p)]);
  if(s.status==='fulfilled')space=s.value;
  if(w.status==='fulfilled')wx=w.value;
  if(!PTZ&&wx&&wx.tz)PTZ=wx.tz;
  offline=null;
  if(!wx){const L0=lastGet(p);
    if(L0){space={...L0.s};if(L0.s.ov)space.ov=M.ovGrid(L0.s.ov);wx=L0.w;offline=L0.ts;
      msg(tx('Sin conexión: te enseño la previsión guardada a las ','No connection: showing the forecast saved at ')+new Date(L0.ts).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})+'.');render();return;}
    msg(tx('No se pudo obtener la previsión meteorológica. Revisa la conexión.','Could not get the weather forecast. Check your connection.'));renderSpace({t:Date.now()});return;}
  if(spaceRaw)lastSet(p,spaceRaw,wx);
  msg(tx('Actualizado ','Updated ')+new Date().toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})+tx('. Mueve el mapa para ver otras zonas; toca un sitio para ver su %.','. Move the map to see other areas; tap a spot to see its %.'));
  render();
}
// Sin nombre (GPS, toque en el mapa): busca el pueblo o ciudad más cercano y muestra "Cerca de X"
async function nearName(p){
  try{const r=await fetch('/api/revgeo?lat='+p.lat.toFixed(2)+'&lon='+p.lon.toFixed(2)+'&lang='+LANG);if(!r.ok)return;const j=await r.json();
    if(!j.found||pt!==p||ptLabel)return;ptLabel=tx('Cerca de ','Near ')+j.name;
    $('where').textContent=ptLabel+' · '+p.lat.toFixed(4)+', '+p.lon.toFixed(4);
    const hp=$('hxPlace');if(hp)hp.textContent=ptLabel;if(wx)render();}catch(e){}
}
async function fromText(s){
  if(!s.trim())return;
  if(/goo\.gl|maps\.app/.test(s)&&!parsePoint(s)){msg(tx('Los enlaces cortos (maps.app.goo.gl) no se pueden abrir desde aquí. En Google Maps mantén pulsado el punto y copia las coordenadas que aparecen arriba.','Short links (maps.app.goo.gl) cannot be opened from here. In Google Maps, long-press the spot and copy the coordinates shown at the top.'));return;}
  const p=parsePoint(s);if(p)return go(p);
  msg(tx('Buscando lugar…','Searching place…'));
  try{const g=await geocode(s);g?go(g,g.name):msg(tx('No encuentro ese lugar. Prueba con coordenadas.','Place not found. Try coordinates.'));}catch(e){msg(tx('Error buscando el lugar.','Error searching for the place.'));}
}
$('f').addEventListener('submit',e=>{e.preventDefault();fromText($('q').value);});
$('geo').addEventListener('click',()=>{
  if(!navigator.geolocation)return msg(tx('Este navegador no da la ubicación.','This browser cannot share your location.'));
  msg(tx('Pidiendo ubicación…','Getting your location…'));
  navigator.geolocation.getCurrentPosition(p=>go({lat:+p.coords.latitude.toFixed(4),lon:+p.coords.longitude.toFixed(4)},tx('Tu ubicación','Your location')),()=>msg(tx('No se pudo obtener la ubicación.','Could not get your location.')));
});
(()=>{const d=$('dial');if(!d)return;let drag=false;
  const pick=e=>{const b=d.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;if(Math.hypot(x,y)<b.width*.2)return;
    let a=Math.atan2(x,-y);if(a<0)a+=2*Math.PI;const i=dialI0+Math.min(dialN-1,Math.floor(a/(2*Math.PI)*dialN));if(i!==selH){selH=i;render();}};
  d.addEventListener('pointerdown',e=>{drag=true;d.setPointerCapture(e.pointerId);pick(e);});
  d.addEventListener('pointermove',e=>{if(drag)pick(e);});
  d.addEventListener('pointerup',()=>{drag=false;});d.addEventListener('pointercancel',()=>{drag=false;});
  d.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!k)return;e.preventDefault();
    const n=Math.max(dialI0,Math.min(dialI0+dialN-1,selH+k));if(n!==selH){selH=n;render();}});})();
setInterval(()=>{space=null;if(pt)go(pt,ptLabel,true,true);},15*6e4);

if(window.L){
  map=L.map('map',{zoomControl:true}).setView([66.5,25.7],5);window.AURMAP=map;
  const attr='<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  let base=null;
  const styleUrl=()=>'https://tiles.openfreemap.org/styles/'+(document.documentElement.dataset.theme==='revista'?'positron':'dark');
  try{if(L.maplibreGL&&window.maplibregl)base=L.maplibreGL({style:styleUrl(),attribution:attr}).addTo(map);}catch(e){base=null;}
  window.addEventListener('themechange',()=>{try{base&&base.getMaplibreMap().setStyle(styleUrl());}catch(e){}});
  if(base)map.attributionControl.addAttribution(attr);
  if(!base)L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:16}).addTo(map);
  map.on('moveend',scheduleView);
  map.on('click',e=>{
    const v=heatAt(e.latlng.lat,e.latlng.lng),d=document.createElement('div');d.className='pop';
    const b0=document.createElement('b');b0.textContent=v&&v.p!=null?pct(v.p):'–';d.append(b0,document.createElement('br'));
    d.append(tx('Nubes ≈ ','Clouds ≈ ')+(v&&v.cl!=null?Math.round(v.cl)+' %':'?'));
    const bt=document.createElement('button');bt.textContent=tx('Detalle aquí','Details here');
    bt.onclick=()=>{map.closePopup();go({lat:+e.latlng.lat.toFixed(4),lon:+wrap(e.latlng.lng).toFixed(4)},null,true);};
    d.append(bt);L.popup().setLatLng(e.latlng).setContent(d).openOn(map);});
}
let saved=null;try{saved=JSON.parse(localStorage.getItem('aur-pt'));}catch(e){}
const QS=new URLSearchParams(location.search),qla=parseFloat(QS.get('lat')),qlo=parseFloat(QS.get('lon'));
if(CFG.lat){const q=$('q');if(q){const c='('+(+CFG.lat).toFixed(2)+', '+(+CFG.lon).toFixed(2)+')';q.placeholder=q.placeholder.replace(/\(68\.35, 18\.83\)|68\.35, 18\.83/,c);q.setAttribute('aria-label',q.placeholder);}}
if(CFG.lat)go({lat:+CFG.lat,lon:+CFG.lon},CFG.place,false,true);
else if(Math.abs(qla)<=90&&Math.abs(qlo)<=180)go({lat:+qla.toFixed(4),lon:+qlo.toFixed(4)},(QS.get('n')||'').slice(0,60)||null,false,true);
else go(saved&&isFinite(saved.lat)?saved:{lat:66.5039,lon:25.7294},saved?null:'Rovaniemi');
// ---------- % de cada destino en las listas ----------
(async()=>{
  const els=document.querySelectorAll('[data-pp]');if(!els.length)return;
  try{
    const j=await getJ(API+'summary?p=0'),hm=(t,tz)=>hmTz(t,tz);
    if(j.parts>1)(await Promise.all(Array.from({length:j.parts-1},(_,i)=>getJ(API+'summary?p='+(i+1)).catch(()=>({d:{}}))))).forEach(x=>Object.assign(j.d,x.d));
    els.forEach(el=>{const r=j.d[el.dataset.pp];
      if(!r){el.textContent=tx('sin datos ahora','no data right now');return;}
      const bd=v=>{const c=solid(v/100);return'<b'+(c?' style="--bc:'+c+';--bi:#04121f"':'')+'>'+v+' %</b>';};
      el.innerHTML=tx('Ahora','Now')+' '+bd(r.now)+(r.best!=null&&r.best>r.now?' '+tx('esta noche hasta','tonight up to')+' '+bd(r.best)+' '+hm(r.bestT,r.tz):'');
      el.parentElement.style.setProperty('--pp',Math.min(1,Math.max(r.now,r.best||0)/60));});
  }catch(e){els.forEach(el=>el.textContent='');}
})();
// ---------- votos de los spots ----------
(async()=>{
  const box=$('spots');if(!box)return;
  const d=box.dataset.d,ol=box.querySelector('ol');
  const paint=j=>{
    for(const li of ol.children){const c=j.counts[li.dataset.id]||{up:0,down:0},m=j.mine[li.dataset.id]||0;
      const [bu,bd]=li.querySelectorAll('button');bu.lastChild.textContent=c.up;bd.lastChild.textContent=c.down;
      bu.classList.toggle('on',m===1);bd.classList.toggle('on',m===-1);li.dataset.score=c.up-c.down;}
    [...ol.children].sort((a,b)=>b.dataset.score-a.dataset.score).forEach(li=>ol.append(li));
  };
  // spots publicados desde el panel: se añaden con el mismo aspecto que los demás
  try{const x=await getJ(API+'spots?d='+encodeURIComponent(d)),tp=ol.children[0];
    for(const sp of (x.list||[])){if(!tp)break;const li=tp.cloneNode(true);li.dataset.id='u'+sp.id;
      li.querySelector('b').textContent=sp.name;li.querySelector('p').textContent=sp.text||'';
      const a=li.querySelector('a');a.href=sp.url||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(sp.name);
      li.querySelectorAll('button span').forEach(z=>z.textContent='0');ol.append(li);}}catch(e){}
  try{paint(await getJ(API+'votes?d='+encodeURIComponent(d)));}catch(e){}
  ol.addEventListener('click',async e=>{
    const b=e.target.closest('button[data-v]');if(!b)return;
    const li=b.closest('li'),v=b.classList.contains('on')?0:+b.dataset.v;
    li.querySelectorAll('button').forEach(x=>x.disabled=true);
    window.nowEv&&nowEv('vote');try{const r=await fetch(API+'vote',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({d,spot:li.dataset.id,v})});
      if(!r.ok)throw new Error();paint(await r.json());}
    catch(err){msg(tx('No se ha podido guardar el voto. Inténtalo de nuevo.','Could not save your vote. Please try again.'));}
    li.querySelectorAll('button').forEach(x=>x.disabled=false);
  });
})();
// ---------- capas del mapa: probabilidad, nubes o ambas ----------
(()=>{const box=$('layers');if(!box)return;
  const leg=()=>{const c=heatMode==='cloud';$('grad').className='grad'+(c?' cl':'');
    $('lg0').textContent=c?tx('despejado','clear'):'0 %';$('lg1').textContent=c?tx('cubierto','overcast'):'60 %+';};
  box.addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(!b)return;heatMode=b.dataset.m;
    box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));leg();renderHeat(selT||Date.now());});
  leg();})();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
// ---------- compartir: imagen con el % de ahora y enlace ----------
const homePath=()=>{const a=document.querySelector('header.site .brand');return a?a.getAttribute('href'):'/';};
const placeName=()=>ptLabel||(pt?pt.lat.toFixed(2)+', '+pt.lon.toFixed(2):'');
function shareUrl(rel){
  const p=CFG.lat?location.pathname:homePath()+'?lat='+pt.lat.toFixed(3)+'&lon='+pt.lon.toFixed(3)+(ptLabel?'&n='+encodeURIComponent(ptLabel.slice(0,60)):'');
  return rel?p:location.origin+p;
}
function toast(t){const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3500);}
async function shareImage(){
  // Formato historia de Instagram (9:16). Todo dentro de la zona segura: ~250 px libres arriba y abajo.
  const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const min=document.documentElement.dataset.theme==='minimal',cs=getComputedStyle(document.documentElement);
  const head=(cs.getPropertyValue('--head')||'sans-serif').trim(),acc=min?'#c9ff5c':'#2bf5a0';
  try{await Promise.all(['600 40px '+head,'300 40px '+head].map(f=>document.fonts.load(f)));}catch(e){}
  if(min){c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<90;i++){c.globalAlpha=.2+Math.random()*.6;c.beginPath();c.arc(Math.random()*W,Math.random()*H*.5,Math.random()*2+.5,0,7);c.fill();}c.globalAlpha=1;}
  else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1d36');g.addColorStop(1,'#040a14');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(const[x,y,r,col]of[[250,520,620,'rgba(43,245,160,.38)'],[820,420,560,'rgba(143,107,255,.32)'],[560,820,520,'rgba(50,200,255,.16)']]){const rg=c.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,col);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(0,0,W,H);}}
  const i0=hourIdx(),r=probAt(i0),font=(w,s)=>w+' '+s+'px '+head;
  c.textBaseline='alphabetic';c.fillStyle='#eaf4ff';c.font=font(600,40);c.fillText(document.querySelector('header.site .brand').textContent.trim(),80,300);
  c.fillStyle='rgba(234,244,255,.7)';c.font=font(400,44);c.fillText(tx('Probabilidad de auroras ahora','Aurora chance right now'),80,500);
  let pn=placeName();c.fillStyle='#fff';let fs=78;c.font=font(600,fs);while(c.measureText(pn).width>W-160&&fs>40){fs-=4;c.font=font(600,fs);}c.fillText(pn,80,595);
  c.fillStyle=min?acc:(solid(r.p)||'#eaf4ff');c.font=font(min?300:600,340);c.fillText(Math.round(r.p*100)+'%',64,940);
  c.fillStyle='#fff';c.font=font(600,58);c.fillText(verdict(r.p),80,1050);
  let best=null;for(let i=i0+1;i<Math.min(wx.hourly.time.length,i0+19);i++){const q=probAt(i);if(!best||q.p>best.p)best=q;}
  if(best&&Math.round(best.p*100)>Math.round(r.p*100)){c.fillStyle='rgba(234,244,255,.75)';c.font=font(400,40);c.fillText(tx('Mejor hora: ','Best time: ')+hmP(best.t)+' · '+Math.round(best.p*100)+' %',80,1125);}
  const N=Math.min(24,wx.hourly.time.length-i0),bw=(W-160)/N;
  for(let k=0;k<N;k++){const q=probAt(i0+k),h=Math.max(6,q.p*320);c.fillStyle=q.dk===0?'rgba(255,255,255,.12)':(solid(q.p)||'rgba(255,255,255,.25)');
    const x=80+k*bw,y=1500-h;c.beginPath();if(c.roundRect)c.roundRect(x+3,y,bw-6,h,6);else c.rect(x+3,y,bw-6,h);c.fill();
    const hr=hrP(q.t);if(hr%6===0){c.fillStyle='rgba(234,244,255,.6)';c.font=font(400,26);c.fillText(String(hr).padStart(2,'0')+'h',x,1545);}}
  c.fillStyle=acc;c.font=font(600,44);c.fillText(location.host,80,1650);
  return new Promise(res=>cv.toBlob(res,'image/png'));
}
$('share')&&$('share').addEventListener('click',async()=>{
  if(!pt||!wx)return toast(tx('Espera a que cargue la previsión','Wait for the forecast to load'));
  const r=probAt(hourIdx()),u=shareUrl(),text=tx('Probabilidad de ver auroras en ','Chance of seeing the aurora in ')+placeName()+tx(' ahora: ',' right now: ')+pct(r.p)+'. '+tx('Previsión en directo:','Live forecast:');
  try{
    const blob=await shareImage(),file=new File([blob],'auroras.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:text+' '+u});return;}
    if(navigator.share){await navigator.share({title:document.title,text,url:u});return;}
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='auroras.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    try{await navigator.clipboard.writeText(text+' '+u);toast(tx('Imagen descargada y enlace copiado','Image downloaded and link copied'));}catch(e){toast(tx('Imagen descargada','Image downloaded'));}
  }catch(e){if(e&&e.name==='AbortError')return;toast(tx('No se ha podido compartir','Could not share'));}
});
// ---------- instalar como app (Android y ordenador; en iPhone se hace desde Compartir) ----------
let installEv=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;if($('install'))$('install').hidden=false;});
$('install')&&$('install').addEventListener('click',async()=>{if(!installEv)return;installEv.prompt();try{await installEv.userChoice;}catch(e){}installEv=null;$('install').hidden=true;});
// ---------- avisos (notificaciones push) ----------
async function postJ(p,b){const r=await fetch(API+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j;}
const keyBytes=k=>{k=k.replace(/-/g,'+').replace(/_/g,'/');k+='='.repeat((4-k.length%4)%4);return Uint8Array.from(atob(k),c=>c.charCodeAt(0));};
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
async function getSub(){const reg=await navigator.serviceWorker.ready;return reg.pushManager.getSubscription();}
async function paintAlert(){
  const AB=$('alertBox');
  if(!pushOK()){const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
    AB.innerHTML='<p>'+esc(ios?tx('En iPhone: pulsa Compartir y "Añadir a pantalla de inicio", abre la web desde ese icono y activa aquí los avisos.','On iPhone: tap Share and "Add to Home Screen", open the site from that icon and turn on alerts here.'):tx('Este navegador no permite avisos. Prueba con Chrome, Edge, Firefox o Safari.','This browser does not support alerts. Try Chrome, Edge, Firefox or Safari.'))+'</p>';return;}
  if(!pt){AB.innerHTML='<p>'+esc(tx('Elige primero un lugar.','Pick a place first.'))+'</p>';return;}
  if(Notification.permission==='denied'){AB.innerHTML='<p>'+esc(tx('Has bloqueado las notificaciones de esta web. Actívalas en los ajustes del navegador.','You have blocked notifications for this site. Allow them in your browser settings.'))+'</p>';return;}
  let places=[];const s=await getSub().catch(()=>null);
  if(s)try{places=(await postJ('push/list',{endpoint:s.endpoint})).places||[];}catch(e){}
  const here=places.find(p=>Math.abs(p.lat-pt.lat)<.006&&Math.abs(p.lon-pt.lon)<.006),thr=here?here.thr:(window.askThr||20);
  AB.innerHTML='<p>'+(here?'✅ ':'')+esc(tx('Avisarme cuando la probabilidad en ','Notify me when the chance in '))+'<b>'+esc(placeName())+'</b>'+esc(tx(' llegue al ',' reaches '))+
    '<select id="thr" aria-label="%">'+[10,20,35,50].map(v=>'<option'+(v===thr?' selected':'')+'>'+v+'</option>').join('')+'</select> %</p>'+
    '<div class="row"><button type="button" id="aOn">'+esc(here?tx('Guardar','Save'):tx('Activar avisos','Turn on alerts'))+'</button>'+(here?'<button type="button" class="alt" id="aOff">'+esc(tx('Quitar este aviso','Remove this alert'))+'</button>':'')+'</div>'+
    (places.length?'<p class="mute" style="margin-top:8px">'+esc(tx('Avisos activos: ','Active alerts: '))+places.map(p=>esc(p.name)+' ('+p.thr+' %)').join(', ')+'</p>':'')+
    '<p class="mute" style="margin-top:8px">'+esc(tx('Como mucho un aviso cada 10 horas por lugar. Se revisa cada 30 minutos.','At most one alert every 10 hours per place. Checked every 30 minutes.'))+'</p>';
  $('aOn').onclick=async()=>{const b=$('aOn');b.disabled=true;
    try{
      if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')throw new Error(tx('No has dado permiso para las notificaciones','Notification permission was not granted'));
      const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
      if(!sub){const{key}=await getJ(API+'push/key');sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:keyBytes(key)});}
      let tz='UTC';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';}catch(e){}
      window.nowEv&&nowEv('alert_on');try{localStorage.setItem('aur-alerted','1');}catch(e){}await postJ('push/sub',{sub:sub.toJSON(),lat:pt.lat,lon:pt.lon,name:placeName(),lang:LANG,thr:+$('thr').value,url:shareUrl(true),tz});
      toast(tx('Avisos activados','Alerts on'));await paintAlert();
    }catch(e){toast(e.message||tx('No se han podido activar','Could not turn them on'));b.disabled=false;}};
  if($('aOff'))$('aOff').onclick=async()=>{try{const s2=await getSub();if(s2)await postJ('push/unsub',{endpoint:s2.endpoint,lat:pt.lat,lon:pt.lon});toast(tx('Aviso quitado','Alert removed'));}catch(e){}await paintAlert();};
}
// pregunta de avisos en el mejor momento: el día después de ver una cifra alta en este mismo destino (lo prepara ev.js en aur-ask)
(function askAlert(){try{
  const a=JSON.parse(localStorage.getItem('aur-ask')||'null'),d=new Date(),today=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  const no=+(localStorage.getItem('aur-ask-no')||0),box=$('askBox');
  if(!box||!a||a.day!==today||a.path!==location.pathname||!pushOK()||Notification.permission==='denied'||localStorage.getItem('aur-alerted')||Date.now()-no<14*864e5)return;
  const pc=['es','fr','de','nl','sv','no','fi','ru'].includes(LANG)?a.p+' %':a.p+'%';
  box.innerHTML='<p>'+esc(tx('Ayer viste un {p} en {n}. ¿Te avisamos la próxima vez que suba así?','Yesterday you saw {p} for {n}. Want an alert next time it gets that high?')).replace('{p}','<b>'+esc(pc)+'</b>').replace('{n}',esc(a.n))+'</p>'+
    '<div class="row"><button type="button" id="askYes">'+(($('alert')&&$('alert').querySelector('svg')||{}).outerHTML||'')+esc(tx('Avisarme','Alert me'))+'</button><button type="button" class="alt" id="askNo">'+esc(tx('Ahora no','Not now'))+'</button></div>';
  box.hidden=false;window.nowEv&&nowEv('alert_ask_show');
  const done=()=>{box.hidden=true;localStorage.removeItem('aur-ask');};
  $('askNo').onclick=()=>{window.nowEv&&nowEv('alert_ask_no');localStorage.setItem('aur-ask-no',String(Date.now()));done();};
  $('askYes').onclick=()=>{window.nowEv&&nowEv('alert_ask_yes');window.askThr=a.p>=50?35:20;done();const AB=$('alertBox');if(AB&&AB.hidden)$('alert').click();AB&&AB.scrollIntoView({behavior:'smooth',block:'center'});};
}catch(e){}})();
$('alert')&&$('alert').addEventListener('click',async()=>{const AB=$('alertBox'),open=AB.hidden;AB.hidden=!open;$('alert').setAttribute('aria-expanded',String(open));if(open){AB.innerHTML='<p class="mute">…</p>';try{await paintAlert();}catch(e){AB.innerHTML='<p>'+esc(e.message||'')+'</p>';}}});

}
