// Cifras no palco: telas e comportamento. Os dados vêm de dados.js.
import * as B from './dados.js';
if(navigator.standalone)document.documentElement.classList.add('ios');/* instalado no iPhone */
const $=i=>document.getElementById(i),app=$('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I={volta:ic('M15 5l-7 7 7 7'),cima:ic('M6 15l6-6 6 6'),baixo:ic('M6 9l6 6 6-6'),xis:ic('M6 6l12 12M18 6L6 18'),play:ic('M7 5l12 7-12 7z'),pausa:ic('M8 5v14M16 5v14'),lapis:ic('M4 20h4L19 9l-4-4L4 16zM13 7l4 4'),
  listas:ic('M8 3v4M16 3v4M4 10h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'),cifras:ic('M9 18V6l11-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'),musicos:ic('M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7M18.5 14.5A6 6 0 0 1 22 20v1'),conta:ic('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'),mais:ic('M12 5v14M5 12h14'),
  acordes:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ia" d="M4 8h3M12 8h3M20 8h.01"/><path d="M4 16h16"/></svg>',
  google:'<svg class="goog" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'};

/* ---- leitura do texto da cifra ---- */
const AC=/^\(?[A-G][#b]?(?:maj|min|dim|aug|sus|add|[mM°ºø+\-#b\d()]|\/\d)*(?:\/[A-G][#b]?)?\)?$/;
const semNota=l=>l.replace(/\*[^*]*\*/g,m=>' '.repeat(m.length));
function ehAcordes(l){const t=semNota(l).split(/[\s|]+/).filter(x=>x&&!/^(%|-|x\d+|\d+x|:|\/\/?)$/i.test(x));return t.length>0&&t.every(x=>AC.test(x))}
const S12=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],B12=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const pc=n=>({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[n[0]]+(n[1]=='#'?1:n[1]=='b'?11:0))%12;
function bemol(tom,n){const m=/^\s*([A-G][#b]?)(m(?!aj))?/.exec(tom||'');return m?[5,10,3,8,1].includes((pc(m[1])+(m[2]?3:0)+n+24)%12):false}
const trocaAc=(a,n,b)=>a.replace(/(^\(?|\/)([A-G][#b]?)/g,(_,p,r)=>p+(b?B12:S12)[(pc(r)+n+24)%12]);
function primeiro(t){for(const l of t.split('\n'))if(ehAcordes(l))return semNota(l).match(/[A-G][#b]?m?/)[0];return ''}
function transpor(txt,n,tom){
  n=((n%12)+12)%12;if(!n)return txt;const b=bemol(tom||primeiro(txt),n);
  return txt.split('\n').map(l=>{if(!ehAcordes(l))return l;let o='';
    for(const m of l.matchAll(/\*[^*]*\*|\||[^\s|*]+/g)){const cola=m.index>0&&!/\s/.test(l[m.index-1]);
      o=o.padEnd(Math.max(m.index,o.length+(o&&!cola?1:0)));o+=AC.test(m[0])?trocaAc(m[0],n,b):m[0]}
    return o}).join('\n')}
function quebra(c,l,cols){const r=[];
  while(Math.max(c.length,l.length)>cols){let k=cols;
    const ok=k=>!(k<c.length&&c[k-1]!=' '&&c[k]!=' ')&&!(k<l.length&&l[k-1]!=' ');
    while(k>0&&!ok(k))k--;if(!k)k=cols;
    r.push([c.slice(0,k).trimEnd(),l.slice(0,k).trimEnd()]);c=c.slice(k);l=l.slice(k);
    const e=Math.min(c.trim()?c.search(/\S/):99,l.trim()?l.search(/\S/):99);if(e<99){c=c.slice(e);l=l.slice(e)}else return r}
  r.push([c,l]);return r}
const notas=s=>esc(s).replace(/\*([^*]+)\*/g,'<i>$1</i>');
const linhaAc=c=>c.trim()?`<pre class="c">${notas(c).replace(/\|/g,'<span class="b">|</span>')}</pre>`:'';
/* cada [Divisão] vira um bloco (para o GPS); data-l guarda a linha do texto, para telas diferentes se alinharem */
function desenha(txt,cols,soLetra){
  const L=txt.replace(/\r/g,'').replace(/\t/g,'    ').split('\n').map(x=>x.trimEnd());let h='<section class="bl">',m,vazio=true,b=0;
  const com=(i,t)=>`<div class="m" data-l="${i}">${esc(t)}</div>`;
  for(let i=0;i<L.length;i++){const l=L[i];
    if(!l){if(!vazio)h+='<pre> </pre>';vazio=true;continue}
    if(m=/^\s*\[([^\]]+)\]\s*(.*)$/.exec(l)){h+=`</section><section class="bl" data-b="${b++}"><h3 data-l="${i}"><span>${esc(m[1])}</span>${m[2]?`<i>${esc(m[2].replace(/\*/g,'').trim())}</i>`:''}</h3>`;vazio=true;
      if(L[i+1]==='')i++;continue}
    if(m=/^\s*\*([^*]+)\*$/.exec(l)){h+=com(i,m[1]);vazio=false;continue}
    if(ehAcordes(l)){const k=i,p=L[i+1],par=p&&!ehAcordes(p)&&!/^\s*[\[*]/.test(p);
      if(soLetra){const c=[...l.matchAll(/\*([^*]+)\*/g)].map(x=>x[1]).join(' · ');if(c){h+=com(k,c);vazio=false}continue}
      if(par)i++;vazio=false;
      quebra(l,par?p:'',cols).forEach(([c,t],n)=>{h+=`<div${n?'':` data-l="${k}"`}>`+linhaAc(c)+(t.trim()?`<pre>${notas(t)}</pre>`:'')+'</div>'})}
    else{vazio=false;quebra('',soLetra?l.trim().replace(/ {2,}/g,' '):l,cols).forEach(([,t],n)=>{h+=`<pre${n?'':` data-l="${i}"`}>${notas(t)}</pre>`})}}
  return h+'</section>'}
const blocos=t=>{const v={};return t.split('\n').map(l=>/^\s*\[([^\]]+)\]/.exec(l)?.[1].trim()).filter(x=>x!=null).map(n=>{const k=n.toLowerCase();v[k]=(v[k]||0)+1;return v[k]>1?`${n} (${v[k]})`:n})};
function colunas(el){const s=document.createElement('pre');s.style.cssText='position:absolute;visibility:hidden;font-weight:700';s.textContent='0'.repeat(50);el.append(s);const w=s.getBoundingClientRect().width/50;s.remove();const e=getComputedStyle(el);return Math.max(12,Math.floor((el.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight))/w))}


/* ---- capa: a marca do app desenhada com a cifra de verdade. coral = divisão, azul = acordes, branco = letra ---- */
const traco=(t,y,x0,x1)=>`<path class="${t}" d="M${x0.toFixed(1)} ${y}H${Math.max(x0+.1,x1).toFixed(1)}"/>`;
function linhasCapa(txt,max){const L=txt.split('\n').map(l=>l.trimEnd()),r=[];let ini=L.findIndex((l,i)=>/^\s*\[/.test(l)&&L.slice(i+1,i+4).some(x=>x&&!ehAcordes(x)&&!/^\s*[\[*]/.test(x)));
  for(const l of L.slice(Math.max(0,ini))){if(r.length>=max)break;if(!l||/^\s*\*[^*]+\*$/.test(l))continue;const m=/^\s*\[([^\]]+)\]/.exec(l);
    r.push(m?['d',m[1].length]:ehAcordes(l)?['a',[...semNota(l).matchAll(/[^\s|]+/g)].map(x=>x.index)]:['l',l.trim().length])}return r}
function capa(c){const L=linhasCapa(c.texto,5),m=Math.max(20,...L.map(([t,v])=>t=='l'?v:t=='a'?Math.max(...v)+3:0)),e=36/m;
  return `<svg class="capa" viewBox="0 0 64 64" aria-hidden="true">${L.map(([t,v],i)=>{const y=14+i*9;return t=='a'?v.map(x=>traco('a',y,14+x*e,14+x*e+4)).join(''):traco(t,y,14,14+(t=='d'?Math.min(20,6+v):v*e))}).join('')}</svg>`}
const ARTE=[['d',90],['a',0,40,120,170,250,290],['l',300],['a',60,110,200,230],['l',240],['d',130],['a',0,30,90,150,210,260],['l',330],['a',30,80,170,230,300,320],['l',270],['d',70],['a',0,60,130,160],['l',310]];
const arte=()=>`<svg class="arte" viewBox="-30 -20 390 560" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${ARTE.map(([t,...v],i)=>{const y=i*42+8;return `<g style="--i:${i}">${t=='a'?v.reduce((h,x,k)=>k%2?h+traco('a',y,v[k-1],x):h,''):traco(t,y,0,v[0])}</g>`}).join('')}</svg>`;
const LOGO='<img class="logo" src="icones/icone.svg" alt="" width="40" height="40">';
const rosto=n=>`<span class="rosto" style="--h:${[212,4,38,160,265,325][[...n].reduce((a,x)=>a+x.charCodeAt(0),0)%6]}" aria-hidden="true">${esc(n.trim().split(/\s+/).filter((_,i,a)=>!i||i==a.length-1).map(x=>x[0]).join('').toUpperCase())}</span>`;
function folhinha(iso){const[a,m,d]=iso.split('-').map(Number),t=new Date(a,m-1,d),f=o=>t.toLocaleDateString('pt-BR',o).replace('.','');return `<span class="folhinha" aria-hidden="true"><i>${f({month:'short'})}</i><span>${d}</span></span>`}

/* ---- dados: cifras, músicos e cultos (as listas) ---- */
let D={cifras:[],musicos:[],cultos:[]},papel='abrindo',euId=null,conta='',modo='entrar',instalar=null;
let S={v:'inicio',aba:'cultos',cu:null,id:null,top:0,tons:false,limpo:false,previa:false,d:null,como:null,gps:true,cond:false,ini:0},adm=false,tocando=false,trava=null,salvando=false;
const largo=()=>matchMedia('(min-width:1000px) and (min-height:521px)').matches;
let tam=ls.get('cifra-tam',largo()?30:Math.min(innerWidth,innerHeight)>=700?26:21),vel=ls.get('cifra-vel',4),codigo=ls.get('cifra-convite','');
const cifra=id=>D.cifras.find(c=>c.id==id),culto=id=>D.cultos.find(c=>c.id==id),musico=id=>D.musicos.find(m=>m.id==id);
const eu=()=>S.como?musico(S.como):musico(euId);
const cantor=m=>m?.tipo=='cantor';
const vePalco=()=>{const m=S.como||!adm?eu():null,g=ls.get('cifra-acordes',{})[m?.id||'host'];return g??!cantor(m)};
const host=()=>adm&&!S.como;
const lider=()=>host()||!!(S.cu&&culto(S.cu)?.lideres?.includes(eu()?.id));
const novoId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const hojeISO=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
function dia(iso){const[a,m,d]=iso.split('-').map(Number),t=new Date(a,m-1,d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});return iso==hojeISO()?'Hoje, '+t:t[0].toUpperCase()+t.slice(1)}
const faixas=c=>`<ol class="faixas">${c.itens.filter(i=>cifra(i.c)).map(i=>{const x=cifra(i.c);return `<li>${capa(x)}<span>${esc(x.titulo)}</span><span class="tom">${esc(somaTom(tomDe(x),i.n))}</span></li>`}).join('')}</ol>`;
const quando=c=>dia(c.data)+(c.hora?' às '+c.hora:'');
const ordem=(a,b)=>(a.data+a.hora).localeCompare(b.data+b.hora);
const somaTom=(t,n)=>n&&t?trocaAc(t,(n+12)%12,bemol(t,n)):t;
const volta12=n=>((n+5)%12+12)%12-5;
const tomDe=c=>c.tom||primeiro(c.texto);
function opTons(t,sel){const i=t?pc(t):0;return [...Array(12).keys()].map(k=>{const n=volta12(k-i);return{n,nome:somaTom(t||'C',n),sel:n==sel}})}

/* ---- tom: a lista tem o tom do culto; o músico pode trocar só no aparelho dele ---- */
const item=(id=S.id)=>culto(S.cu)?.itens.find(i=>i.c==id);
const chave=(id=S.id)=>(S.cu||'')+'/'+id;
const meu=(id=S.id)=>{const t=ls.get('cifra-tom2',{})[chave(id)];return t&&t.b==(item(id)?.n||0)&&t.t==cifra(id).tom?t.n:null};
const tomAtual=(id=S.id)=>meu(id)??(item(id)?.n||0);
function poeTom(n){const t=ls.get('cifra-tom2',{});if(n==null)delete t[chave()];else t[chave()]={n:volta12(n),b:item()?.n||0,t:cifra(S.id).tom};ls.set('cifra-tom2',t);corpo()}

/* ---- telas ---- */
const msg=t=>{const m=$('msg');if(m){m.className=t=='Salvando…'?'ok':'';m.textContent=t}};
const M='<div id="msg" role="status"></div>';
const classe=()=>{if(S.v=='telao'){document.body.className='telao';return}document.body.className=S.v!='ler'?(host()&&S.v=='inicio'?'painel':''):'palco'+(S.limpo?' limpo':'')+(S.tons?' comtom':'')};
function tela(){
  if(S.v=='ler'&&(!cifra(S.id)||S.cu&&!culto(S.cu)))S.v='inicio';
  if((S.v=='cifra'||S.v=='culto')&&!(adm&&S.d))S.v='inicio';
  if(S.v!='ler')para();
  const painelHost=host()&&S.v!='ler';
  classe();
  if(S.v=='telao')tTelao();else if(S.v=='ler')tLer();else if(!painelHost)tMusico();else({inicio:tHost,cifra:tCifra,culto:tCulto})[S.v]()}

function tMusico(){const m=eu();if(!m)return tEntrada();
  const L=D.cultos.filter(c=>c.musicos.includes(m.id)&&c.data>=hojeISO()).sort(ordem);
  app.innerHTML=`${S.como?`<header class="como"><div class="tt"><b>Vendo como ${esc(m.nome)}</b><small>${cantor(m)?'Cantor':'Instrumental'}</small></div><button data-a="sairComo">Voltar ao painel</button></header>`:''}<div class="rol"><div class="col casa"><div class="ola">${LOGO}<h1>Olá, ${esc(m.nome)}</h1></div>
  ${L.map(c=>`<button class="play" data-a="tocar" data-i="${esc(c.id)}"><span class="ch">${folhinha(c.data)}<span><span class="q">${esc(quando(c))}</span><b>${esc(c.nome)}</b></span></span>${faixas(c)}<span class="ir">${I.play}Abrir cifras</span></button>`).join('')||`<div class="nada">${arte()}<p>Você não está em nenhuma lista por enquanto. Quando for escalado, ela aparece aqui.</p></div>`}${S.como?'':pe()}</div></div>`}

const pe=()=>`<div class="conta">${botaoInstalar()}${largo()?'<button data-a="telao">Modo telão</button>':''}<button data-a="sairConta">Sair da conta</button><small>${esc(conta)}</small></div>`;
const instalado=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;
const botaoInstalar=()=>instalado()?'':instalar?'<button class="p" data-a="instala">Instalar no aparelho</button>':/iphone|ipad|ipod/i.test(navigator.userAgent)?'<p class="dim">Para instalar no iPhone: toque em Compartilhar e depois em Adicionar à Tela de Início.</p>':'';

/* ---- entrada: login, convite e primeiro acesso ---- */
const meio=(t,x)=>`<div class="rol entrada"><div class="vitrine">${arte()}</div><div class="meio">${LOGO}<h1>${t}</h1>${x}</div></div>`;
function tEntrada(){const sair=`<button data-a="sairConta">Usar outra conta</button><small>${esc(conta)}</small>`,velho=$('email')?.value||'';
  app.innerHTML=({
    abrindo:()=>meio('Cifras no palco','<p class="dim" role="status">Abrindo…</p>'),
    semconfig:()=>meio('Falta conectar o Firebase','<p>Cole a configuração do projeto no arquivo <code>firebase-config.js</code>. O passo a passo está no README do repositório.</p>'),
    fora:()=>meio(codigo?'Você foi convidado':'Cifras no palco',`<p>${codigo?'Entre ou crie sua conta para ver as listas em que você foi escalado.':'Entre para ver suas listas.'}</p><button class="bgoogle" data-a="google">${I.google}Entrar com Google</button><p class="ou">ou com e-mail</p>
      <form id="flogin"><label>E-mail<input id="email" type="email" autocomplete="email" autocapitalize="none" value="${esc(velho)}"></label><label>Senha<input id="senha" type="password" autocomplete="${modo=='criar'?'new-password':'current-password'}"></label>${M}<button class="p">${modo=='criar'?'Criar conta':'Entrar'}</button></form>
      <button data-a="modo">${modo=='criar'?'Já tenho conta':'Criar conta nova'}</button>${modo=='criar'?'':'<button class="liso" data-a="lembra">Esqueci a senha</button>'}`),
    semconvite:()=>meio('Falta o seu convite',`<p>Abra o link que o responsável te enviou ou digite o código do convite.</p><form id="fcod"><input id="cod" class="codigo" aria-label="Código do convite" maxlength="12" autocomplete="off" autocapitalize="characters" value="${esc(codigo)}">${M}<button class="p">Usar convite</button></form>${sair}`),
    semdono:()=>meio('Primeiro acesso',`<p>Este app ainda não tem responsável. Quem assumir cria as cifras, monta as listas e convida os músicos.</p>${M}<button class="p" data-a="assume">Sou o responsável</button>${sair}`)
  }[papel]||(()=>meio('Cifras no palco','<p class="dim">Abrindo…</p>')))()}

function tHost(){const gente=c=>c.musicos.map(musico).filter(Boolean),nomes=c=>gente(c).map(m=>m.nome).join(', ');
  const n=c=>`${c.itens.length} ${c.itens.length==1?'cifra':'cifras'}`,bts=(c,t,k='s')=>`<div class="acoes"><button class="${k}" data-a="tocar" data-i="${esc(c.id)}"${c.itens.length?'':' disabled'}>${I.play}${t}</button><button data-a="edCulto" data-i="${esc(c.id)}">Editar</button></div>`,gr=x=>`<div class="gr">${x}</div>`;
  const li=c=>`<div class="li"><div class="ch">${folhinha(c.data)}<div><b>${esc(c.nome)}</b><small>${esc(quando(c))}</small><small>${n(c)}${nomes(c)?' · '+esc(nomes(c)):''}</small></div></div>${bts(c,'Abrir')}</div>`;
  const heroi=c=>`<div class="li heroi"><div class="info"><small class="q">${esc(quando(c))}</small><b>${esc(c.nome)}</b>${gente(c).length?`<div class="turma"><span class="rostos">${gente(c).slice(0,5).map(m=>rosto(m.nome)).join('')}</span><small>${esc(nomes(c))}</small></div>`:'<small>Ninguém escalado ainda</small>'}${bts(c,'Abrir no palco','p')}</div>${c.itens.length?faixas(c):''}</div>`;
  const fut=D.cultos.filter(c=>c.data>=hojeISO()).sort(ordem),pas=D.cultos.filter(c=>c.data<hojeISO()).sort((a,b)=>ordem(b,a));
  const nada=(t,b='')=>`<div class="nada">${arte()}<p>${t}</p>${b}</div>`,cab=(t,a,b,x='')=>`<div class="cab"><h1>${t}</h1>${x}${a?`<button class="p" data-a="${a}">${I.mais}${b}</button>`:''}</div>`;
  const T={
    cultos:()=>cab('Listas','novoCulto','Nova lista')+(fut.length?heroi(fut[0])+(fut.length>1?'<h2>Próximas</h2>'+gr(fut.slice(1).map(li).join('')):''):nada('Nenhuma lista marcada. Crie uma com a data do culto, as cifras e os músicos.'))+(pas.length?'<h2>Cultos anteriores</h2>'+gr(pas.map(li).join('')):''),
    cifras:()=>cab('Cifras','novaCifra','Nova cifra','<button data-a="colar">Colar</button>')+(D.cifras.length?`<div class="gr estante">${[...D.cifras].sort((a,b)=>a.titulo.localeCompare(b.titulo)).map(c=>`<div class="li cf"><button class="ver" data-a="verCifra" data-i="${esc(c.id)}" aria-label="Ver ${esc(c.titulo)}, tom ${esc(tomDe(c)||'não informado')}">${capa(c)}<span class="nm"><b>${esc(c.titulo)}</b><small>${esc([c.artista,c.compositor].filter(Boolean).join(' · '))}</small></span><span class="tom">${esc(tomDe(c)||'–')}</span></button><button class="lapis" data-a="edCifra" data-i="${esc(c.id)}" aria-label="Editar ${esc(c.titulo)}">${I.lapis}</button></div>`).join('')}</div>`:nada('Nenhuma cifra ainda. Cole a primeira e ela ganha uma capa como esta.')),
    musicos:()=>cab('Músicos','irNovo','Novo músico')+gr(D.musicos.map(m=>`<div class="li"><div class="ch">${rosto(m.nome)}<div><b>${esc(m.nome)}</b><small>${m.entrou?'Já entrou no app':`Convite <code class="cod">${esc(m.codigo)}</code>`}</small></div></div><div class="seg">${[['instrumental','Instrumental'],['cantor','Cantor']].map(([k,n])=>`<button data-a="tag" data-i="${esc(m.id)}" data-t="${k}" aria-pressed="${cantor(m)==(k=='cantor')}">${n}</button>`).join('')}</div><div class="acoes">${m.entrou?`<button data-a="novoConvite" data-i="${esc(m.id)}">Novo convite</button>`:`<button class="s" data-a="copia" data-i="${esc(m.id)}">Copiar convite</button>`}<button data-a="como" data-i="${esc(m.id)}">Ver como</button><button class="x" data-a="tiraMus" data-i="${esc(m.id)}">Remover</button></div></div>`).join('')+`<form class="card" id="fmus"><h2>Novo músico</h2><label>Nome<input id="mnome" autocomplete="off"></label><label>O que ele vê<select id="mtipo"><option value="instrumental">Instrumental: cifra completa</option><option value="cantor">Cantor: só a letra</option></select></label><button class="p">Adicionar músico</button>${D.musicos.length?'':'<p class="dim">Cada músico recebe um convite, entra com a própria conta e vê só as listas em que está.</p>'}</form>`),
    conta:()=>cab('Conta')+`<div class="ajustes"><section class="card"><h2>Seu acesso</h2><p class="mail">${esc(conta)}</p><p class="dim">Você é o responsável por este app.</p><div class="acoes">${botaoInstalar()}<button data-a="sairConta">Sair da conta</button></div></section>${largo()?`<section class="card"><h2>Telão do palco</h2><p class="dim">Para um PC ligado na tela dos músicos. Mostra só a parte que está sendo cantada, em letra grande, e muda sozinho com quem conduz a banda.</p><div class="acoes"><button class="p" data-a="telao">Abrir modo telão</button></div></section>`:''}<section class="card"><h2>Cópia de segurança</h2><p class="dim">Um arquivo com todas as cifras, listas e músicos, para guardar ou trazer de volta.</p><div class="acoes"><button data-a="exporta">Baixar cópia dos dados</button><button data-a="importa">Importar cópia</button><input type="file" id="arq" accept=".json,application/json" hidden></div></section></div>`};
  const k0=S.conta?'conta':S.aba;
  app.innerHTML=`<nav class="menu" aria-label="Painel"><div class="marca">${LOGO}<span>Cifras<br>no palco</span></div>${[['cultos','Listas','listas'],['cifras','Cifras','cifras'],['musicos','Músicos','musicos']].map(([k,n,i])=>`<button data-a="aba" data-i="${k}" aria-current="${k0==k}">${I[i]}<span>${n}</span></button>`).join('')}<button data-a="conta" aria-current="${k0=='conta'}">${I.conta}<span>Conta</span></button></nav>${M}<div class="rol"><div class="col">${T[k0]()}</div></div>`}

const topo=(ex,t)=>`<header class="col topo"><button data-a="sair" aria-label="Voltar">${I.volta}</button><div class="tt"><b>${t}</b></div>${ex?'<button class="x" data-a="excluir">Excluir</button>':''}<button class="p" data-a="salvar">Salvar</button></header>${M}`;
function tCifra(){const d=S.d,ex=!!cifra(d.id),TT=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'],TM=['Cm','C#m','Dm','Ebm','Em','Fm','F#m','Gm','G#m','Am','Bbm','Bm'],T=[...TT,...TM];if(d.tom&&!T.includes(d.tom))T.unshift(d.tom);
  app.innerHTML=topo(ex,ex?'Editar cifra':'Nova cifra')+`<div class="rol"><div class="col gr" style="grid-template-columns:minmax(0,1fr)"><div class="card"><div class="duas quatro"><label>Título<input id="titulo" value="${esc(d.titulo)}"></label><label>Artista<input id="artista" value="${esc(d.artista)}"></label>
  <label>Compositor (opcional)<input id="compositor" value="${esc(d.compositor)}"></label>
  <label>Tom<select id="tom"><option value="">Escolha</option>${T.map(t=>`<option${t==d.tom?' selected':''}>${t}</option>`).join('')}</select></label></div><p class="dim">O tom aqui é só a indicação. Para mudar os acordes, use −½ tom e +½ tom.</p></div>
  <div class="card"><div class="acoes marcas"><button class="vd" data-a="marca" data-i="[]">[Divisão]</button><button class="az" data-a="marca" data-i="**">*Comentário*</button><button data-a="marca" data-i="|">| Compasso</button><button data-a="maius" title="Deixa o trecho selecionado em maiúsculas">Maiúsculas</button><button data-a="edM">−½ tom</button><button data-a="edP">+½ tom</button><button class="p" data-a="previa" id="bprev"></button></div>
  <div class="dois"><textarea id="texto" aria-label="Cifra" spellcheck="false" autocapitalize="off">
${esc(d.texto)}</textarea><div class="prev cif" id="prev" role="region" aria-label="Como fica no palco" tabindex="0"></div></div>
  <details><summary>Como escrever a cifra</summary><p><code>[Intro]</code> <code>[Verso]</code> <code>[Refrão]</code> marcam as divisões, em vermelho.<br><code>*repetir 3x*</code> asteriscos abrem e fecham um comentário, em azul.<br><code>| G | D | Em | C |</code> barras separam os compassos.</p></details></div></div></div>`;previa()}
function previa(){const p=$('prev');if(!p)return;const l=largo();if(l)S.previa=false;p.hidden=!S.previa&&!l;$('texto').hidden=S.previa;$('bprev').textContent=S.previa?'Voltar a editar':'Ver no palco';if(!p.hidden)p.innerHTML=desenha(S.d.texto,colunas(p))}
function tCulto(){const d=S.d,ex=!!culto(d.id),r=$('rol2')?.scrollTop||0,todos=[...D.musicos,...d.novos],fora=D.cifras.filter(c=>!d.itens.some(i=>i.c==c.id));
  app.innerHTML=topo(ex,ex?'Editar lista':'Nova lista')+`<div class="rol" id="rol2"><div class="col gr dois"><div class="gr" style="grid-template-columns:minmax(0,1fr)"><div class="card"><label>Nome<input id="nome" value="${esc(d.nome)}"></label><div class="duas"><label>Data do culto<input id="data" type="date" value="${esc(d.data)}"></label><label>Horário (opcional)<input id="hora" type="time" value="${esc(d.hora)}"></label></div></div>
  <div class="card"><h2>Cifras, na ordem do culto</h2>${d.itens.map((i,k)=>{const c=cifra(i.c);return c?`<div class="it"><b>${capa(c)}<span>${esc(c.titulo)}</span></b><select data-tom="${k}" aria-label="Tom de ${esc(c.titulo)}">${opTons(tomDe(c),i.n).map(o=>`<option value="${o.n}"${o.sel?' selected':''}>${esc(o.nome)}</option>`).join('')}</select><i class="vao"></i><button data-a="sobe" data-i="${k}" aria-label="Subir"${k?'':' disabled'}>${I.cima}</button><button data-a="desce" data-i="${k}" aria-label="Descer"${k<d.itens.length-1?'':' disabled'}>${I.baixo}</button><button class="x" data-a="tira" data-i="${k}" aria-label="Tirar da lista">${I.xis}</button></div>`:''}).join('')}
  ${fora.length?`<select id="maisCifra" aria-label="Adicionar cifra"><option value="">Adicionar cifra…</option>${fora.map(c=>`<option value="${esc(c.id)}">${esc(c.titulo)}${c.artista?' – '+esc(c.artista):''}</option>`).join('')}</select>`:`<p class="dim">${D.cifras.length?'Todas as cifras já estão na lista.':'Crie uma cifra primeiro, na aba Cifras.'}</p>`}</div></div>
  <div class="card"><h2>Quem vai ministrar</h2><p class="dim">Só quem estiver marcado vê esta lista. O líder ganha o GPS e pode conduzir as telas da banda; você já é líder.</p>${todos.length?`<div class="acoes pes">${todos.map(m=>{const on=d.musicos.includes(m.id);return `<div class="li"><div class="ch">${rosto(m.nome)}<div><b>${esc(m.nome)}</b><small>${cantor(m)?'Cantor':'Instrumental'}</small></div></div><div class="acoes"><button data-a="marcaMus" data-i="${esc(m.id)}" aria-pressed="${on}">${on?'Escalado':'Escalar'}</button><button data-a="marcaLid" data-i="${esc(m.id)}" aria-pressed="${!!d.lideres?.includes(m.id)}"${on?'':' disabled'}>Líder</button></div></div>`}).join('')}</div>`:''}
  <form class="acoes" id="fnovo"><input id="novoMus" aria-label="Nome do músico" placeholder="Nome de um novo músico" autocomplete="off" style="flex:1 1 240px;width:auto"><select id="novoTipo" aria-label="Tag do novo músico" style="width:auto"><option value="instrumental">Instrumental</option><option value="cantor">Cantor</option></select><button>Adicionar</button></form></div></div></div>`;$('rol2').scrollTop=r}

function tLer(){const c=cifra(S.id),cu=culto(S.cu),ab=cu?cu.itens.map(i=>cifra(i.c)).filter(Boolean):[],mais=cu&&lider()&&!S.como?`<button data-a="maisPalco" id="bmais" aria-label="Pôr outra música na lista">${I.mais}</button>`:'';
  app.innerHTML=`<header class="${ab.length>1?'':'so1'}"><button data-a="fechar" aria-label="Voltar">${I.volta}</button>${ab.length>1?`<nav class="abas" aria-label="Cifras do culto">${ab.map(a=>`<button data-a="troca" data-i="${esc(a.id)}" aria-current="${a.id==S.id}"${a.id==abaNova?' class="nova"':''}>${esc(a.titulo)}</button>`).join('')}${mais}</nav>`:`<div class="tt"><b>${esc(c.titulo)}</b></div>${mais}`}${host()?`<button data-a="edCifra" id="bed" data-i="${esc(c.id)}" aria-label="Editar esta cifra">${I.lapis}<span>Editar</span></button>`:''}<button data-a="segue" id="bseg" hidden></button></header>${M}
  <div class="rol cif" id="rol" tabindex="-1"></div><div id="avi" role="status" hidden></div><section id="tons" aria-label="Tom" hidden></section><section id="gps" aria-label="GPS" hidden></section>
  <footer><button data-a="tons" id="btom"></button><button data-a="acordes" id="bac">${I.acordes}<span>Acordes</span></button>
  <div class="g let"><button data-a="letM" aria-label="Diminuir letra">A−</button><button data-a="letP" aria-label="Aumentar letra">A+</button></div>
  <div class="g vel"><button data-a="velM" aria-label="Rolar mais devagar">−</button><output id="ovel"></output><button data-a="velP" aria-label="Rolar mais rápido">+</button></div>
  <button data-a="play" id="play" aria-label="Rolagem automática"></button></footer>`;
  tGps();corpo();$('rol').scrollTop=S.top;botoes();barra();centraAba();avPinta()}
let abaNova=null;
function centraAba(){const at=app.querySelector('.abas .nova')||app.querySelector('.abas [aria-current=true]');if(at)at.parentNode.scrollLeft=at.offsetLeft-Math.max(0,(at.parentNode.clientWidth-at.offsetWidth)/2)}
let lCif=0;
function ajusta(){const r=$('rol');if(!r||r.clientWidth==lCif)return;const l=linhaTopo();corpo();vaiLinha(l)}
function corpo(){const c=cifra(S.id),r=$('rol'),f=r.scrollHeight?r.scrollTop/r.scrollHeight:0;r.style.fontSize=tam+'px';lCif=r.clientWidth;
  r.innerHTML=desenha(transpor(c.texto,tomAtual(),tomDe(c)),colunas(r),!vePalco())+'<div class="fim"></div>';r.scrollTop=f*r.scrollHeight;painel()}
function painel(){const c=cifra(S.id),t=tomDe(c),n=tomAtual(),h=$('tons'),b=$('btom'),host=adm&&!S.como&&S.cu;
  b.innerHTML=`<b class="tom">${esc(somaTom(t,n)||'–')}</b><span>Tom</span>`;b.setAttribute('aria-expanded',S.tons);h.hidden=!S.tons;if(!S.tons)return;
  h.innerHTML=`<div><div><h2>Tom de ${esc(c.titulo)}</h2><p class="dim">Tom ${S.cu?'da lista':'original'}: ${esc(somaTom(t,item()?.n||0))}. A troca vale só neste aparelho${host?' até você salvar para todos':''}.</p></div><div class="teclas">${opTons(t,n).map(o=>`<button data-a="tomDe" data-i="${o.n}" aria-pressed="${o.sel}">${esc(o.nome)}</button>`).join('')}</div>
  <div class="acoes"><button data-a="orig"${meu()==null?' disabled':''}>Desfazer</button>${host?`<button class="p" data-a="tomTodos"${n==(item()?.n||0)?' disabled':''}>Salvar para todos</button>`:''}<button data-a="tons">Fechar</button></div></div>`}
function botoes(){const p=$('play');if(!p)return;p.innerHTML=tocando?I.pausa+'<span>Parar</span>':I.play+'<span>Rolar</span>';p.setAttribute('aria-pressed',tocando);p.className=tocando?'on':'';p.closest('footer').className=tocando?'tocando':'';$('ovel').textContent=vel+'×';const a=$('bac'),v=vePalco();a.className=v?'':'off';a.setAttribute('aria-pressed',v)}

/* ---- salvar ---- */
const guarda=x=>{try{x?localStorage.setItem('cifra-rascunho2',JSON.stringify(x)):localStorage.removeItem('cifra-rascunho2')}catch{}};
async function publica(muda,depois={}){
  if(salvando)return;salvando=true;msg('Salvando…');
  const antes={...S},nova={...D,...muda};
  if(S.d)guarda({v:S.v,d:S.d});Object.assign(S,depois);
  try{await B.grava(D,nova);
    guarda();D=nova;salvando=false;tela();if(pend){const p=pend;pend=null;recebeDados(p)}return true}
  catch(e){const muda=S.v!=antes.v;Object.assign(S,antes);salvando=false;if(muda&&!$('msg'))tela();
    pend=null;msg({offline:'Sem internet. O que você digitou continua aqui; salve quando a conexão voltar.',demora:'A conexão está lenta e não deu para confirmar. Confira em instantes antes de salvar de novo.',PERMISSION_DENIED:'Sua conta não pode salvar.'}[e?.code]||'Não foi possível salvar. O que você digitou continua aqui; tente de novo.')}}
const poe=(l,x)=>l.some(a=>a.id==x.id)?l.map(a=>a.id==x.id?x:a):[...l,x];
const novoMusico=(nome,tipo)=>({id:novoId('m'),nome,tipo,codigo:B.codigoNovo(),entrou:false,uid:null});

/* ---- rolagem automática e tela acesa ---- */
let ult=0,pos=0;
function passo(t){if(!tocando)return;const r=$('rol');if(!r)return para();
  if(viagem){ult=0;pos=r.scrollTop;return requestAnimationFrame(passo)}
  if(ult){if(Math.abs(r.scrollTop-pos)>3)pos=r.scrollTop;pos+=vel*5*Math.min(t-ult,100)/1000;r.scrollTop=pos;if(r.scrollTop+r.clientHeight>=r.scrollHeight-1)return para()}
  ult=t;requestAnimationFrame(passo)}
function toca(){tocando=true;ult=0;pos=$('rol').scrollTop;botoes();requestAnimationFrame(passo)}
function para(){tocando=false;botoes()}
async function acesa(){try{if(!trava||trava.released)trava=await navigator.wakeLock.request('screen')}catch{}}
function vizinha(n){const l=(culto(S.cu)?.itens||[]).filter(i=>cifra(i.c)),k=l.findIndex(i=>i.c==S.id)+n;if(!l[k])return false;const lp=S.limpo;abre(l[k].c,S.cu);S.limpo=lp;classe();$('rol').classList.add(n>0?'dir':'esq');return true}
/* deslizar o dedo para os lados troca de cifra */
let tq=null;
app.addEventListener('touchstart',e=>{tq=e.touches.length==1&&e.target.closest('#rol')?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
const larga=()=>{const r=$('rol');if(r&&r.style.transform){r.classList.add('solta');r.style.transform='';setTimeout(()=>r.classList.remove('solta'),200)}};
app.addEventListener('touchmove',e=>{const r=$('rol');if(!tq||!r)return;if(e.touches.length>1){tq=null;return larga()}const x=e.touches[0].clientX-tq.x,y=e.touches[0].clientY-tq.y;if(!tq.h&&(Math.abs(x)<12||Math.abs(x)<Math.abs(y)*1.7))return;tq.h=1;
  const l=(culto(S.cu)?.itens||[]).filter(i=>cifra(i.c)),k=l.findIndex(i=>i.c==S.id);r.classList.remove('dir','esq','solta');r.style.transform=`translateX(${x*(l[k+(x<0?1:-1)]?1:.2)}px)`},{passive:true});
app.addEventListener('touchcancel',()=>{tq=null;larga()},{passive:true});
app.addEventListener('touchend',e=>{if(!tq)return larga();const t=e.changedTouches[0],x=t.clientX-tq.x,y=t.clientY-tq.y;tq=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.7){solto();vizinha(x<0?1:-1)}larga()},{passive:true});

/* ---- posição por linha do texto: vale para qualquer tamanho de letra, com ou sem acordes ---- */
const FOLGA=14;
const marcos=()=>{const r=$('rol'),y=r.getBoundingClientRect().top-r.scrollTop;return [...r.querySelectorAll('[data-l]')].map(e=>({l:+e.dataset.l,y:e.getBoundingClientRect().top-y}))};
function linhaTopo(){const r=$('rol'),t=r.scrollTop+FOLGA,m=marcos();if(!m.length||t<=m[0].y)return 0;let i=m.length-1;while(i&&m[i].y>t)i--;const a=m[i],b=m[i+1]||{l:a.l+1,y:r.scrollHeight};return a.l+Math.min(1,(t-a.y)/Math.max(1,b.y-a.y))*(b.l-a.l)}
function yLinha(l){const m=marcos();if(!m.length||l<=m[0].l)return 0;let i=m.length-1;while(i&&m[i].l>l)i--;const a=m[i],b=m[i+1]||{l:a.l+1,y:a.y+30};return Math.max(0,a.y+Math.min(1,(l-a.l)/(b.l-a.l))*(b.y-a.y)-FOLGA)}
const vaiLinha=l=>{viagem=null;$('rol').scrollTop=yLinha(l)};
let alvo=null;
function suave(y){viagem=null;const r=$('rol'),ja=alvo!=null;if(matchMedia('(prefers-reduced-motion:reduce)').matches||Math.abs(r.scrollTop-y)>r.clientHeight*1.5){alvo=null;r.scrollTop=y;return}
  alvo=y;if(ja)return;let p=r.scrollTop;const f=()=>{const q=$('rol');if(alvo==null||q!=r)return alvo=null;p+=(alvo-p)*.18;if(Math.abs(alvo-p)<.6){r.scrollTop=alvo;return alvo=null}r.scrollTop=p;requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---- GPS: leva a cifra ao bloco e acende por um instante ---- */
let blocoAtual=-1,luz=0,viagem=null,pouso=null;
/* parado onde o GPS deixou: vale a linha exata do bloco, sem arredondar */
const pousado=()=>pouso&&pouso.r==$('rol')&&Math.abs(pouso.r.scrollTop-pouso.y)<2;
/* rola de onde a tela está até o bloco, para todos verem para que lado foi. de .4 a .8 s, conforme a distância */
function deslizaAte(r,e){const falta=()=>e.getBoundingClientRect().top-r.getBoundingClientRect().top-FOLGA,de=r.scrollTop,fim=()=>Math.max(0,Math.min(r.scrollHeight-r.clientHeight,r.scrollTop+falta()));
  viagem=null;const d=Math.abs(fim()-de);if(d<4||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches){r.scrollTop=fim();return}
  const v=viagem={l:+(e.querySelector('[data-l]')?.dataset.l||0)},dur=Math.min(800,380+d/r.clientHeight*170);let t0=0;
  const f=t=>{if(viagem!=v)return;if($('rol')!=r||!e.isConnected)return viagem=null;t0=t0||t;const k=Math.min(1,(t-t0)/dur),s=k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2,y=fim();
    r.scrollTop=k<1?de+(y-de)*s:y;if(k<1)requestAnimationFrame(f);else{viagem=null;pouso={r,y:r.scrollTop,l:v.l};envia()}};requestAnimationFrame(f)}
function irBloco(k){const r=$('rol'),e=r?.querySelector(`[data-b="${k}"]`);if(!e)return false;alvo=null;if(tocando)pos=0;
  deslizaAte(r,e);
  r.querySelectorAll('.luz').forEach(x=>x.classList.remove('luz'));void e.offsetWidth;e.classList.add('luz');clearTimeout(luz);luz=setTimeout(()=>e.classList.remove('luz'),2800);blocoAtual=k;marcaBloco();return true}
function marcaBloco(){document.querySelectorAll('#gps .blocos button').forEach(b=>b.setAttribute('aria-current',b.dataset.i==blocoAtual))}
function tGps(){const g=$('gps');if(!g)return;g.hidden=!lider();if(g.hidden)return;g.className=S.gps?'':'fechado';const b=blocos(cifra(S.id).texto);blocoAtual=-1;
  g.innerHTML=`<div class="acoes"><button data-a="gps" aria-expanded="${S.gps}">GPS ${S.gps?I.baixo:I.cima}</button><span class="dim" id="gmsg">${S.cond?'':S.cu?'Só na sua tela':''}</span>${S.cond?`<button data-a="avTempo" class="avt">${avRotulo()}</button>`:''}${S.cu?`<button data-a="conduz" aria-pressed="${S.cond}" class="${S.cond?'vivo':''}">${S.cond?'Conduzindo':'Conduzir banda'}</button>`:''}</div>${S.gps?`<div class="blocos">${b.map((n,i)=>`<button data-a="bloco" data-i="${i}">${esc(n)}</button>`).join('')||'<span class="dim">Esta cifra não tem divisões entre colchetes.</span>'}</div>`:''}`;avMarca()}

/* ---- aviso: quem conduz escolhe a próxima parte ou música no último acorde; a banda lê "A seguir" e só depois a tela muda.
   só o aparelho do líder conta o tempo; os outros mostram o aviso e mudam quando ele manda ---- */
let av=null,avT=0;
const avSeg=()=>ls.get('cifra-aviso',3);
const avRotulo=()=>{const n=avSeg();return `${ic('M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z')}<span>${n?`<em>Aviso </em>${n} s`:'<em>Sem </em>aviso'}</span>`};
function avPede(c,b){if(!S.cond||!avSeg()||av&&av.c==c&&av.b==b)return avVai(c,b);if(b<0&&c==S.id)return av&&A.avSai();
  clearTimeout(avT);av={c,b,t:B.agora(),d:avSeg()*1000};avT=setTimeout(()=>avVai(c,b),av.d);avPinta();envia({})}
function avVai(c,b){avFim();if(S.v!='ler'||!cifra(c))return;
  if(b<0){solto();const lp=S.limpo;abre(c,S.cu);S.limpo=lp;return classe()}
  if(c==S.id&&irBloco(b))envia({b,g:B.agora()})}
function avFim(){clearTimeout(avT);if(av){av=null;avPinta()}}
function avRecebe(e){const a=e.av,vale=!e.fim&&a&&cifra(a.c)&&a.b>=-1&&a.d>0&&a.d<=1e4&&(S.v=='telao'||S.v=='ler'&&S.cu==e.cu&&segue);if(!vale)return avFim();
  if(av&&av.t==a.t)return;clearTimeout(avT);av={c:a.c,b:a.b,t:a.t,d:a.d};
  avT=setTimeout(avFim,Math.max(0,av.d-avFoi())+2500);/* o líder caiu no meio: o aviso não fica preso */avPinta()}
const avFoi=()=>Math.max(0,Math.min(av.d,B.agora()-av.t));
/* o que mostrar: nome da parte e o primeiro acorde (ou as primeiras palavras); na troca de música, nome, tom e a parte de entrada */
function avTexto(ac,n){const c=cifra(av.c),t=tomDe(c),P=partes(transpor(c.texto,n,t));if(av.b<0)return{musica:true,nome:c.titulo,tom:ac?somaTom(t,n):'',det:P[0]?.nome||''};
  const p=P.find(x=>x.b==av.b);if(!p)return null;const l=p.txt.find(x=>x&&ehAcordes(x)),v=p.txt.find(x=>x.trim()&&!ehAcordes(x)&&!/^\s*\*[^*]+\*$/.test(x));
  return{nome:p.nome,tom:ac&&l?semNota(l).split(/[\s|]+/).find(x=>AC.test(x)).replace(/^\(|\)$/g,''):'',det:ac?'':(v||'').replace(/\*[^*]*\*/g,'').trim().replace(/ {2,}/g,' ')}}
const avTempoCss=()=>`--d:${av.d}ms;--f:-${Math.round(avFoi())}ms`;
function avPinta(){if(S.v=='telao')return tlPinta();const z=$('avi');if(!z)return;const x=av&&avTexto(vePalco(),tomAtual(av.c));z.hidden=!x;z.className=x?.musica?'mus':'';z.style.cssText=x?avTempoCss():'';
  z.innerHTML=x?`<i class="enche"></i><div><span class="s">A seguir${x.musica&&x.det?' · '+esc(x.det):''}</span><p><b>${esc(x.nome)}</b>${x.tom?`<b class="tom">${esc(x.tom)}</b>`:''}${!x.musica&&x.det?`<span class="d">${esc(x.det)}</span>`:''}</p></div>${S.cond?`<button data-a="avSai" aria-label="Cancelar a troca">${I.xis}</button>`:''}`:'';avMarca()}
function avMarca(){for(const b of document.querySelectorAll('.blocos button,.abas button'))b.classList.toggle('vem',!!av&&S.cond&&(b.dataset.a=='bloco'?av.c==S.id&&av.b==b.dataset.i:av.b<0&&av.c==b.dataset.i))}

/* ---- espelhamento: quem conduz manda música, linha e bloco; os outros seguem ---- */
const ABA=Math.random().toString(36).slice(2,10);
let segue=ls.get('cifra-segue',true),livre=false,vivo=null,seq=0,gAtual={b:-1,g:0};
const aoVivo=()=>vivo&&!vivo.fim&&vivo.cu==S.cu;
function barra(){const b=$('bseg');if(!b)return;const on=aoVivo()&&!S.cond,era=b.hidden;b.hidden=!on;
  if(on){const [k,t,d]=!B.ligado?['fora','Offline','Sem internet: rolando por conta própria']:!segue?['solto','Seguir','Você não está seguindo o líder. Toque para seguir']:livre?['volta','Voltar','Você saiu do ponto do líder. Toque para voltar']:['junto','Ao vivo','Sua tela segue o líder. Toque para parar de seguir'];b.className=k;b.innerHTML=`<i></i>${t}`;b.title=d;b.setAttribute('aria-label',t+'. '+d)}
  if($('bed'))$('bed').hidden=S.cond||on;if(era==on)centraAba()}
function estado(x){return{cu:S.cu,c:S.id,l:viagem?viagem.l:pousado()?pouso.l:$('rol')?Math.round(linhaTopo()*100)/100:0,...gAtual,de:ABA,ini:S.ini,n:++seq,t:B.agora(),m:host()?'host':eu()?.id||'',av,...x}}
let relogio=null;
function envia(x){if(x&&'g'in x)gAtual={b:x.b,g:x.g};if(!S.cond||S.v!='ler')return;
  const ja=()=>{clearTimeout(relogio);relogio=null;if(!S.cond&&!x?.fim)return;B.fala(estado(x)).catch(e=>{if(e?.code=='PERMISSION_DENIED'&&S.cond){S.cond=false;tGps();barra();const g=$('gmsg');if(g)g.textContent='Sua conta não pode conduzir esta lista'}})};
  if(x)ja();else if(!relogio)relogio=setTimeout(ja,180)}
function assume(){if(!B.ligado){$('gmsg').textContent='Sem internet para conduzir';return}
  S.cond=true;S.ini=B.agora();livre=false;tGps();barra();
  envia({})}
function solta(){avFim();envia({fim:true});S.cond=false;tGps();barra()}
function recebe(e){if(!e||typeof e!='object'||e.de==ABA||!culto(e.cu)||!cifra(e.c)||!(e.m=='host'||culto(e.cu).lideres?.includes(e.m)))return;
  if(!(B.agora()-e.t<4*36e5))return;
  if(vivo&&(e.de==vivo.de?e.n<=vivo.n&&!(e.fim&&!vivo.fim):e.ini<vivo.ini&&!vivo.fim))return;
  if(e.fim&&vivo&&e.de!=vivo.de)return;
  if(S.cond&&e.cu==S.cu){if(e.fim||e.ini<S.ini)return;avFim();S.cond=false;tGps();$('gmsg').textContent='Outro líder assumiu a condução'}
  const antes=vivo;vivo=e;if(S.v=='telao'){avRecebe(e);return tlSegue(e)}if(!antes||e.c!=antes.c||e.g!=antes.g)livre=false;
  if(!e.fim&&segue&&!livre)aplica(e,false,antes);avRecebe(e);barra()}
function aplica(e,volta,antes){
  if(S.v!='ler'){if(S.v!='inicio'||host()||volta||!culto(e.cu).musicos.includes(eu()?.id)||(antes&&antes.c==e.c&&antes.g==e.g))return}else if(S.cu!=e.cu)return;
  const nova=S.v!='ler'||S.id!=e.c;if(nova){const lp=S.limpo;abre(e.c,e.cu);if(lp){S.limpo=true;classe()}}
  if(tocando)para();
  if(!volta&&e.g&&(antes?e.g!=antes.g:B.agora()-e.t<4000&&e.t-e.g<1500)&&irBloco(+e.b))return;
  if(viagem?Math.abs(viagem.l-e.l)<1:pousado()&&pouso.l==e.l&&!nova)return;/* já está indo para lá */
  if(volta||nova)vaiLinha(+e.l||0);else suave(yLinha(+e.l||0))}
function solto(){viagem=null;if(aoVivo()&&!S.cond&&segue&&!livre){livre=true;alvo=null;barra()}}
/* voltou a internet: quem conduz retoma */
function ligou(on){if(!on)B.caiu();if(S.v=='telao')tlPinta();if(on&&S.cond&&S.v=='ler')envia({});if(S.v=='ler')barra();if(S.cond){const g=$('gmsg');if(g)g.textContent=on?'':'Sem internet: a banda não está seguindo'}}

/* ---- telão: um PC ligado na tela do palco. mostra só a parte atual, no maior tamanho que couber, e segue quem conduz ---- */
let tl={c:null,cu:null,i:0,visto:''},tlFora=0,tlBarra=0,tlEspera=0;
const tlAc=()=>ls.get('cifra-telao-ac',false);
/* parte = divisão entre colchetes; sem colchetes, cada estrofe. "ini" é a linha no texto, a mesma que o líder transmite */
function partes(txt){const L=txt.replace(/\r/g,'').replace(/\t/g,'    ').split('\n').map(x=>x.trimEnd()),P=[];let p=null,b=0;
  L.forEach((l,i)=>{const m=/^\s*\[([^\]]+)\]\s*(.*)$/.exec(l);
    if(m)return P.push(p={nome:m[1].trim(),obs:m[2].replace(/\*/g,'').trim(),ini:i,b:b++,t:[]});
    if(!l){if(p){if(p.b==null)p=null;else p.t.push('')}return}
    if(!p)P.push(p={nome:'',obs:'',ini:i,b:null,t:[]});p.t.push(l)});
  const temLetra=q=>q.t.some(l=>l&&!ehAcordes(l)&&!/^\s*\*[^*]+\*$/.test(l));
  const R=P.filter(q=>q.b!=null||temLetra(q));
  /* [Refrão] sozinho, sem texto embaixo, repete o refrão já escrito */
  R.forEach((q,k)=>{q.txt=q.t.join('\n').trim()?q.t:[];if(!q.txt.length&&q.nome){const o=R.slice(0,k).reverse().find(x=>x.nome.toLowerCase()==q.nome.toLowerCase()&&x.txt.length);if(o)q.txt=o.txt}q.letra=temLetra({t:q.txt})});return R}
function parteDaLinha(P,e){const g=P.findIndex(p=>p.b!=null&&p.b==e.b);if(g>=0&&e.g&&Math.abs(e.l-P[g].ini)<1.5)return g;
  let k=0;P.forEach((p,i)=>{if(p.ini<=e.l+2)k=i});return k}
const tlLista=()=>culto(tl.cu)||D.cultos.filter(c=>c.data>=hojeISO()&&(adm||c.musicos.includes(euId))).sort(ordem)[0];
const tlNoAr=()=>vivo&&!vivo.fim&&culto(vivo.cu)&&cifra(vivo.c);
function tTelao(){if(!adm&&!eu()){S.v='inicio';return tela()}
  app.innerHTML=`<div id="tl"></div><div class="tlbarra" id="tlb"><button data-a="tlAnt" aria-label="Parte anterior">${I.volta}</button><button data-a="tlProx" aria-label="Próxima parte">${ic('M9 5l7 7-7 7')}</button><button data-a="tlAcordes" id="tlac"></button>${document.documentElement.requestFullscreen?'<button data-a="tlCheia">Tela cheia</button>':''}<button data-a="tlSai">Sair do telão</button></div>`;
  tl.visto='';if(tlNoAr())tlSegue(vivo);else tlPinta();tlMostra()}
function tlSegue(e){clearTimeout(tlFora);tlFora=0;
  if(e.fim){tlFora=setTimeout(()=>{if(S.v=='telao'&&!tlNoAr()){tl.c=null;tlPinta()}},12e4);return tlPinta()}
  Object.assign(tl,{c:e.c,cu:e.cu,i:parteDaLinha(partes(cifra(e.c).texto),e)});tlPinta()}
function tlPinta(){const z=$('tl');if(!z)return;const cu=tlLista(),c=tl.c&&cifra(tl.c),no=!!tlNoAr();$('tlac').textContent=tlAc()?'Só letra':'Com acordes';
  const st=`<span class="tlst${no&&B.ligado?' ar':''}"><i></i>${!B.ligado?'Sem internet':no?'Ao vivo':c?'Fora do ar':''}</span>`;
  if(!c){z.className='espera';tl.visto='';z.innerHTML=`<div>${LOGO}<h1>${esc(cu?.nome||'Cifras no palco')}</h1><p>${cu?esc(quando(cu)):'Nenhuma lista marcada para este telão.'}</p>${cu?`<p class="dim">${B.ligado?'Esperando o líder começar a conduzir':'Sem internet: esperando a conexão'}</p>`:''}</div>`;return}
  S.cu=tl.cu;S.id=tl.c;const t=tomDe(c),n=item()?.n||0,P=partes(transpor(c.texto,n,t));tl.i=Math.max(0,Math.min(tl.i,P.length-1));const p=P[tl.i],q=P[tl.i+1];
  const it=(cu?.itens||[]).filter(i=>cifra(i.c)),k=it.findIndex(i=>i.c==c.id),prox=q?(q.nome||'')+(q.nome&&q.obs?' '+q.obs:''):it[k+1]?cifra(it[k+1].c).titulo:'';
  const corpo=p&&(p.letra||tlAc()&&p.txt.length)?desenha(p.txt.join('\n').replace(/^\n+/,''),999,!tlAc()):'';
  const topo=`<header><h2>${p?.nome&&corpo?`<b>${esc(p.nome)}</b>${p.obs?`<i>${esc(p.obs)}</i>`:''}`:''}</h2><span class="tlm">${esc(c.titulo)}${tlAc()?` <b class="tom">${esc(somaTom(t,n)||'')}</b>`:''}</span>${st}</header>`;
  const a=av&&avTexto(tlAc(),culto(tl.cu)?.itens.find(i=>i.c==av.c)?.n||0);
  const pe=a?`<footer class="ja" style="${avTempoCss()}"><i class="enche"></i><span>A seguir</span><b>${esc(a.nome)}</b>${a.tom?`<b class="tom">${esc(a.tom)}</b>`:''}${a.musica&&a.det?`<span>${esc(a.det)}</span>`:''}</footer>`:`<footer>${prox?`<span>${q?'A seguir':'Próxima música'}</span><b>${esc(prox)}</b>`:''}</footer>`;
  const meio=corpo||`<div class="tlnome"><b>${esc(p?.nome||c.titulo)}</b>${p?.obs?`<i>${esc(p.obs)}</i>`:''}</div>`;
  const ch=[c.id,tl.i,tlAc(),meio].join('|'),muda=ch!=tl.visto;z.className=tlAc()?'ac':'so';
  if(!muda){z.querySelector('header').outerHTML=topo;z.querySelector('footer').outerHTML=pe;return}
  tl.visto=ch;z.innerHTML=topo+`<main><div class="tlx cif" id="tlx">${meio}</div></main>`+pe;tlCabe()}
/* maior letra que mostra a parte inteira, em uma ou duas colunas; nunca corta */
function tlCabe(){const x=$('tlx');if(!x)return;const m=x.parentNode,W=m.clientWidth,H=m.clientHeight,nome=!!x.querySelector('.tlnome'),max=Math.min(innerHeight*(nome?.3:.135),innerWidth*(nome?.16:.1));
  const cabe=(f,k)=>{x.style.fontSize=f+'px';x.style.columnCount=k;return x.scrollHeight<=H+1&&x.scrollWidth<=W+1&&![...x.querySelectorAll('pre,.m,b')].some(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline')};
  const melhor=k=>{let a=8,b=max;if(cabe(b,k))return b;for(let i=0;i<9;i++){const c=(a+b)/2;cabe(c,k)?a=c:b=c}return a};
  const u=melhor(1),d=nome?0:melhor(2),k=d>u*1.25?2:1;x.style.columnCount=k;x.style.fontSize=(k==2?d:u)+'px';x.classList.toggle('duascol',k==2)}
function tlMostra(){document.body.classList.add('mexeu');clearTimeout(tlBarra);tlBarra=setTimeout(()=>{if($('tlb')?.contains(document.activeElement))document.activeElement.blur();document.body.classList.remove('mexeu')},3500)}
/* setas do teclado ou passador de slides: serve de reserva se ninguém estiver conduzindo */
function tlAnda(n){const l=tlLista(),it=(l?.itens||[]).filter(i=>cifra(i.c));if(!it.length)return;
  if(!tl.c){if(n>0)Object.assign(tl,{c:it[0].c,cu:l.id,i:0})}
  else{const k=it.findIndex(i=>i.c==tl.c),q=partes(cifra(tl.c).texto).length;
    if(tl.i+n>=0&&tl.i+n<q)tl.i+=n;else if(it[k+n]){tl.c=it[k+n].c;tl.i=n>0?0:partes(cifra(tl.c).texto).length-1}}
  tlPinta()}
const tlCheia=()=>{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.().catch(()=>{})};
for(const t of['mousemove','touchstart','click'])addEventListener(t,()=>{if(S.v=='telao')tlMostra()},{passive:true});
addEventListener('keydown',e=>{if(S.v!='telao'||(/^( |Enter)$/.test(e.key)&&e.target.closest?.('button')))return;const s={PageDown:1,ArrowRight:1,ArrowDown:1,' ':1,Enter:1,PageUp:-1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();tlAnda(s)}});
addEventListener('resize',()=>{if(S.v=='telao'){clearTimeout(tlEspera);tlEspera=setTimeout(tlCabe,80)}});

function abre(id,cu){para();viagem=null;gAtual={b:-1,g:0};alvo=null;Object.assign(S,{v:'ler',id,cu,top:0,limpo:false});tela();acesa();envia({})}

/* ---- cifra colada de outro lugar: separa título e tom, tira tablatura e sobras, arruma as divisões ---- */
const simples=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const PARTE=[[/^intro(ducao)?$/,'Intro'],[/^(primeira parte|1a? parte|parte 1|verse 1)$/,'Verso 1'],[/^(segunda parte|2a? parte|parte 2|verse 2)$/,'Verso 2'],[/^(terceira parte|3a? parte|parte 3|verse 3)$/,'Verso 3'],[/^(quarta parte|4a? parte|parte 4|verse 4)$/,'Verso 4'],[/^(verse|verso|estrofe)$/,'Verso'],[/^(chorus|refrao|coro)$/,'Refrão'],[/^(pre refrao|pre chorus|pre coro)$/,'Pré-Refrão'],[/^(bridge|ponte)$/,'Ponte'],[/^(outro|final|ending)$/,'Final'],[/^(interludio|interlude|instrumental|solo)$/,null]];
const nomeParte=t=>{const r=PARTE.find(([x])=>x.test(simples(t)));return r?r[1]||t.trim():null};
function limpa(bruto){let tom='',forma='',capo=false,titulo='',artista='';
  let L=bruto.replace(/\r\n?/g,'\n').replace(/[\u200b-\u200d\ufeff]/g,'').replace(/\u00a0/g,' ').replace(/\t/g,'    ').split('\n').map(l=>l.trimEnd());
  const sobra=l=>/^\s*(https?:\/\/|www\.)\S+\s*$/i.test(l)||/^\s*(afina[çc][ãa]o|tuning)\b.*:/i.test(l)||/^\s*parte \d+ de \d+\s*$/i.test(l)||/^\s*\[?\s*(tab|dedilhado)\b[^\]]*\]?\s*$/i.test(l)||/^\s*([A-Ga-g][#b]?)?\s*\|.*--/.test(l);
  const ePar=l=>/^\s*\[[^\]]+\]/.test(l)||!!nomeParte(l.replace(/^[\s(]+|[\s):]+$/g,''));
  /* cabeçalho: até 3 linhas soltas no começo, separadas do resto; verso que já tem acorde embaixo não entra aqui */
  const cabe=[];let meta=false;L=L.filter((l,i)=>{const t=/^\s*(?:tom|key)\s*:\s*([A-G][#b]?m?)(?![a-z])(.*)$/i.exec(l);
    if(t&&!tom){tom=t[1][0].toUpperCase()+t[1].slice(1);forma=/forma.*tom de\s+([A-G][#b]?m?)/i.exec(t[2])?.[1]||'';return false}
    if(/^\s*capo(traste)?\b/i.test(l)){capo=!/sem capo|no capo/i.test(l);return false}return !sobra(l)});
  const com=L.findIndex(l=>ePar(l)||ehAcordes(l)||/^\s*\*/.test(l)),ini=com<0?[]:L.slice(0,com),cheias=ini.filter(l=>l.trim());
  if(cheias.length&&cheias.length<=3&&cheias.every(l=>l.trim().length<=70)&&(!ini.at(-1)?.trim()||ePar(L[com]))){L=L.slice(com);const[a,b]=cheias.map(l=>l.trim()),p=/^(.+?)\s+[-–—]\s+(.+)$/.exec(a);titulo=p?p[1]:a;artista=p?p[2]:b||''}
  const R=[];for(const l of L){let m=/^\s*\[([^\]]+)\]\s*(.*)$/.exec(l);
    if(!m&&l.trim()&&!ehAcordes(l)){const x=/^\s*\(?([^():]{3,20}?)\)?\s*:?\s*(\(?\d+\s*x\)?)?\s*$/i.exec(l);if(x&&nomeParte(x[1]))m=[l,x[1],x[2]||'']}
    if(!m){if(l||R.at(-1))R.push(l);continue}
    if(R.at(-1))R.push('');const r=m[2].trim();R.push(`[${nomeParte(m[1])||m[1].trim()}]`+(r&&!ehAcordes(r)?' '+r:''));if(r&&ehAcordes(r))R.push(r)}
  let texto=R.join('\n').trim()?R.join('\n').replace(/^\n+|\s+$/g,''):'';
  if(tom&&forma){texto=transpor(texto,pc(tom)-pc(forma),forma);capo=false}
  return{titulo,artista,tom:tom||primeiro(texto),texto,capo,chute:!tom}}

/* ---- folha: por cima de qualquer tela, sem parar a condução. busca no repertório ou recebe cifras coladas ---- */
const fd=document.createElement('dialog');fd.id='folha';document.body.append(fd);
const TONS=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B','Cm','C#m','Dm','Ebm','Em','Fm','F#m','Gm','G#m','Am','Bbm','Bm'];
let fo={};
const fMsg=t=>{const m=$('fmsg');if(m)m.textContent=t||''};
const fErro=e=>fMsg({offline:'Sem internet. Tente de novo quando a conexão voltar.',demora:'A conexão está lenta. Confira se a música já entrou antes de tentar de novo.'}[e?.code]||'Não deu certo. Peça ao responsável para publicar as regras novas do Firebase.');
function fAbre(m){fo={m,cu:S.v=='ler'?S.cu:null,q:'',lista:adm?null:[],salvas:0,c:null};fTela();if(!fd.open)fd.showModal();
  if(m=='busca'){if(largo())$('fq').focus();if(!adm){fMsg('Abrindo o repertório…');const f=fo;B.repertorio().then(l=>{if(fo!=f)return;f.lista=l;fMsg();if(f.m=='busca')fLista()},e=>fo==f&&fErro(e))}}}
const fCab=(t,v)=>`<header>${v?`<button data-f="volta" aria-label="Voltar">${I.volta}</button>`:''}<h2>${t}</h2><button data-f="fecha" aria-label="Fechar">${I.xis}</button></header>`;
function fTela(){fd.className='f-'+fo.m;fd.innerHTML=({busca:()=>fCab('Pôr música na lista')+`<input id="fq" type="search" enterkeyhint="search" autocomplete="off" aria-label="Buscar por nome, artista ou letra" placeholder="Nome, artista ou letra" value="${esc(fo.q)}"><p id="fmsg" role="status"></p><div id="fl"></div>`,
  tom:()=>{const c=fo.sel;return fCab(esc(c.titulo),1)+`<p class="dim">Em que tom a banda vai tocar?</p><div class="teclas">${opTons(tomDe(c),fo.n).map(o=>`<button data-f="tom" data-i="${o.n}" aria-pressed="${o.sel}">${esc(o.nome)}</button>`).join('')}</div><p id="fmsg" role="status"></p><button class="p" data-f="poe">Pôr na lista</button>`},
  cola:()=>fo.c?fConfere():fCab(fo.salvas?`${fo.salvas} ${fo.salvas==1?'cifra salva':'cifras salvas'}`:'Colar cifra',fo.cu)+`<p class="dim">Copie a cifra em outro site ou app e cole aqui. O tom, as divisões e a limpeza saem sozinhos.</p><button class="p" data-f="cola">${fo.salvas?'Colar a próxima':'Colar'}</button><p id="fmsg" role="status"></p><textarea id="fbruto" aria-label="Cifra copiada" placeholder="Ou segure aqui e escolha Colar" spellcheck="false" autocapitalize="off"></textarea><button data-f="segue">Continuar</button>`})[fo.m]();
  if(fo.m=='busca')fLista();if(fo.c&&fo.m=='cola')fPrevia()}
function fLista(){const z=$('fl');if(!z)return;const q=simples(fo.q),L=adm?D.cifras:fo.lista,na=new Set(culto(fo.cu)?.itens.map(i=>i.c)),letra=c=>simples(c.texto.split('\n').filter(l=>!ehAcordes(l)).join(' '));
  const a=[...L].sort((x,y)=>x.titulo.localeCompare(y.titulo)).map(c=>({c,p:!q||simples(c.titulo).startsWith(q)?0:simples(c.titulo+' '+c.artista).includes(q)?1:q.length>2&&letra(c).includes(q)?2:9})).filter(x=>x.p<9).sort((x,y)=>x.p-y.p);
  z.innerHTML=a.map(({c,p})=>`<button data-f="escolhe" data-i="${esc(c.id)}"${na.has(c.id)?' disabled':''}>${capa(c)}<span><b>${esc(c.titulo)}</b><small>${na.has(c.id)?'Já está na lista':esc([c.artista,p==2?'achada pela letra':''].filter(Boolean).join(' · '))}</small></span><span class="tom">${esc(tomDe(c)||'')}</span></button>`).join('')+(a.length||!adm&&!L.length?'':`<p class="dim">${L.length?'Nenhuma cifra com esse nome.':'O repertório está vazio.'}</p>`)+(adm?'<button class="colar" data-f="irColar">Colar uma cifra nova</button>':'')}
function fConfere(){const c=fo.c,ja=D.cifras.find(x=>simples(x.titulo)==simples(c.titulo)&&c.titulo.trim()),T=c.tom&&!TONS.includes(c.tom)?[c.tom,...TONS]:TONS;
  return fCab('Confira a cifra',1)+`<div class="fcampos"><label>Título<input id="ftit" value="${esc(c.titulo)}" autocomplete="off"></label><label>Artista (opcional)<input id="fart" value="${esc(c.artista)}" autocomplete="off"></label><label>Tom<select id="ftom"><option value="">Escolha</option>${T.map(t=>`<option${t==c.tom?' selected':''}>${t}</option>`).join('')}</select></label></div>
  <p id="favisos" class="dim"></p><div class="acoes"><button data-f="meio" data-i="-1">−½ tom</button><button data-f="meio" data-i="1">+½ tom</button><button data-f="texto">${fo.ed?'Ver no palco':'Ajustar texto'}</button></div>
  ${fo.ed?`<textarea id="ftexto" aria-label="Texto da cifra" spellcheck="false" autocapitalize="off">\n${esc(c.texto)}</textarea>`:'<div class="prev cif" id="fprev" role="region" aria-label="Como fica no palco" tabindex="0"></div>'}<p id="fmsg" role="status"></p>
  <div class="acoes fim2">${fo.cu?'<button class="p" data-f="salvaPoe">Salvar e pôr na lista</button>':'<button data-f="salvaFecha">Salvar e fechar</button><button class="p" data-f="salva">Salvar e colar outra</button>'}</div>`}
function fPrevia(){const p=$('fprev');if(p)p.innerHTML=desenha(fo.c.texto,colunas(p));const c=fo.c,a=[];if(D.cifras.some(x=>c.titulo.trim()&&simples(x.titulo)==simples(c.titulo)))a.push('Já existe uma cifra com esse título; salvar cria outra.');
  if(!c.texto.split('\n').some(ehAcordes))a.push('Não achei acordes neste texto.');if(!blocos(c.texto).length)a.push('Sem divisões: em Ajustar texto, escreva [Verso] e [Refrão] para o GPS funcionar.');if(c.chute&&c.tom)a.push('O tom veio do primeiro acorde: confira.');if(c.capo)a.push('O original usa capotraste: confira o tom.');$('favisos').textContent=a.join(' ')}
function fRecebe(t){if(!t.trim())return fMsg('Não há texto copiado. Copie a cifra e tente de novo.');fo.c=limpa(t);fo.ed=false;fTela();fd.scrollTop=0;if(!fo.c.titulo&&largo())$('ftit').focus()}
async function fSalva(){const{capo,chute,...c}=fo.c;c.titulo=c.titulo.trim();c.artista=c.artista.trim();if(!c.titulo){fMsg('Escreva o título.');$('ftit').focus();return null}if(!c.texto.trim()){fMsg('A cifra está vazia.');return null}
  if(fo.indo)return null;fo.indo=true;fMsg('Salvando…');const nova={id:novoId('c'),compositor:'',...c};try{await B.grava(D,{...D,cifras:[...D.cifras,nova]});return nova}catch(e){fMsg(e?.code=='offline'?'Sem internet. A cifra continua aqui; salve quando a conexão voltar.':'Não foi possível salvar. A cifra continua aqui; tente de novo.');return null}finally{fo.indo=false}}
async function fPoe(c,n){if(fo.indo)return;fo.indo=true;fMsg('Colocando na lista…');abaNova=c.id;
  try{await B.acrescenta(fo.cu,{c:c.id,n});fd.close();setTimeout(()=>{if(abaNova==c.id){abaNova=null;app.querySelector('.abas .nova')?.classList.remove('nova')}},4000)}catch(e){abaNova=null;fErro(e)}finally{fo.indo=false}}
const fSuja=()=>fo.m=='cola'&&(!!fo.c||!!$('fbruto')?.value.trim());
const Z={fecha(_,b){fSuja()?confirma(b,()=>fd.close()):fd.close()},
  volta(_,b){if(fo.m=='tom'){fo.m='busca';return fTela()}const f=()=>{if(fo.c)fo.c=null;else fo.m='busca';fTela()};fSuja()?confirma(b,f):f()},
  escolhe(i){fo.sel=(adm?D.cifras:fo.lista).find(c=>c.id==i);fo.n=0;fo.m='tom';fTela()},tom(i){fo.n=+i;fTela()},poe(){fPoe(fo.sel,fo.n)},
  irColar(){fo.m='cola';fo.c=null;fTela()},async cola(){let t;try{t=await navigator.clipboard.readText()}catch{$('fbruto').focus();return fMsg('Segure no campo abaixo e escolha Colar.')}fRecebe(t)},segue(){fRecebe($('fbruto').value)},
  meio(i){const c=fo.c,t=c.tom||primeiro(c.texto);c.texto=transpor(c.texto,+i,t);c.tom=somaTom(t,+i);fTela()},texto(){fo.ed=!fo.ed;fTela()},
  async salva(){if(await fSalva()){fo.salvas++;fo.c=null;fTela()}},async salvaFecha(){if(await fSalva())fd.close()},async salvaPoe(){const c=await fSalva();if(c){fo.c=null;fo.sel=c;fo.n=0;await fPoe(c,0);if(fd.open){const m=$('fmsg')?.textContent;fo.m='tom';fTela();fMsg(m)}}}};
fd.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)Z[b.dataset.f](b.dataset.i,b);else if(e.target==fd&&!fSuja())fd.close()});
fd.addEventListener('cancel',e=>{if(fSuja())e.preventDefault()});
fd.addEventListener('input',e=>{const v=e.target.value;({fq(){fo.q=v;fLista()},ftit(){fo.c.titulo=v;fPrevia()},fart(){fo.c.artista=v},ftom(){fo.c.tom=v;fo.c.chute=false;fPrevia()},ftexto(){fo.c.texto=v;fPrevia()}})[e.target.id]?.()});
fd.addEventListener('paste',e=>{if(e.target.id=='fbruto'&&!e.target.value.trim()){const t=e.clipboardData?.getData('text/plain');if(t){e.preventDefault();fRecebe(t)}}});

/* ---- edição do texto ---- */
function poeTexto(a,b,novo,s0,s1){const x=$('texto'),r=x.scrollTop;S.d.texto=x.value.slice(0,a)+novo+x.value.slice(b);x.value=S.d.texto;x.focus();x.setSelectionRange(s0,s1);x.scrollTop=r;previa()}
function edTom(n){const x=$('texto'),a=x.selectionStart,b=x.selectionEnd,d=S.d,t=d.tom||primeiro(d.texto);
  if(b>a&&!S.previa){const v=x.value,i=v.lastIndexOf('\n',a-1)+1;let f=v.indexOf('\n',b-1);if(f<0)f=v.length;const o=transpor(v.slice(i,f),n,t);return poeTexto(i,f,o,i,i+o.length)}
  d.texto=transpor(d.texto,n,t);d.tom=somaTom(d.tom,n);const r=x.scrollTop;tCifra();$('texto').scrollTop=r}
const mexe=f=>{f(S.d.itens);tCulto()};
const confirma=(b,f)=>{if(!b.dataset.ok){const t=b.textContent;b.dataset.ok=1;b.textContent='Confirmar';setTimeout(()=>{delete b.dataset.ok;b.textContent=t},4000);return}f()};
const A={
  aba(i){S.aba=i;S.conta=false;tela()},como(i){S.como=i;tela()},sairComo(){S.como=null;S.cond=false;tela()},
  tocar(i){const c=culto(i)?.itens.find(x=>cifra(x.c));if(c)abre(c.c,i)},troca:i=>avPede(i,-1),verCifra(i){abre(i,null)},
  fechar(){if(S.cond)solta();if(aoVivo())livre=true;avFim();S.v='inicio';S.limpo=false;S.tons=false;tela()},
  tons(){S.tons=!S.tons;classe();painel()},tomDe:i=>poeTom(+i),orig:()=>poeTom(null),
  tomTodos(){const n=tomAtual();publica({cultos:D.cultos.map(c=>c.id==S.cu?{...c,itens:c.itens.map(i=>i.c==S.id?{...i,n}:i)}:c)},{tons:false})},
  letM(){tam=Math.max(11,tam-1);ls.set('cifra-tam',tam);corpo()},letP(){tam=Math.min(64,tam+1);ls.set('cifra-tam',tam);corpo()},
  play(){solto();tocando?para():toca()},velM(){vel=Math.max(1,vel-1);ls.set('cifra-vel',vel);botoes()},velP(){vel=Math.min(15,vel+1);ls.set('cifra-vel',vel);botoes()},
  novaCifra(){Object.assign(S,{v:'cifra',previa:false,de:'inicio',d:{id:novoId('c'),titulo:'',artista:'',compositor:'',tom:'',texto:''}});tela()},
  edCifra(i){if(S.cond)solta();Object.assign(S,{v:'cifra',previa:false,de:S.v,d:{...cifra(i)}});tela()},
  novoCulto(){Object.assign(S,{v:'culto',base:null,d:{id:novoId('l'),nome:'Culto',data:hojeISO(),hora:'',itens:[],musicos:[],lideres:[],novos:[]}});tela()},
  edCulto(i){Object.assign(S,{v:'culto',base:culto(i).itens.map(x=>x.c),d:{...structuredClone(culto(i)),novos:[]}});tela()},
  sair(){guarda();S.v=S.v=='cifra'&&S.de=='ler'?'ler':'inicio';S.d=null;tela()},
  salvar(){if(S.v=='cifra'){const d={...S.d,titulo:S.d.titulo.trim()};if(!d.titulo||!d.texto.trim())return msg('Preencha o título e a cifra.');
      return publica({cifras:poe(D.cifras,d)},S.de=='ler'?{v:'ler',d:null}:{v:'inicio',aba:'cifras',d:null})}
    const{novos,...c}=S.d;if(!c.nome.trim()||!c.data)return msg('Preencha o nome e a data do culto.');
    /* música que um líder pôs na lista enquanto ela estava aberta aqui */
    if(S.base)for(const i of culto(c.id)?.itens||[])if(!S.base.includes(i.c)&&!c.itens.some(x=>x.c==i.c))c.itens=[...c.itens,i];
    publica({cultos:poe(D.cultos,c),musicos:[...D.musicos,...novos.filter(m=>!musico(m.id))]},{v:'inicio',aba:'cultos',d:null})},
  excluir(_,b){confirma(b,()=>{const i=S.d.id;publica(S.v=='cifra'?{cifras:D.cifras.filter(c=>c.id!=i),cultos:D.cultos.map(c=>({...c,itens:c.itens.filter(x=>x.c!=i)}))}:{cultos:D.cultos.filter(c=>c.id!=i)},{v:'inicio',d:null})})},
  tiraMus(i,b){confirma(b,()=>publica({musicos:D.musicos.filter(m=>m.id!=i),cultos:D.cultos.map(c=>({...c,musicos:c.musicos.filter(x=>x!=i),lideres:(c.lideres||[]).filter(x=>x!=i)}))}))},
  async copia(i,b){const u=location.origin+location.pathname+'#m-'+musico(i).codigo;try{await navigator.clipboard.writeText(u);b.textContent='Copiado'}catch{msg(u)}},
  marca(t){const x=$('texto'),a=x.selectionStart,b=x.selectionEnd,v=x.value.slice(a,b);if(S.previa)return;t=='|'?poeTexto(a,b,'| ',a+2,a+2):poeTexto(a,b,t[0]+v+t[1],a+1,a+1+v.length)},
  maius(){const x=$('texto'),a=x.selectionStart,b=x.selectionEnd;if(b>a&&!S.previa)poeTexto(a,b,x.value.slice(a,b).toUpperCase(),a,b)},
  edM:()=>edTom(-1),edP:()=>edTom(1),previa(){S.previa=!S.previa;previa()},
  sobe:k=>mexe(l=>l.splice(k-1,0,...l.splice(k,1))),desce:k=>mexe(l=>l.splice(+k+1,0,...l.splice(k,1))),tira:k=>mexe(l=>l.splice(k,1)),
  marcaMus(i){const l=S.d.musicos;if(l.includes(i)){l.splice(l.indexOf(i),1);S.d.lideres=(S.d.lideres||[]).filter(x=>x!=i)}else l.push(i);tCulto()},
  marcaLid(i){const l=S.d.lideres||[];S.d.lideres=l.includes(i)?l.filter(x=>x!=i):[...l,i];tCulto()},
  tag(i,b){const t=b.dataset.t;if(cantor(musico(i))!=(t=='cantor'))publica({musicos:D.musicos.map(m=>m.id==i?{...m,tipo:t}:m)})},
  novoConvite(i,b){confirma(b,()=>publica({musicos:D.musicos.map(m=>m.id==i?{...m,codigo:B.codigoNovo(),entrou:false}:m)}))},
  telao(){S.v='telao';S.como=null;S.conta=false;tl.c=null;ls.set('cifra-telao',true);if(!document.fullscreenElement)tlCheia();acesa();tela()},tlSai(){ls.set('cifra-telao',false);if(document.fullscreenElement)document.exitFullscreen();clearTimeout(tlFora);S.v='inicio';tela()},
  tlAnt(){tlAnda(-1)},tlProx(){tlAnda(1)},tlCheia,tlAcordes(){ls.set('cifra-telao-ac',!tlAc());tlPinta()},
  irNovo(){$('mnome').focus()},conta(){S.conta=true;tela()},modo(){modo=modo=='criar'?'entrar':'criar';tela()},
  google(){tenta(B.google())},async lembra(){const e=$('email').value.trim();if(!e)return msg('Escreva seu e-mail primeiro.');if(await tenta(B.lembra(e))!==false)msg('Se houver uma conta com esse e-mail, enviamos o link para criar outra senha.')},
  sairConta(){if(S.cond)solta();S.como=null;S.conta=false;S.v='inicio';S.d=null;ls.set('cifra-telao',false);guarda();B.saiConta()},
  assume(){tenta(B.assumeApp())},
  async instala(){const p=instalar;instalar=null;await p?.prompt();tela()},
  exporta(){const {cifras,cultos}=D,musicos=D.musicos.map(({id,nome,tipo})=>({id,nome,tipo})),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({cifras,musicos,cultos},null,1)],{type:'application/json'}));a.download='cifras-dados-'+hojeISO()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},
  importa(){$('arq').click()},
  acordes(){const g=ls.get('cifra-acordes',{}),m=S.como||!adm?eu():null;g[m?.id||'host']=!vePalco();ls.set('cifra-acordes',g);const l=linhaTopo();corpo();vaiLinha(l);botoes()},
  gps(){S.gps=!S.gps;tGps();ajusta()},bloco:k=>avPede(S.id,+k),avSai(){avFim();envia({})},
  maisPalco(){fAbre('busca')},colar(){fAbre('cola')},
  avTempo(_,b){const l=[0,2,3,5];ls.set('cifra-aviso',l[(l.indexOf(avSeg())+1)%4]);b.innerHTML=avRotulo()},
  conduz(){S.cond?solta():assume()},
  segue(){if(!segue)segue=true,livre=false;else if(livre)livre=false;else segue=false;ls.set('cifra-segue',segue);if(segue&&vivo)aplica(vivo,true);barra()}};
const tenta=p=>p.then(()=>{},e=>{msg(e?.message&&!e.code?e.message:'Não deu certo. Tente de novo.');return false});
/* importar junta com o que já existe; o que tem o mesmo id é substituído pelo do arquivo */
async function importa(f){let x;try{x=JSON.parse(await f.text());if(!Array.isArray(x.cifras)||!Array.isArray(x.cultos)||x.cifras.some(c=>!/^[\w-]+$/.test(c.id)||!c.titulo||typeof c.texto!='string')||x.cultos.some(c=>!/^[\w-]+$/.test(c.id)||!Array.isArray(c.itens)))throw 0}catch{return msg('Este arquivo não é uma cópia do Cifras no palco.')}
  const junta=(a,b)=>b.reduce(poe,a),mus=(x.musicos||[]).filter(m=>/^[\w-]+$/.test(m.id)&&m.nome).map(m=>{const v=musico(m.id);return v?{...v,nome:m.nome,tipo:m.tipo}:{...novoMusico(m.nome,m.tipo=='cantor'?'cantor':'instrumental'),id:m.id}}),musicos=junta(D.musicos,mus),tem=i=>musicos.some(m=>m.id==i);
  await publica({cifras:junta(D.cifras,x.cifras),musicos,cultos:junta(D.cultos,x.cultos.map(c=>({hora:'',...c,musicos:(c.musicos||[]).filter(tem),lideres:(c.lideres||[]).filter(tem)})))},{conta:false})}
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)return A[b.dataset.a](b.dataset.i,b);
  if(e.target.closest('#rol')&&!String(getSelection())){S.limpo=!S.limpo;classe();ajusta()}});
app.addEventListener('input',e=>{const i=e.target.id;if(S.d&&i&&typeof S.d[i]=='string'&&i!='id')S.d[i]=e.target.value;if(i=='texto'&&largo())previa()});
app.addEventListener('change',e=>{const x=e.target;if(x.id=='arq'&&x.files[0])return importa(x.files[0]);if(x.id=='maisCifra'&&x.value)mexe(l=>l.push({c:x.value,n:0}));else if(x.dataset.tom)S.d.itens[x.dataset.tom].n=+x.value});
app.addEventListener('submit',e=>{e.preventDefault();const f=e.target.id;
  if(f=='flogin'){const m=$('email').value.trim(),s=$('senha').value;if(!m||!s)return msg('Escreva o e-mail e a senha.');msg('');tenta(modo=='criar'?B.cria(m,s):B.entra(m,s))}
  if(f=='fcod')usaConvite($('cod').value);
  if(f=='fmus'){const n=$('mnome').value.trim();n?publica({musicos:[...D.musicos,novoMusico(n,$('mtipo').value)]}):msg('Escreva o nome do músico.')}
  if(f=='fnovo'){const n=$('novoMus').value.trim();if(n){const m=novoMusico(n,$('novoTipo').value);S.d.novos.push(m);S.d.musicos.push(m.id);tCulto()}}});
app.addEventListener('scroll',e=>{if(e.target.id=='rol'){S.top=e.target.scrollTop;envia()}},true);
addEventListener('keydown',e=>{if(S.v!='ler'||fd.open||(e.key==' '&&e.target.closest?.('button')))return;
  const s={PageDown:1,ArrowRight:1,ArrowDown:1,' ':1,PageUp:-1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!s)return;e.preventDefault();solto();const r=$('rol');r.scrollBy({top:s*r.clientHeight*.8})});
for(const t of['touchmove','wheel'])app.addEventListener(t,e=>{if(e.target.closest('#rol'))solto()},{passive:true});
let larg=innerWidth;addEventListener('resize',()=>{if(innerWidth==larg)return;larg=innerWidth;if(S.v=='ler')ajusta();if(S.v=='cifra')previa()});
function leCodigo(){const m=/^#m-([A-Z0-9]+)$/i.exec(location.hash);if(m){codigo=m[1].toUpperCase();ls.set('cifra-convite',codigo);history.replaceState(null,'',location.pathname)}}
addEventListener('hashchange',()=>{leCodigo();if(papel=='semconvite'&&codigo)usaConvite(codigo);else if(!adm&&S.v=='inicio')tela()});
async function usaConvite(c){if(await tenta(B.usaConvite(c))!==false){codigo='';ls.set('cifra-convite','')}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(S.v=='ler'||S.v=='telao'))acesa()});

/* guarda o que está sendo digitado se o app for fechado no meio */
const rascunho=()=>{if(adm&&S.d&&!salvando)guarda({v:S.v,d:S.d})};
addEventListener('pagehide',rascunho);document.addEventListener('visibilitychange',()=>{if(document.hidden)rascunho()});

/* ---- dados chegando: na abertura, ao entrar na conta e sempre que o responsável salva ---- */
let pend=null,tentou=false;
function recebeDados(x){if(salvando){pend=x;return}
  const antes=papel,novo=x.D||{cifras:[],musicos:[],cultos:[]},igual=antes==x.papel&&euId==(x.eu||null)&&JSON.stringify(D)==JSON.stringify(novo);
  papel=x.papel;conta=x.conta||'';adm=papel=='dono';euId=x.eu||null;if(igual&&papel!='abrindo')return;D=novo;
  if(S.como&&!musico(S.como))S.como=null;
  if(papel=='semconvite'&&codigo&&!tentou){tentou=true;tela();return usaConvite(codigo)}if(papel!='semconvite')tentou=false;
  if(adm&&antes!='dono'){try{const r=JSON.parse(localStorage.getItem('cifra-rascunho2'));if(r){const{novos,...z}=r.d,y=(r.v=='cifra'?cifra:culto)(z.id);if(JSON.stringify(z)!=JSON.stringify(y)){S.v=r.v;S.d=r.d}else guarda()}}catch{}}
  else if(adm&&S.d&&S.v!='telao')return;
  if(ls.get('cifra-telao',false)&&antes=='abrindo'&&(adm||papel=='musico')){S.v='telao';S.d=null;acesa()}
  if(S.v=='telao')return tela();
  if(S.v=='ler'&&$('rol')&&cifra(S.id)&&(!S.cu||culto(S.cu))){const l=viagem?viagem.l:linhaTopo(),lp=S.limpo,b=blocoAtual,toca_=tocando;tela();S.limpo=lp;classe();ajusta();vaiLinha(l);blocoAtual=b;marcaBloco();if(toca_)toca()}
  else{const n=$('mnome')?.value,t=$('mtipo')?.value,y=app.querySelector('.rol')?.scrollTop;tela();if(n&&$('mnome')){$('mnome').value=n;$('mtipo').value=t}if(antes==papel&&y&&app.querySelector('.rol'))app.querySelector('.rol').scrollTop=y}
  if(vivo&&segue&&!livre&&antes!=papel&&!vivo.fim)aplica(vivo,true)}

addEventListener('beforeinstallprompt',e=>{e.preventDefault();instalar=e;if(S.v=='inicio'&&!S.d&&papel=='musico')tela()});
leCodigo();tela();document.fonts?.ready.then(()=>{if(S.v=='ler')corpo()});
B.inicia(recebeDados,e=>{recebe(e)},ligou);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
