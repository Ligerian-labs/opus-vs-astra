const PROMPTS={
  "1": "Construis Octopolis, une application locale pour Mac qui montre un disque dur comme une ville en 3D : on la survole, on comprend ce qui prend la place, et on démolit ce qui ne sert plus. Les outils de nettoyage habituels affichent des listes que personne n'a envie d'ouvrir. Celui-ci doit donner envie d'explorer.\n\nLa ville\n- Un dossier est un quartier, ses fichiers sont des bâtiments. Le volume d'un bâtiment est proportionnel à sa taille réelle sur le disque, pour que l'œil compare juste.\n- L'architecture dit le type de fichier (vidéo, code, photo, archive, application), sans dépendre de la couleur seule.\n- Ce qui n'a pas été ouvert depuis un an a l'air abandonné.\n- La ville se construit sous nos yeux pendant l'analyse. On entre dans un quartier d'un clic, et la recherche nous y fait voler.\n- Octopolis désigne les bâtiments à démolir en priorité (caches, node_modules, doublons, vieux exports) et dit pourquoi pour chacun.\n\nLa démolition\n- Elle met les fichiers à la corbeille de macOS, après une confirmation qui liste les chemins et le total. Elle s'annule.\n- L'application ne supprime jamais rien définitivement, ne touche pas aux dossiers système, et précise que la place revient quand on vide la corbeille.\n\nJe vais filmer mon vrai disque : un mode discret remplace tous les noms par de faux noms crédibles. Rien ne sort du Mac.\n\nDirection visuelle : une maquette d'architecte posée sur une table, vraie lumière de fin de journée, matières mates, fenêtres qui s'allument la nuit. Pas de grille néon, pas de dégradé violet, pas de panneaux en verre flouté, pas de boutons en forme de pilule, pas de police à chasse fixe. Interface en français.\n\nC'est terminé quand :\n- l'application analyse mon dossier personnel et reste fluide pendant le survol ;\n- les tailles affichées correspondent à celles de `du` sur cinq dossiers ;\n- une démolition puis une annulation fonctionnent sur un dossier de test que tu crées. Ne démolis rien d'autre ;\n- une seule commande lance le tout.",
  "2": "Crée La Loire sans bruit, un jeu d'exploration 3D jouable dans le navigateur, d'environ quinze minutes.\n\nL'histoire : un matin, la Loire a perdu tous ses sons. Le joueur descend le fleuve en toue, la barque à fond plat et à voile carrée des mariniers, dans une brume épaisse. Il retrouve les sons un par un et les rend au fleuve. Au départ, le jeu est presque muet. À la fin, tout chante ensemble.\n\nLe jeu\n- On navigue au vent et au courant : la voile, le gouvernail, les bancs de sable à éviter. On accoste et on continue à pied.\n- Six lieux à découvrir, chacun avec sa silhouette reconnaissable de loin, sa lumière et sa petite énigme fondée sur l'observation ou l'écoute. Par exemple un village troglodyte, un pont effondré, une île aux hérons, un château à moitié noyé.\n- Chaque son retrouvé dissipe la brume autour du lieu, y ramène la vie et ajoute une couche à la musique.\n- Ni combat, ni chrono, ni flèche d'objectif : c'est le paysage qui guide le joueur.\n- La fin réunit les six sons dans une scène que le joueur aura envie de montrer à quelqu'un.\n\nTout est fabriqué par le code : terrain, eau, brume, végétation, architecture, animaux, sons et musique. Aucun modèle, aucune texture et aucun son téléchargé. Three.js est permis.\n\nDirection visuelle : l'aube sur la Loire, sable pâle, tuffeau, ardoise, eau d'étain, un soleil bas qui traverse la brume. Un rendu peint et cohérent, sans l'aspect low-poly à facettes, sans néon, sans bloom excessif. Textes du jeu en français, réduits au minimum.\n\nC'est terminé quand :\n- tu as joué la partie du début à la fin dans le navigateur, avec les commandes du joueur, sans blocage ;\n- chaque lieu tient comme une image fixe qu'on aurait envie d'encadrer ;\n- le jeu tient 60 images par seconde en 1080p sur ce Mac (M2 Max) ;\n- un nouveau joueur comprend comment naviguer en moins de trente secondes sans lire de notice.",
  "3": "Octopolis est dans ce dossier. Fabrique son film de lancement : 30 secondes, 1920 × 1080, 60 images par seconde, en MP4 avec le son.\n\nIl s'adresse à quelqu'un dont le Mac affiche « Votre disque est presque plein » et qui remet le ménage à demain depuis des mois. À la fin, il doit avoir envie d'ouvrir l'application par curiosité plus que par devoir.\n\n- L'idée à faire passer : ton disque est une ville, et tu ne l'as jamais visitée.\n- Les trois premières secondes doivent arrêter quelqu'un qui fait défiler son fil, même sans le son.\n- La ville et l'interface viennent de la vraie application, lancée sur des données de démonstration. Aucun faux écran, aucun nom de fichier réel.\n- Montre dans l'ordre que tu veux : la ville qui se construit, un quartier abandonné, une démolition, la ville après.\n- À l'écran, six phrases au maximum, en français, de cinq mots ou moins. Aucun chiffre ni avis client inventé.\n- La dernière image tient deux secondes : le nom, et une phrase.\n\nLe film est entièrement généré par du code, image par image, pour que chaque mouvement soit exact. Compose aussi la musique et les bruitages par le code, et cale les coupes et les impacts dessus.\n\nDirection : une caméra qui a du poids, des mouvements qui s'enchaînent d'un plan à l'autre au lieu de fondus, une typographie qui appartient à la ville (posée au sol, accrochée aux façades, éclairée par la même lumière). Pas de texte qui apparaît lettre par lettre, pas de cartes qui flottent en perspective, pas de dégradé en fond, pas de particules décoratives.\n\nC'est terminé quand le fichier dure 30 secondes, que chaque phrase se lit à vitesse normale sur un téléphone, que les coupes tombent sur la musique et qu'aucune image ne saute. Livre le MP4 et la commande qui le régénère.",
  "4": "Réalise Remontoir, un court métrage d'animation d'environ 60 secondes dans Blender, en pilotant Blender par des scripts Python. Blender est installé sur ce Mac (M2 Max, 96 Go de mémoire).\n\nL'histoire, sans un mot : la nuit, dans l'atelier d'un horloger, un petit oiseau mécanique en laiton se réveille sur l'établi. Par la lucarne, il voit passer de vrais oiseaux devant la lune. Il prend son élan, court, bat des ailes, et son ressort s'épuise à un pas du bord. Il se fige. Minuit approche. Toutes les horloges de l'atelier sonnent ensemble, l'établi vibre, un engrenage roule, vient se prendre dans la clé de l'oiseau et la remonte. Il s'envole par la lucarne.\n\nCe qui compte\n- On doit s'attacher à cet oiseau. Il n'a ni bouche ni sourcils : tout passe par la tête, le rythme, les hésitations, le poids.\n- La mécanique est crédible : les engrenages visibles s'engrènent vraiment, la clé tourne quand le ressort se détend, et on comprend sans explication pourquoi il s'arrête puis repart.\n- L'atelier raconte quelqu'un : outils usés, copeaux, tasse froide, horloges toutes différentes.\n- Un vrai découpage de cinéma, avec des valeurs de plan variées, une profondeur de champ choisie et un silence avant minuit.\n\nModélise, texture, éclaire et anime tout toi-même, sans modèle ni texture téléchargés. Lumière : la lune froide par la lucarne, une braise chaude dans le poêle, la poussière dans le rayon. Fabrique la bande-son par le code : tic-tac, mécanismes, carillons, une mélodie discrète à la fin.\n\nCommence par un animatique rapide en basse qualité et règle le jeu et le rythme dessus avant de soigner le rendu. Le rendu final, en 1920 × 1080 à 24 images par seconde, doit tenir en une nuit (8 heures) sur ce Mac : mesure quelques images avant de le lancer, et rends en images séparées pour pouvoir reprendre après une coupure.\n\nC'est terminé quand quelqu'un qui n'a pas lu ce texte peut raconter l'histoire après un seul visionnage, qu'aucun objet n'en traverse un autre et qu'aucune image ne scintille. Livre le MP4, le fichier .blend et une image pour l'affiche."
};
const NAME={o:'Opus 5.6',a:'GPT-6.3 Astra'},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const storageSlot='ligerian.opus-astra.v1';
function savedDuel(){
 const state={votes:{},named:false,flip:{}};
 try{
  const old=JSON.parse(localStorage.getItem(storageSlot));
  state.named=old?.named===true;
  for(const id of ['hero','d1','d2','d3','d4','d5']){
   const side=old?.flip?.[id],vote=old?.votes?.[id];
   if(typeof side==='boolean') state.flip[id]=side;
   if(id!=='hero'&&['a','o','t'].includes(vote))state.votes[id]=vote;
  }
 }catch{}
 return state;
}
const store=savedDuel();
const save=()=>{try{localStorage.setItem(storageSlot,JSON.stringify(store))}catch{}};
const DUELS=[
 {id:'d1',title:'Octopolis, your disk as a city',say:'A Mac app turns folders into districts and files into buildings. These views from the launch films use fictional files.',ask:'Which app would you open?',scenes:[['By day','1a','jpg'],['By night','1b','jpg']],prompt:1},
 {id:'d2',title:'La Loire sans bruit',say:'A 3D game in the browser. The river has lost its sounds, and you sail down it to give them back.',ask:'Which river would you sail?',scenes:[['Setting sail','2sail','mp4'],['The castle','2castle','mp4'],['The ending','2end','mp4']],prompt:2},
 {id:'d3',title:'The launch film',say:'Thirty seconds to make you want Octopolis. Each model filmed its city and wrote the music.',ask:'Which film would you share?',film:'3',prompt:3},
 {id:'d4',title:'Remontoir, the short film',say:'A clockwork bird sees real birds cross the moon and wants to join them. Not one word is spoken.',ask:'Which bird moved you?',film:'4',prompt:4},
 {id:'d5',title:'La Loire, the second pass',say:'Both models got one more request. Keep the game and its puzzles, and take the visuals as far as possible.',ask:'Which one would you show a friend?',scenes:[['Setting sail','6sail','mp4'],['The castle','6castle','mp4'],['The ending','6end','mp4']]}];
DUELS.concat({id:'hero'}).forEach(d=>{if(!(d.id in store.flip))store.flip[d.id]=Math.random()<.5});save();
const who=(id,side)=>(store.flip[id]?'ao':'oa')[side==='l'?0:1];
const media=(w,k,t)=>t==='jpg'?`<img src="m/${w}${k}.jpg" alt="" draggable="false">`:`<video src="m/${w}${k}.mp4" poster="m/${w}${k}.jpg" muted loop playsinline preload="metadata" disablepictureinpicture></video>`;
const stage=id=>`<div class="stage" data-id="${id}"><div class="side r"></div><div class="side l"></div><span class="tag tl"></span><span class="tag tr"></span><div class="line" role="slider" tabindex="0" aria-label="Move the line between left and right" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div></div>`;

$('#duels').innerHTML=DUELS.map((d,i)=>`<section class="duel" id="${d.id}"><div class="head"><h2>${d.title}</h2><p>${d.say}</p></div>${stage(d.id)}
<div class="ctl">${d.film?`<button class="play">Play both</button><input type="range" class="seek" min="0" max="1000" value="0" aria-label="Position in the films"><span class="t">0:00</span><button data-ear="l" aria-pressed="false">Hear left</button><button data-ear="r" aria-pressed="false">Hear right</button>`:d.scenes.map((s,j)=>`<button data-scene="${j}" aria-pressed="${!j}">${s[0]}</button>`).join('')+'<span class="sp"></span>'}<button class="lay" aria-pressed="false">Side by side</button></div>
<div class="vote"><h3>${d.ask}</h3><button data-v="l">Left</button><button class="tie" data-v="t">I can’t decide</button><button data-v="r">Right</button></div>
${d.prompt?`<details><summary>Read the shared creative brief (French)</summary><pre lang="fr">${PROMPTS[d.prompt].replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre></details>`:''}</section>`).join('');

/* the line */
function drag(st){const ln=$('.line',st);const set=v=>{v=Math.max(0,Math.min(100,v));st.style.setProperty('--x',v+'%');ln.setAttribute('aria-valuenow',Math.round(v))};st.set=set;
 const at=e=>{const r=st.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};let on=false;
 st.addEventListener('pointerdown',e=>{if(st.classList.contains('sbs')||e.target.closest('.say')||(e.pointerType==='touch'&&!e.target.closest('.line')))return;on=true;st.touched=true;st.setPointerCapture(e.pointerId);at(e)});
 st.addEventListener('pointermove',e=>on&&at(e));['pointerup','pointercancel'].forEach(n=>st.addEventListener(n,()=>on=false));
 ln.addEventListener('keydown',e=>{const s={ArrowLeft:-4,ArrowRight:4,Home:-100,End:100}[e.key];if(s){e.preventDefault();st.touched=true;set(+ln.getAttribute('aria-valuenow')+s)}})}
$('#herostage').outerHTML=stage('hero');$$('.stage').forEach(drag);

function fill(st,k,t){for(const s of 'lr')$('.side.'+s,st).innerHTML=media(who(st.dataset.id,s),k,t);
 const v=$$('video',st);if(v.length&&!st.film){if(st.seen&&st.motion)v.forEach(x=>x.play().catch(()=>{}))}}
const eye=new IntersectionObserver(es=>es.forEach(e=>{const st=e.target;st.seen=e.isIntersecting;$$('video',st).forEach(v=>{if(!e.isIntersecting)v.pause();else if(!st.film&&st.motion)v.play().catch(()=>{})});if(!e.isIntersecting&&st.film)st.stop?.()}),{threshold:.15});

/* the hero sweeps until someone takes the line */
const hero=$('.stage[data-id=hero]');hero.motion=!calm;fill(hero,'6sail','mp4');eye.observe(hero);hero.set(calm?62:50);
if(!calm){let t0;const sweep=t=>{if(hero.touched)return;t0??=t;hero.set(56+34*Math.sin((t-t0)/2600));requestAnimationFrame(sweep)};requestAnimationFrame(sweep)}

const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
DUELS.forEach(d=>{const sec=$('#'+d.id),st=$('.stage',sec);
 st.motion=!calm;
 if(d.scenes?.[0][2]==='mp4'){
  const control=document.createElement('button');
  control.className='motion';
  const label=()=>{control.textContent=st.motion?'Pause clips':'Play clips'};
  control.onclick=()=>{st.motion=!st.motion;label();$$('video',st).forEach(v=>st.motion?v.play().catch(()=>{}):v.pause())};
  label();$('.lay',sec).before(control);
 }
 if(d.film){st.film=true;fill(st,d.film,'mp4');const [r,l]=$$('video',st),v=[l,r],b=$('.play',sec),sk=$('.seek',sec),out=$('.t',sec);v.forEach(x=>{x.loop=false;x.preload='metadata'});
  const long=()=>(l.duration||0)>=(r.duration||0)?l:r;let on=false,held=false;
  st.stop=()=>{on=false;v.forEach(x=>x.pause());b.textContent='Play both'};
  const go=()=>{if(long().ended||long().currentTime>=long().duration-.05)v.forEach(x=>x.currentTime=0);on=true;b.textContent='Pause';v.forEach(x=>(!Number.isFinite(x.duration)||x.currentTime<x.duration)&&x.play().catch(()=>{}));requestAnimationFrame(tick)};
  const tick=()=>{if(!on)return;if(!v.every(x=>Number.isFinite(x.duration)))return requestAnimationFrame(tick);const a=long(),z=a===l?r:l;if(!z.ended&&Math.abs(a.currentTime-z.currentTime)>.12&&a.currentTime<z.duration)z.currentTime=a.currentTime;if(!held)sk.value=a.currentTime/a.duration*1000;out.textContent=clock(a.currentTime)+' / '+clock(a.duration);a.ended?st.stop():requestAnimationFrame(tick)};
  const ear=s=>{l.muted=s!=='l';r.muted=s!=='r';$$('[data-ear]',sec).forEach(x=>x.setAttribute('aria-pressed',x.dataset.ear===s))};
  $$('[data-ear]',sec).forEach(x=>x.onclick=()=>{ear(x.getAttribute('aria-pressed')==='true'?'':x.dataset.ear);if(!on&&x.getAttribute('aria-pressed')==='true')go()});
  b.onclick=()=>{if(on)st.stop();else{if(l.muted&&r.muted)ear('l');go()}};
  sk.oninput=()=>{if(!v.every(x=>Number.isFinite(x.duration)))return;held=true;const s=sk.value/1000*long().duration;v.forEach(x=>x.currentTime=Math.min(s,x.duration));out.textContent=clock(s)+' / '+clock(long().duration)};sk.onchange=()=>{held=false};
  v.forEach(x=>x.addEventListener('loadedmetadata',()=>{out.textContent='0:00 / '+clock(long().duration||0)}));
 }else{fill(st,d.scenes[0][1],d.scenes[0][2]);$$('[data-scene]',sec).forEach(b=>b.onclick=()=>{$$('[data-scene]',sec).forEach(x=>x.setAttribute('aria-pressed',x===b));const s=d.scenes[b.dataset.scene];fill(st,s[1],s[2])})}
 $('.lay',sec).onclick=e=>{const s=st.classList.toggle('sbs');e.target.setAttribute('aria-pressed',s)};
 $$('[data-v]',sec).forEach(b=>b.onclick=()=>{const v=b.dataset.v;store.votes[d.id]=v==='t'?'t':who(d.id,v);save();draw()});eye.observe(st)});

/* route, names, verdict */
$('.route').innerHTML='<i></i>'+DUELS.map(d=>`<a href="#${d.id}" aria-label="${d.title}" title="${d.title}"></a>`).join('');
(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>$(`.route a[href="#${e.target.id}"]`).classList.toggle('here',e.isIntersecting)),{rootMargin:'-49% 0px -49% 0px'});$$('.duel').forEach(s=>io.observe(s))})();
const words=['no duels','one duel','two duels','three duels','four duels','all five duels'],pic={d1:'1b',d2:'2end',d3:'3',d4:'4p',d5:'6sail'};
function draw(){const n=store.named,votes=store.votes,cast=Object.keys(votes).length;document.body.classList.toggle('named',n);$$('.shownames').forEach(b=>{b.textContent=n?'Hide the names':'Show the names';b.setAttribute('aria-pressed',n)});
 $$('.stage').forEach(st=>[['l','tl','Left'],['r','tr','Right']].forEach(([s,c,t])=>{const e=$('.'+c,st),w=who(st.dataset.id,s);e.dataset.w=w;e.textContent=n?NAME[w]:t}));
 DUELS.forEach((d,i)=>{const v=votes[d.id];$$('#'+d.id+' [data-v]').forEach(b=>{const s=b.dataset.v;b.setAttribute('aria-pressed',!!v&&(s==='t'?v==='t':v===who(d.id,s)));if(s!=='t')b.textContent=n?NAME[who(d.id,s)]:s==='l'?'Left':'Right'});$$('.route a')[i].classList.toggle('done',!!v)});
 const nodes=DUELS.map((d,i)=>votes[d.id]?i:-1);$('.route i').style.width=(Math.max(-1,...nodes)+.5>0?(Math.max(...nodes)+.5)*20:0)+'%';
 const o=Object.values(votes).filter(v=>v==='o').length,a=Object.values(votes).filter(v=>v==='a').length,big=$('#big'),sub=$('#sub'),rv=$('#reveal');
 if(!n){big.textContent=cast<5?'Who made what?':'Your five votes are in.';sub.textContent=cast<5?`You have voted in ${words[cast]}${cast?'':' yet'}. Finish the duels or reveal the names now.`:'See which model made each of your picks.'}
 else{big.textContent=!cast?'Now you know.':o===a?'You could not separate them.':(o>a?NAME.o:NAME.a)+' is your winner.';sub.textContent=cast?`Opus 5.6 took ${words[o]}, GPT-6.3 Astra took ${words[a]}${cast-o-a?`, and you left ${words[cast-o-a]} undecided`:''}.`:'The names are on every duel. You can still go back and vote.'}
 rv.hidden=n;$('#again').hidden=!cast;const p=$('.picks');p.classList.toggle('on',cast>0);p.innerHTML=DUELS.filter(d=>votes[d.id]).map((d,i)=>{const v=votes[d.id],w=v==='t'?'o':v;return `<figure style="--i:${i}"><img src="m/${w}${pic[d.id]}.jpg" alt=""><figcaption>${d.title}<b>${v==='t'?'Undecided':NAME[v]}</b></figcaption></figure>`}).join('');}
$$('.shownames').forEach(b=>b.onclick=()=>{store.named=!store.named;save();draw()});
$('#reveal').onclick=()=>{store.named=true;save();draw();$('.verdict').scrollIntoView()};
$('#again').onclick=()=>{store.votes={};store.named=false;DUELS.concat({id:'hero'}).forEach(d=>store.flip[d.id]=Math.random()<.5);save();location.hash='';location.reload()};
draw();

/* the race, to scale */
const RACE=[['Octopolis',125,29,0,345044,51500],['La Loire',296,47,0,992040,70000],['The launch film',92,25,0,232417,32908],['Remontoir',899,117,505,920598,68848],['La Loire, version 2',556,52,0,1943192,50767]];
const hm=m=>Math.round(m)<60?Math.round(m)+' min':Math.floor(Math.round(m)/60)+' h '+String(Math.round(m)%60).padStart(2,'0'),nf=new Intl.NumberFormat('en');let mode='time',raf=0;
$('#lanes').innerHTML=RACE.map(r=>`<div class="lane"><b>${r[0]}</b><div class="bars"><div class="b" style="--c:var(--opus)"><i></i><span></span></div><div class="b" style="--c:var(--astra)"><i></i><u></u><span></span></div></div></div>`).join('');
function race(m){const T=mode==='time',max=T?899:1943192;$$('.lane').forEach((l,i)=>{const r=RACE[i],[bo,ba]=$$('.b',l),put=(b,v,wait,end,full)=>{const w=x=>x/max*100+'%';$('i',b).style.width=w(v);const u=$('u',b);if(u)u.style.width=w(wait);const s=$('span',b);s.textContent=full;b.classList.toggle('in',(v+wait)/max>.86);b.title=full};
  if(T){const o=Math.min(m,r[1]),wait=r[3]?Math.max(0,Math.min(m-35,r[3])):0,a=Math.min(m-wait,r[2]);put(bo,o,0,r[1],hm(o));put(ba,a,wait,r[2],hm(a))}
  else{put(bo,r[4],0,0,nf.format(r[4]));put(ba,r[5],0,0,nf.format(r[5]))}});$('.clock').textContent=T?hm(m):'';$('#wait').hidden=!T}
function run(){cancelAnimationFrame(raf);if(mode!=='time'||calm)return race(899);let t0;const f=t=>{t0??=t;const p=Math.min(1,(t-t0)/9000);race(899*p);if(p<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
$$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;$$('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#run').hidden=mode!=='time';cancelAnimationFrame(raf);race(899)});
$('#run').onclick=run;race(899);let ran=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!ran){ran=true;run()}},{threshold:.4}).observe($('.race'));
