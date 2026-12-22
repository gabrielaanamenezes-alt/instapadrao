/* Jogo "Complete a lei" + resultado do simulado contado por voz ou texto. Recebe do index.html o objeto S com dados e utilidades. */

/* Entende "errei a 14, a 20 e a 29, deixei em branco a 37". Devolve {e, b, de, ate, fora}; fora = números que não existem no simulado. */
function lerResultado(txt, max) {
 const U={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,catorze:14,quatorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19};
 const DZ={vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90},CE={cem:100,cento:100,duzentos:200,duzentas:200,trezentos:300,trezentas:300};
 const OR={primeira:1,segunda:2,terceira:3,quarta:4,quinta:5,sexta:6,setima:7,oitava:8,nona:9,decima:10};
 const w=String(txt).toLowerCase().replace(/[ªº°]/g,"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/\d+|[a-z]+|[,;.:]/g)||[];
 const k=[];for(let i=0;i<w.length;i++){const x=w[i];
  if(/^\d+$/.test(x)){k.push(+x);continue}
  if(x in CE){let n=CE[x];if(w[i+1]==="e"&&w[i+2] in DZ){n+=DZ[w[i+2]];i+=2;if(w[i+1]==="e"&&U[w[i+2]]<10){n+=U[w[i+2]];i+=2}}else if(w[i+1]==="e"&&w[i+2] in U){n+=U[w[i+2]];i+=2}k.push(n);continue}
  if(x in DZ){let n=DZ[x];if(w[i+1]==="e"&&U[w[i+2]]<10){n+=U[w[i+2]];i+=2}k.push(n);continue}
  if(x==="um"||x==="uma"){if(/^(questao|item|numero|a|o)$/.test(w[i-1]||""))k.push(1);continue}
  if(x in U){k.push(U[x]);continue}
  if(x in OR&&!(x==="segunda"&&w[i+1]==="feira")&&w[i+1]!=="parte"&&w[i+1]!=="vez"){k.push(OR[x]);continue}
  k.push(x)}
 const e=new Set,b=new Set,fora=[];let m="e",de=1,ate=max;
 const bota=n=>{if(n<1||n>max){fora.push(n);return}e.delete(n);b.delete(n);if(m==="e")e.add(n);else if(m==="b")b.add(n)};
 for(let i=0;i<k.length;i++){const x=k[i];
  if(typeof x==="string"){if(/^(errei|errad[ao]s?|erros?)$/.test(x))m="e";else if(/^(brancos?|pulei|respondi|sabia)$/.test(x))m="b";else if(/^(acertei|acertos?|cert[ao]s?)$/.test(x))m="a";continue}
  const p=k[i-1],p2=k[i-2],s=k[i+1];
  if(/^(questoes|itens|pontos|perguntas|erradas|certas|acertos|erros)$/.test(s||""))continue;
  let j0=i-1;while(/^(a|o|da|do|questao|item|numero)$/.test(k[j0]||""))j0--;
  if(k[j0]==="ate"&&typeof k[j0-1]!=="number"){if(x>=1&&x<=max)ate=x;continue}
  if(k[j0]==="partir"){if(x>=1&&x<=max)de=x;continue}
  /* "errei 5 e deixei 2": é quantidade, não número de questão, se ela lista os erros depois */
  if(/^(errei|deixei)$/.test(p||"")&&(p==="deixei"&&s==="em"||/^(errei|deixei|e|,|\.)$/.test(s||"")&&k.slice(i+1,i+4).some(y=>/^(deixei|errei|acertei)$/.test(y)))&&k.slice(i+1).some((y,q,z)=>/^(errei|deixei)$/.test(y)&&z.slice(q+1,q+9).some(o=>typeof o==="number")&&z.slice(q+1,q+7).some(o=>/^(a|foi|foram)$/.test(o))))continue;
  if(s==="acertei"||s==="eu"&&k[i+2]==="acertei"){i+=s==="eu"?2:1;continue}
  if((s==="ate"||s==="ao"||s==="a"&&/^(de|do|da)$/.test(p||""))&&k.slice(i+2,i+4).some(y=>typeof y==="number")){const j=typeof k[i+2]==="number"?i+2:i+3;if(k[j]>x&&k[j]<=max){for(let n=x;n<=k[j];n++)bota(n);i=j;continue}}
  bota(x)}
 return{e:[...e].sort((a,c)=>a-c),b:[...b].sort((a,c)=>a-c),de,ate,fora}}

function Jogo(S) {
const {SUB,T,esc,lcls,mix}=S,TAM=10,DIAS=[1,3,7,15,30],$=s=>document.querySelector(s);
const TEMAS=window.TEMAS;let SIM=[],falhou=false,R=null,tema="tudo",rep=null,ouv=null,dict=null,ia=null,criando="";
const DISC={lodf1:"lodf"};
fetch("simulados.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{SIM=j;S.render()}).catch(()=>{falhou=true});
if(window.claude?.use){window.claude.use("dictation").then(d=>{dict=d||null;if(!d)return;
  d.onPartial(({text})=>{const p=$("#r-parc");if(p)p.textContent=text});
  d.onFinal(({text})=>{const t=$("#r-txt"),p=$("#r-parc");if(p)p.textContent="";if(t)t.value=(t.value+" "+text).trim()});
  d.onState(({state})=>{ouv=state==="listening";const m=$("#r-mic");if(m)m.textContent=ouv?"⏹ Parar de ouvir":"🎤 Falar"});const m=$("#r-mic"),n=$("#r-dica");if(m)m.hidden=false;if(n)n.hidden=true}).catch(()=>{});
 window.claude.use("sample").then(s=>{ia=s||null}).catch(()=>{})}

/* resultados: os que ela já contou no chat vêm no simulados.json; os novos ficam no banco (k:"s") */
const regs=id=>S.of("s").filter(x=>x.sim===id).sort((a,b)=>a.id<b.id?-1:1);
const ultimo=s=>{const r=regs(s.id);return r.length?r[r.length-1]:s.e.length+s.b.length?{e:s.e,b:s.b,de:1,ate:s.q.length}:null};
const errados=()=>{const x=new Set;SIM.forEach(s=>{[...s.e,...s.b].forEach(n=>x.add(s.id+":"+n));regs(s.id).forEach(r=>[...r.e,...r.b].forEach(n=>x.add(s.id+":"+n)))});return x};
function baralho(){const er=errados(),tem=new Set,L=[];
 TEMAS.forEach(t=>t.cartas.forEach(([id,g,f,ok,no,why,art,q])=>{const ref=q.map(x=>typeof x==="number"?t.id+":"+x:x);ref.forEach(x=>tem.add(x));
  L.push({doc:"complete-"+t.id+"-"+id,c:id,t:t.id,tema:t.id,rot:t.grupos[g],f,ok,no,why,art,ref,pri:ref.some(x=>er.has(x))})}));
 S.of("x").forEach(x=>{const ref=x.ref||[];ref.forEach(r=>tem.add(r));L.push({doc:"complete-"+x.id,c:x.id,t:"ia",tema:x.tema,rot:nomeTema(x.tema),f:x.f,ok:x.ok,no:x.no,why:x.why,art:"",ref,pri:true,ia:true})});
 /* item errado sem frase pronta: entra como Certo ou Errado */
 SIM.forEach(s=>s.q.forEach((q,i)=>{const r=s.id+":"+(i+1);if(er.has(r)&&!tem.has(r))L.push({doc:"complete-ce-"+s.id+"-"+(i+1),c:r,t:"ce",tema:s.tema,rot:q.a,f:q.i,tx:q.tx,ok:q.g==="C"?"Certo":"Errado",no:[q.g==="C"?"Errado":"Certo"],why:q.c,art:"",ref:[r],pri:true,ce:true})}));
 return L}
const nomeTema=t=>TEMAS.find(x=>x.id===t)?.nome||SUB[t]?.s||"Outros";
const P=c=>S.docs()[c.doc],niv=c=>P(c)?.n||0,vence=c=>P(c)&&P(c).due<=S.today();

function ipe(L){const N=Math.max(L.length,1),z=Math.min(1.5,Math.sqrt(94/N));
 return `<svg viewBox="0 0 800 350" role="img" aria-label="Ipê-amarelo com ${L.filter(c=>niv(c)>0).length} de ${L.length} flores abertas"><defs><g id="fl"><circle cx="0" cy="-8" r="7.5"/><circle cx="7.6" cy="-2.5" r="7.5"/><circle cx="4.7" cy="6.5" r="7.5"/><circle cx="-4.7" cy="6.5" r="7.5"/><circle cx="-7.6" cy="-2.5" r="7.5"/><circle r="3.6" fill="#c9670c"/></g></defs>
<g fill="var(--far)"><rect x="-1200" y="312" width="3200" height="40"/><rect x="82" y="196" width="17" height="118"/><rect x="106" y="196" width="17" height="118"/><rect x="-60" y="296" width="330" height="18"/><path d="M-20 296a40 26 0 0 1 80 0z"/><path d="M150 270h100a50 26 0 0 1-100 0z"/></g>
<path d="M-1200 332Q400 312 2000 332V360H-1200z" fill="var(--soil)"/>
<g fill="none" stroke="var(--bark)" stroke-linecap="round"><path d="M402 338C396 290 408 262 400 214" stroke-width="24"/><path d="M400 232C370 190 300 188 236 150M402 226C430 180 500 190 566 146M400 220C396 160 404 120 398 70" stroke-width="13"/><path d="M318 184C300 150 290 120 296 84M262 162C230 164 200 176 178 166M486 184C506 150 512 120 504 82M530 166C570 172 600 178 624 164M399 150C370 120 356 90 350 56M400 140C430 112 440 84 448 52M350 200C330 215 300 226 270 224M450 196C480 216 510 224 536 222" stroke-width="7"/></g>
${L.map((c,i)=>{const r=Math.sqrt((i+.6)/N),a=i*2.39996,x=(400+Math.cos(a)*r*255).toFixed(1),y=(150+Math.sin(a)*r*118).toFixed(1),n=niv(c);return n?`<use href="#fl" fill="${n>2?"#ffcb1f":"#ffdf6b"}" transform="translate(${x} ${y}) rotate(${i*37%72}) scale(${((n>2?1.45:1.1)*z).toFixed(2)})"/>`:`<circle cx="${x}" cy="${y}" r="${(4.5*z).toFixed(1)}" fill="var(--bark)" opacity=".75"/>`}).join("")}</svg>`}

function vJogo(){if(R)return R.fim?vFim():vCarta();
 const A=baralho(),ts=[...new Set(A.map(c=>c.tema))];if(tema!=="tudo"&&!ts.includes(tema))tema="tudo";
 const L=tema==="tudo"?A:A.filter(c=>c.tema===tema),ab=L.filter(c=>niv(c)>0).length,rev=L.filter(vence).length,er=L.filter(c=>c.pri&&!niv(c)).length;
 return `<div class="j-hero"><h1>Complete a lei</h1><p>${tema==="tudo"?"Todas as matérias":esc(nomeTema(tema))}. Cada regra que você acerta abre uma flor.</p>${ipe(L)}<div class="j-soil"><div class="j-nums"><div><b>${ab}/${L.length}</b>flores abertas</div><div><b>${rev}</b>para revisar hoje</div><div><b>${er}</b>dos seus erros para treinar</div></div><button class="j-go" id="j-go" data-g="ir">Jogar ${TAM} frases</button></div></div>
 <div class="row"><button class="p" id="j-rep" data-g="contar">🎤 Contar o que errei</button></div>${falhou?`<p class="bad">Não consegui carregar os simulados. Feche e abra de novo.</p>`:""}
 <h2>Escolha a matéria</h2>${["tudo",...ts].map(t=>{const l=t==="tudo"?A:A.filter(c=>c.tema===t),a=l.filter(c=>niv(c)>0).length;return `<button class="j-tema ${t===tema?"on":""}" id="jt-${esc(t)}" data-g="tema" data-v="${esc(t)}" aria-pressed="${t===tema}"><span>${t==="tudo"?"Todas misturadas":esc(nomeTema(t))}<em>${a} de ${l.length}</em></span><span class="bar" style="--c:#e0a800"><i style="width:${a/l.length*100}%"></i></span></button>`}).join("")}
 <p class="mut">Errou: a frase volta na mesma rodada e no dia seguinte. Acertou: volta em 3, 7, 15 e 30 dias.</p>`}

function comeca(ref){const A=baralho(),L=ref?A.filter(c=>c.ref.some(r=>ref.has(r))):tema==="tudo"?A:A.filter(c=>c.tema===tema),nv=L.filter(c=>!P(c));
 const q=[...mix(L.filter(vence)).sort((a,b)=>P(a).due<P(b).due?-1:1),...mix(nv.filter(c=>c.pri)),...mix(nv.filter(c=>!c.pri)),...mix(L.filter(c=>P(c)&&!vence(c))).sort((a,b)=>niv(a)-niv(b))].slice(0,TAM);
 if(!q.length)return S.say("Ainda não há frases aqui.");
 R={q,i:0,tot:q.length,ok:0,err:[],feitas:[],ref};abre();S.ir("jogo")}
function abre(){const c=R.q[R.i];R.alts=c.ce?["Certo","Errado"]:mix([c.ok,...c.no]);R.show=!!c.ce;R.sel=null}
function vCarta(){const c=R.q[R.i],dep=R.sel!==null,ac=R.sel===c.ok,[a,b]=c.ce?[c.f,""]:c.f.split("{}"),v=R.feitas.includes(c.doc)&&!(dep&&R.nova);
 return `<div class="j-play"><div class="j-top"><button class="s" id="j-sair" data-g="sair">Sair</button><div class="j-bar"><i style="width:${(R.i+(dep?1:0))/R.q.length*100}%"></i></div><b>${R.i+1} de ${R.q.length}</b></div><div class="j-sheet"><p class="mut">${esc(nomeTema(c.tema))}${v?" · de novo":""}${c.ia?" · frase criada pela IA":""}${c.ce?" · certo ou errado":""}</p>${c.tx?`<p class="mut"><i>${esc(c.tx)}</i></p>`:""}
 <p class="j-fr">${esc(a)}${c.ce?"":dep?`<span class="j-fill">${esc(c.ok)}</span>`:`<span class="j-gap" role="img" aria-label="lacuna"></span>`}${esc(b)}</p>
 ${!R.show&&!dep?`<p class="mut">Tente lembrar antes de olhar.</p><button class="p j-b" id="j-ver" data-g="ver">Ver alternativas</button>`:R.alts.map((x,i)=>`<button class="j-alt ${dep?(x===c.ok?"c":x===R.sel?"w":""):""}" id="ja${i}" data-g="alt" data-v="${i}" ${dep?"disabled":""}>${esc(x)}${dep&&x===c.ok?" (certa)":dep&&x===R.sel?" (sua resposta)":""}</button>`).join("")+(dep?"":`<button class="j-b j-ns" id="j-ns" data-g="ns">Não sei</button>`)}
 ${dep?`<div class="j-why ${ac?"":"w"}" role="status"><b>${ac?"Certa":R.sel===""?"Agora você sabe":"Errada"}</b>${esc(c.why)}${c.art?` <span class="mut">(${esc(c.art)})</span>`:""}</div><button class="p j-b" id="j-prox" data-g="prox">${R.i+1<R.q.length?"Próxima":"Ver resultado"}</button>${c.ia?`<button class="j-b j-ns" id="j-tira" data-g="tira">Esta frase está errada, tirar do jogo</button>`:""}`:""}</div></div>`}
function responde(x){const c=R.q[R.i];if(R.sel!==null)return;R.sel=x;const ac=x===c.ok,o=P(c),v=o||{n:0,a:0,e:0};R.nova=!R.feitas.includes(c.doc);let nd=null;
 if(R.nova){R.feitas.push(c.doc);const conta=!o||vence(c)||!v.n;
  if(ac){R.ok++;const n=conta?Math.min(v.n+1,4):v.n;nd={n,due:conta?S.add(S.today(),DIAS[n]):o.due,a:v.a+1,e:v.e}}else{R.err.push(c);nd={n:0,due:S.add(S.today(),1),a:v.a,e:v.e+1}}}
 if(!ac)R.q.push(c);
 if(nd)S.save(c.doc,{k:"complete",t:c.t,c:c.c,...nd});else S.render();
 const p=$("#j-prox");if(p){p.focus({preventScroll:true});p.scrollIntoView({block:"nearest"})}}
function vFim(){const e=R.err;return `<div class="j-hero"><h1>${R.ok} de ${R.tot} de primeira</h1><p>${e.length?"O que você errou volta amanhã.":"Rodada sem erro. Tudo volta mais para a frente, para fixar."}</p>${ipe(baralho().filter(c=>tema==="tudo"||c.tema===tema))}<div class="j-soil"><button class="j-go" id="j-mais" data-g="mais">Jogar mais ${TAM}</button></div></div>
 ${e.length?`<h2>Leia estas mais uma vez</h2>${e.map(c=>{const[a,b]=c.ce?[c.f+" ",""]:c.f.split("{}");return `<div class="card">${esc(a)}<span class="j-fill">${esc(c.ok)}</span>${esc(b)}<div class="mut">${esc(c.why)}</div></div>`}).join("")}`:""}<div class="row"><button id="j-ini" data-g="sair">Voltar ao início do jogo</button></div>`}

/* contar o resultado */
function contar(sim){rep=null;S.sheet(`<h2 style="margin-top:0">O que você errou?</h2><label>Simulado<select id="r-sim">${SIM.map(s=>`<option value="${s.id}" ${s.id===sim?"selected":""}>${esc(s.nome)} (${s.q.length} itens)</option>`).join("")}<option value="outro" ${sim==="outro"?"selected":""}>Outras questões (QConcursos, aula, livro)</option></select></label>
 <label id="r-lab" for="r-txt"></label><textarea id="r-txt" rows="5"></textarea><p class="mut" id="r-parc" style="margin:0 0 6px"></p>
 <p class="mut" id="r-dica" ${dict?"hidden":""}>Para falar: toque no campo acima e depois no 🎤 do teclado do celular.</p>
 <div class="row"><button id="r-mic" data-g="mic" ${dict?"":"hidden"}>🎤 Falar</button><button class="p" id="r-ok" data-g="entender">Entender</button><button data-close="1">Cancelar</button></div>`);dicas()}
function dicas(){const o=$("#r-sim").value==="outro";$("#r-lab").textContent=o?"Conte o que você errou, uma questão de cada vez, com o que ela dizia":"Fale os números que errou e os que deixou em branco";
 $("#r-txt").placeholder=o?"Ex.: errei uma de SUS que dizia que a CIB é vinculada ao Ministério da Saúde. Fiz 20, acertei 15 e errei 5.":"Ex.: errei a 14, a 20 e a 29. Deixei em branco a 37 e a 38."}
async function entender(b){const txt=$("#r-txt").value.trim(),id=$("#r-sim").value;if(ouv)dict?.stop?.().catch(()=>{});if(!txt)return S.say("Fale ou escreva primeiro.");
 if(id==="outro")return livre(txt,b);
 const s=SIM.find(x=>x.id===id),l=lerResultado(txt,s.q.length);rep={s,st:s.q.map((_,i)=>l.e.includes(i+1)?"e":l.b.includes(i+1)?"b":"a"),de:l.de,ate:l.ate,fora:l.fora,d:S.today()};confere()}
const conta=r=>{const f=r.st.slice(r.de-1,r.ate);return{a:f.filter(x=>x==="a").length,e:f.filter(x=>x==="e").length,b:f.filter(x=>x==="b").length}};
const linha=()=>{const c=conta(rep);return `<b class="bad">${c.e} ${c.e===1?"errada":"erradas"}</b> · <b class="warn">${c.b} em branco</b> · <b class="ok">${c.a} ${c.a===1?"certa":"certas"}</b>`};
const jaTem=()=>{const c=conta(rep);return S.logs().some(x=>x.t===rep.s.t&&x.a===c.a&&x.e===c.e&&(x.b||0)===c.b)};
function confere(){const s=rep.s,n=s.q.length;S.sheet(`<h2 style="margin-top:0">Confira o que eu entendi</h2><p style="margin:0 0 4px"><b>${esc(s.nome)}</b></p><p id="r-cont" role="status" style="margin:0 0 8px">${linha()}</p>${rep.fora.length?`<p class="bad">Não achei neste simulado: ${rep.fora.map(esc).join(", ")}. Marque na grade, se faltou alguma.</p>`:""}
 <p class="mut" style="margin:0 0 6px">Toque no número para corrigir: certa → errada → em branco.</p><div class="j-grid">${rep.st.map((x,i)=>`<button class="${x}" id="q${i}" data-g="q" data-v="${i}" aria-label="${rot(i)}">${i+1}</button>`).join("")}</div>
 <div class="three" style="margin-top:12px"><label>Fiz da questão<input type="number" inputmode="numeric" id="r-de" min="1" max="${n}" value="${rep.de}"></label><label>até a<input type="number" inputmode="numeric" id="r-ate" min="1" max="${n}" value="${rep.ate}"></label><label>Data<input type="date" id="r-d" max="${S.today()}" value="${rep.d}"></label></div>
 <label class="chk"><input type="checkbox" id="r-log" ${jaTem()?"":"checked"} style="--c:var(--pri)"><span>Somar também na aba Questões<span class="mut" style="display:block;font-weight:400">${jaTem()?"Desmarquei porque este mesmo placar já está registrado lá.":"Assim você não precisa digitar o placar."}</span></span></label>
 <div class="row"><button class="p" id="r-salva" data-g="salvar">Salvar e ver panorama</button><button data-g="volta" data-v="${s.id}">Contar de novo</button></div>`)}
const rot=i=>`Questão ${i+1}: ${{a:"certa",e:"errada",b:"em branco"}[rep.st[i]]}`;
async function salvar(b){const c=conta(rep),s=rep.s,f=x=>rep.st.map((y,i)=>y===x&&i+1>=rep.de&&i+1<=rep.ate?i+1:0).filter(Boolean);if(rep.de>rep.ate)return S.say("Confira de qual até qual questão você fez.");
 if(!rep.d||rep.d>S.today())return S.say("Escolha uma data até hoje.");b.disabled=true;const log=$("#r-log").checked,r={k:"s",sim:s.id,d:rep.d,de:rep.de,ate:rep.ate,e:f("e"),b:f("b")};
 if(!await S.save("s-"+S.uid(),r)){b.disabled=false;return}
 if(log&&c.a+c.e+c.b)await S.save("l-"+S.uid(),{k:"l",t:s.t,tipo:"treino",d:rep.d,a:c.a,e:c.e,b:c.b});
 /* regra que já tinha flor e foi errada de novo: fecha e volta hoje */
 const set=new Set([...r.e,...r.b].map(n=>s.id+":"+n));for(const k of baralho())if(k.ref.some(x=>set.has(x))&&P(k)&&(P(k).n||P(k).due>S.today()))await S.save(k.doc,{...P(k),n:0,due:S.today()});
 panorama(s.id);criar(s.id)}

function panorama(id){const s=SIM.find(x=>x.id===id),r=s&&ultimo(s);if(!r)return;const E=new Set(r.e),B=new Set(r.b),G={};let a=0,cs=0;
 s.q.forEach((q,i)=>{const n=i+1;if(n<r.de||n>r.ate)return;const g=G[q.a]=G[q.a]||{a:0,e:0,b:0};if(E.has(n)){g.e++;if(q.g==="E")cs++}else if(B.has(n))g.b++;else{g.a++;a++}});
 const p=S.pf(a,E.size,B.size),gs=Object.entries(G).map(([n,x])=>[n,S.pf(x.a,x.e,x.b)]).sort((x,y)=>x[1].pl-y[1].pl||y[1].q-x[1].q),ce=E.size-cs,sem=faltam(id).length;
 S.sheet(`<h2 style="margin-top:0">${esc(s.nome)}</h2>${S.duo(p)}<p style="margin:8px 0">${p.a} certas − ${p.e} erradas = <b>${p.liq} pontos</b> de ${p.q}${p.b?`, com ${p.b} em branco`:""}.</p>
 ${E.size>4?`<div class="card" style="--c:var(--pri)"><b>${cs>ce?"A pegadinha está te pegando":ce>cs?"Você está desconfiando demais":"Seus erros estão divididos"}</b><div class="mut">Em ${cs} de ${E.size} erros o item era Errado e você marcou Certo. Em ${ce}, o item era Certo e você marcou Errado.</div></div>`:""}
 <div class="row"><button class="p" id="p-jogar" data-g="erros" data-v="${id}">Jogar o que errei</button><button data-g="contar" data-v="${id}">Refazer o resultado</button></div>${sem?`<p class="mut" id="p-ia">${criando||`${sem} ${sem===1?"questão entra":"questões entram"} no jogo como Certo ou Errado, porque ainda não ${sem===1?"tem":"têm"} frase com lacuna.`}</p>${ia&&!criando?`<div class="row"><button id="p-criar" data-g="criar" data-v="${id}">Criar as frases com lacuna</button></div>`:""}`:""}
 <h2>Do mais fraco ao mais forte</h2><table><tr><th>Assunto</th><th class="n">Acertos</th><th class="n">Líquida</th></tr>${gs.map(([n,x])=>`<tr><td>${esc(n)}</td><td class="n">${x.a}/${x.q}</td><td class="n"><b class="${lcls(x.pl)}">${x.pl}%</b></td></tr>`).join("")}</table>
 <h2>O que revisar</h2>${[...r.e,...r.b].sort((x,y)=>x-y).map(n=>{const q=s.q[n-1];return `<details class="item"><summary>${n}. ${E.has(n)?`<span class="bad">errou</span>`:`<span class="warn">em branco</span>`} · gabarito ${q.g==="C"?"Certo":"Errado"}</summary><p style="margin:6px 0">${esc(q.i)}</p><p class="mut" style="margin:0">${esc(q.c)}</p></details>`}).join("")||`<p class="mut">Nada: você acertou tudo.</p>`}<div class="row"><button data-close="1">Fechar</button></div>`);$("#sheet").scrollTop=0}

/* IA: cria frases com lacuna, sempre a partir do item e do gabarito comentado do simulado */
const cob=()=>{const t=new Set;TEMAS.forEach(m=>m.cartas.forEach(c=>c[7].forEach(x=>t.add(typeof x==="number"?m.id+":"+x:x))));S.of("x").forEach(x=>(x.ref||[]).forEach(r=>t.add(r)));return t};
const faltam=id=>{const t=cob(),er=errados(),s=SIM.find(x=>x.id===id);return s.q.map((_,i)=>i+1).filter(n=>er.has(id+":"+n)&&!t.has(id+":"+n))};
const boa=c=>c&&typeof c.frase==="string"&&c.frase.split("{}").length===2&&typeof c.certa==="string"&&c.certa.trim()&&Array.isArray(c.erradas)&&c.erradas.length===3&&new Set([c.certa,...c.erradas].map(x=>String(x).trim().toLowerCase())).size===4;
const REGRAS=`Cada carta é uma frase VERDADEIRA e curta com uma única lacuna escrita {} no ponto que a banca Cebraspe costuma trocar (número, prazo, quórum, órgão, classificação, conceito). "certa" completa a frase; "erradas" são 3 trocas plausíveis, inequivocamente falsas, no mesmo formato gramatical da certa. "explicacao" tem até 25 palavras e ajuda a memorizar. A frase não pode entregar a resposta. Português do Brasil.`;
const msgIA=x=>x?.code==="not_granted"?"Sem a permissão para usar o Claude, as questões continuam como Certo ou Errado.":"Não consegui criar as frases agora. Tente de novo mais tarde.";
async function criar(id){if(!ia||criando)return;const s=SIM.find(x=>x.id===id),f=faltam(id);if(!f.length)return;let n=0,av="";const diz=t=>{const p=$("#p-ia");if(p)p.textContent=t;const c=$("#p-criar");if(c)c.hidden=true};
 criando="Criando as frases com lacuna…";diz(criando);
 try{for(let i=0;i<f.length;i+=8){const l=f.slice(i,i+8);criando=`Criando as frases com lacuna… ${n} de ${f.length}`;diz(criando);
  const j=await ia.json(`Crie uma carta de memorização para cada item de simulado abaixo. ${REGRAS} Use SOMENTE o que está no item, no gabarito e no comentário; não acrescente fatos na frase, na certa ou na explicação. Se o gabarito for E, a frase deve afirmar a regra correta do comentário.\nItens:\n${JSON.stringify(l.map(k=>({n:k,item:s.q[k-1].i,gabarito:s.q[k-1].g,comentario:s.q[k-1].c})))}\nResponda só com JSON: [{"n":1,"frase":"...{}...","certa":"...","erradas":["...","...","..."],"explicacao":"..."}]`);
  for(const c of Array.isArray(j)?j:[])if(boa(c)&&l.includes(+c.n)&&!cob().has(id+":"+c.n)){await S.save("x-"+S.uid(),{k:"x",tema:s.tema,ref:[id+":"+c.n],f:c.frase,ok:c.certa,no:c.erradas.map(String),why:String(c.explicacao||s.q[c.n-1].c)});n++}}
  av=n?`Pronto: ${n} ${n===1?"frase criada":"frases criadas"} a partir do gabarito comentado.`:"Não consegui criar as frases agora."}catch(x){av=(n?`${n} frases criadas. `:"")+msgIA(x)}
 criando="";diz(av)}
let novas=null;
async function livre(txt,b){if(!ia)return S.say("Aqui não consigo criar frases. Abra o sistema pelo navegador, em claude.ai.");
 b.disabled=true;b.textContent="Entendendo…";
 try{const j=await ia.json(`Uma candidata ao concurso de nutricionista da SES-DF 2026 (banca Cebraspe) contou, por voz, questões que errou ou não soube em outros materiais. O texto pode ter erros de transcrição. Crie uma carta para cada questão descrita. ${REGRAS} Se não tiver certeza da regra, não crie a carta e escreva a dúvida em "duvidas". Não invente questões que ela não citou.\nCampo "tema": um destes códigos: ${Object.entries(SUB).map(([k,v])=>k+" = "+v.n).join("; ")}.\nSe ela disser quantas fez, acertou, errou ou deixou em branco, preencha "placar" com números inteiros; senão, null.\nTexto dela: ${JSON.stringify(txt.slice(0,6000))}\nResponda só com JSON: {"cartas":[{"tema":"sus","frase":"...{}...","certa":"...","erradas":["...","...","..."],"explicacao":"..."}],"placar":{"tema":"sus","a":0,"e":0,"b":0},"duvidas":["..."]}`);
  const cs=(j?.cartas||[]).filter(boa).map(c=>({...c,tema:SUB[c.tema]?c.tema:"nut"})),pl=j?.placar,n=x=>Math.max(0,Math.floor(Number(x)||0));
  novas={cs,pl:pl&&SUB[pl.tema]&&n(pl.a)+n(pl.e)+n(pl.b)?{t:"mix."+pl.tema,a:n(pl.a),e:n(pl.e),b:n(pl.b)}:null};
  S.sheet(`<h2 style="margin-top:0">Foi isso que você errou?</h2><p class="mut">A IA escreveu estas frases com o que você contou. Confira com o seu material e desmarque a que estiver errada.</p>${cs.map((c,i)=>{const[x,y]=c.frase.split("{}");return `<label class="chk item"><input type="checkbox" id="nv${i}" checked style="--c:var(--pri)"><span style="font-weight:400"><span class="mut">${esc(SUB[c.tema].s)}</span><br>${esc(x)}<span class="j-fill">${esc(c.certa)}</span>${esc(y)}<br><span class="mut">${esc(c.explicacao||"")}</span></span></label>`}).join("")||`<p>Não consegui montar nenhuma frase. Conte o que a questão dizia, não só o número.</p>`}
  ${(j?.duvidas||[]).length?`<div class="card" style="--c:var(--warn)"><b>Fiquei em dúvida</b>${j.duvidas.map(d=>`<div class="mut">${esc(d)}</div>`).join("")}</div>`:""}${novas.pl?`<label class="chk item"><input type="checkbox" id="nvp" checked style="--c:var(--pri)"><span>Somar na aba Questões: ${novas.pl.a} certas, ${novas.pl.e} erradas, ${novas.pl.b} em branco (${esc(SUB[novas.pl.t.slice(4)].s)})</span></label>`:""}
  <div class="row">${cs.length||novas.pl?`<button class="p" id="nv-ok" data-g="aceitar">Salvar</button>`:""}<button data-g="contar" data-v="outro">Contar de novo</button><button data-close="1">Fechar</button></div>`)}
 catch(x){b.disabled=false;b.textContent="Entender";S.say(x?.code==="not_granted"?"Preciso da sua permissão para usar o Claude aqui.":"Não consegui entender agora. Tente de novo em instantes.")}}
async function aceitar(b){b.disabled=true;let n=0;const mk=novas.cs.map((_,i)=>$("#nv"+i).checked),pl=novas.pl&&$("#nvp").checked;
 for(let i=0;i<novas.cs.length;i++)if(mk[i]){const c=novas.cs[i];if(!await S.save("x-"+S.uid(),{k:"x",tema:c.tema,ref:[],f:c.frase,ok:c.certa,no:c.erradas.map(String),why:String(c.explicacao||"")})){b.disabled=false;return}n++;mk[i]=false;$("#nv"+i).checked=false}
 if(pl)await S.save("l-"+S.uid(),{k:"l",tipo:"treino",d:S.today(),...novas.pl});S.close();S.say(n?`${n} ${n===1?"frase entrou":"frases entraram"} no jogo.`:"Salvo.");S.ir("jogo")}

function on(g,v,b){
 if(g==="tema"){tema=v;S.render()}else if(g==="ir")comeca();else if(g==="mais")comeca(R.ref);else if(g==="ver"){R.show=true;S.render()}
 else if(g==="alt")responde(R.alts[+v]);else if(g==="ns")responde("");
 else if(g==="prox"){R.i++;R.i<R.q.length?abre():R.fim=true;S.render();scrollTo(0,0)}
 else if(g==="tira"){const c=R.q[R.i],id=c.c;R.q=R.q.filter((x,i)=>i<=R.i||x.doc!==c.doc);S.save(id,null);S.say("Frase tirada do jogo.");on("prox")}
 else if(g==="sair"){R=null;S.render();scrollTo(0,0)}
 else if(g==="contar"){if(!SIM.length)return S.say(falhou?"Não consegui carregar os simulados. Feche e abra de novo.":"Ainda carregando os simulados.");contar(v||SIM[SIM.length-1].id)}
 else if(g==="volta")contar(v);
 else if(g==="mic"){if(ouv)dict.stop().catch(()=>{});else dict.start().catch(x=>{if(x?.code!=="dismissed"){b.hidden=true;$("#r-dica").hidden=false}S.say("Não consegui usar o microfone aqui.")})}
 else if(g==="entender")entender(b);
 else if(g==="q"){const i=+v;rep.st[i]={a:"e",e:"b",b:"a"}[rep.st[i]];b.className=rep.st[i];b.setAttribute("aria-label",rot(i));$("#r-cont").innerHTML=linha()}
 else if(g==="salvar")salvar(b);else if(g==="pan")panorama(v);else if(g==="criar")criar(v);else if(g==="aceitar")aceitar(b);
 else if(g==="erros"){const s=SIM.find(x=>x.id===v),r=ultimo(s);tema=s.tema;S.close();comeca(new Set([...r.e,...r.b].map(n=>v+":"+n)))}}
document.addEventListener("change",ev=>{const x=ev.target;if(x.id==="r-sim")dicas();if(!rep)return;if(x.id==="r-d")rep.d=x.value;
 if(x.id==="r-de"||x.id==="r-ate"){const n=Math.min(rep.s.q.length,Math.max(1,Math.floor(+x.value)||1));x.value=n;rep[x.id.slice(2)]=n;$("#r-cont").innerHTML=linha()}});
document.addEventListener("keydown",ev=>{if(R&&!R.fim&&R.show&&R.sel===null&&/^[1-4]$/.test(ev.key)&&!/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)&&R.alts[ev.key-1])responde(R.alts[ev.key-1])});
const lista=()=>`<h2>Seus simulados</h2><div class="row" style="margin-bottom:10px"><button class="p" data-g="contar">🎤 Contar o que errei</button></div>`+SIM.map(s=>{const r=ultimo(s);if(!r)return"";const e=r.e.length,b=r.b.length,p=S.pf(r.ate-r.de+1-e-b,e,b);return `<div class="card" style="--c:${SUB[DISC[s.tema]||s.t.split(".")[0]]?.c||"var(--ln)"}"><b>${esc(s.nome)}</b><div class="mut">${S.ptxt(p)}</div><div class="row"><button class="s" data-g="pan" data-v="${s.id}">Ver panorama</button><button class="s" data-g="erros" data-v="${s.id}">Jogar o que errei</button></div></div>`}).join("");
const hoje=()=>{const n=baralho().filter(vence).length;return `<h2>🌼 Complete a lei</h2><div class="card" style="--c:#ffcb1f"><b>${n?`${n} ${n===1?"frase":"frases"} para revisar hoje`:"Uma rodada de 10 frases"}</b><div class="mut">Jogue uma vez antes de estudar e outra no fim do dia.</div><div class="row"><button class="p" data-g="ir">Jogar</button></div></div>`};
return{vJogo,on,lista,hoje}}
