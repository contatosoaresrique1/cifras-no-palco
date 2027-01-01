// Conversa com o Firebase: login, convites, cifras, listas e condução ao vivo.
import * as F from './vendor/firebase.js';
import config from './firebase-config.js';

const local=location.hostname=='localhost'&&location.port=='5055';   // testes com o simulador do Firebase
const cfg=local?{apiKey:'demo',authDomain:'demo-cifras.firebaseapp.com',databaseURL:'http://localhost:9000/?ns=demo-cifras-default-rtdb',projectId:'demo-cifras'}:config;
export const configurado=!!cfg.apiKey&&!!cfg.databaseURL;
let auth,db;
if(configurado){const app=F.initializeApp(cfg);auth=F.getAuth(app);auth.languageCode='pt-BR';db=F.getDatabase(app);
  if(local){F.connectAuthEmulator(auth,'http://localhost:9099',{disableWarnings:true});F.connectDatabaseEmulator(db,'localhost',9000)}}
const no=p=>F.ref(db,p);
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* ---- formato do app <-> formato do banco ---- */
const S=x=>String(x??'');
const deCifra=(id,c)=>({id,titulo:S(c.titulo),artista:S(c.artista),compositor:S(c.compositor),tom:S(c.tom),texto:S(c.texto)});
const deCulto=(id,c)=>({id,nome:S(c.nome),data:S(c.data),hora:S(c.hora),itens:Object.values(c.itens||{}).filter(i=>i&&i.c).map(i=>({c:S(i.c),n:+i.n||0})),musicos:Object.keys(c.musicos||{}),lideres:Object.keys(c.lideres||{})});
const marca=l=>Object.fromEntries((l||[]).map(i=>[i,true]));
const paraCifra=({id,...c})=>deCifraSem(c);
const deCifraSem=c=>({titulo:S(c.titulo),artista:S(c.artista),compositor:S(c.compositor),tom:S(c.tom),texto:S(c.texto)});
const paraCulto=c=>({nome:S(c.nome),data:S(c.data),hora:S(c.hora),itens:c.itens.map(i=>({c:i.c,n:+i.n||0})),musicos:marca(c.musicos),lideres:marca((c.lideres||[]).filter(i=>c.musicos.includes(i)))});

/* ---- estado ---- */
let avisa=()=>{},aoVivo=()=>{},aoLigar=()=>{},user=null,papel=null,desl=new Map(),val=new Map(),espera=new Set(),timer=0;
export let ligado=false,desvio=0;
export const agora=()=>Date.now()+desvio;
const para=p=>{desl.get(p)?.();desl.delete(p);val.delete(p);espera.delete(p)};
const paraTudo=()=>{for(const p of[...desl.keys()])para(p)};
function ouve(p,f){if(desl.has(p))return;espera.add(p);let fim=false;desl.set(p,()=>{fim=true;tira?.()});
  const tira=F.onValue(no(p),s=>{if(fim)return;val.set(p,s.val());espera.delete(p);f?.(s.val());monta()},()=>{if(fim)return;val.set(p,null);espera.delete(p);desl.delete(p);f?.(null);monta()});if(fim)tira()}

function monta(){clearTimeout(timer);timer=setTimeout(()=>{if(!user||espera.size)return;
  const dono=val.get('dono'),mem=val.get('membros/'+user.uid);
  if(dono==user.uid){marcaLideres();return sai('dono',{
    cifras:Object.entries(val.get('cifras')||{}).map(([i,c])=>deCifra(i,c)),
    cultos:Object.entries(val.get('cultos')||{}).map(([i,c])=>deCulto(i,c)),
    musicos:(()=>{const k={};for(const[c,x]of Object.entries(val.get('convites')||{}))k[x.musico]={codigo:c,entrou:!!x.usado,uid:x.usado||null};
      return Object.entries(val.get('musicos')||{}).map(([id,m])=>({id,nome:S(m.nome),tipo:S(m.tipo),codigo:'',entrou:false,uid:null,...k[id]}))})()})}
  const m=mem&&val.get('musicos/'+mem.musico);
  if(!m)return sai(dono?'semconvite':'semdono',null);
  const cultos=Object.keys(val.get('escala/'+mem.musico)||{}).map(i=>[i,val.get('cultos/'+i)]).filter(x=>x[1]).map(([i,c])=>deCulto(i,c)),ids=new Set(cultos.flatMap(c=>c.itens.map(i=>i.c)));
  sai('musico',{musicos:[{id:mem.musico,nome:S(m.nome),tipo:S(m.tipo)}],cultos,cifras:[...ids].filter(i=>val.get('cifras/'+i)).map(i=>deCifra(i,val.get('cifras/'+i)))},mem.musico)},30)}
function sai(p,D,eu){papel=p;if(user)ls.set('cache-'+user.uid,D?{papel:p,D,eu}:null);avisa({papel:p,D,eu,conta:user?.email||''})}

/* quem é líder em alguma lista pode procurar no repertório. fica fora do salvar para não travar se as regras forem antigas */
function marcaLideres(){if(!desl.has('lideres'))return;const q=new Set(Object.values(val.get('cultos')||{}).flatMap(c=>Object.keys(c.lideres||{}))),v=val.get('lideres')||{},u={};
  for(const m of q)if(!v[m])u[m]=true;for(const m in v)if(!q.has(m))u[m]=null;if(Object.keys(u).length)F.update(no('lideres'),u).catch(()=>{})}

/* quais partes do banco acompanhar */
let mid=null;
function assina(){const u=user.uid,dono=val.get('dono'),mem=val.get('membros/'+u);
  if(espera.has('dono')||espera.has('membros/'+u))return;
  if(dono==u){for(const p of['cifras','cultos','musicos','convites','lideres'])ouve(p);ouve('vivo',v=>{for(const e of Object.values(v||{}))aoVivo(e)});return}
  if(mid&&mid!=mem?.musico)for(const p of[...desl.keys()])if(p!='dono'&&p!='membros/'+u)para(p);
  mid=mem?.musico||null;if(!mid)return;
  ouve('musicos/'+mid);ouve('escala/'+mid,escala)}
function escala(v){const ids=Object.keys(v||{});for(const p of[...desl.keys()]){const m=/^(cultos|vivo)\/(.+)/.exec(p);if(m&&!ids.includes(m[2]))para(p)}
  for(const i of ids){ouve('cultos/'+i,itens);ouve('vivo/'+i,e=>e&&aoVivo(e))}itens()}
function itens(){const q=new Set();for(const[p,c]of val)if(p.startsWith('cultos/')&&c)for(const i of Object.values(c.itens||{}))if(i?.c)q.add('cifras/'+i.c);
  for(const p of[...desl.keys()])if(p.startsWith('cifras/')&&!q.has(p))para(p);for(const p of q)ouve(p)}

export function inicia(cb,vivo,lig){avisa=cb;aoVivo=vivo;aoLigar=lig;if(!configurado)return cb({papel:'semconfig'});
  F.onValue(no('.info/connected'),s=>{ligado=s.val()===true;aoLigar(ligado)});F.onValue(no('.info/serverTimeOffset'),s=>{desvio=s.val()||0});
  F.onAuthStateChanged(auth,u=>{paraTudo();mid=null;user=u;if(!u){papel=null;return avisa({papel:'fora'})}
    const c=ls.get('cache-'+u.uid);if(c?.D)avisa({...c,conta:u.email||''});else avisa({papel:'abrindo'});
    ouve('dono',assina);ouve('membros/'+u.uid,assina)})}

/* ---- conta ---- */
const erros={'auth/invalid-credential':'E-mail ou senha não conferem.','auth/wrong-password':'E-mail ou senha não conferem.','auth/user-not-found':'E-mail ou senha não conferem.','auth/email-already-in-use':'Esse e-mail já tem conta. Toque em Entrar.','auth/weak-password':'Use uma senha com pelo menos 6 caracteres.','auth/invalid-email':'Confira o e-mail.','auth/missing-password':'Escreva a senha.','auth/network-request-failed':'Sem internet. Tente de novo quando a conexão voltar.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos.','auth/popup-blocked':'O navegador bloqueou a janela do Google. Libere pop-ups ou entre com e-mail e senha.','auth/popup-closed-by-user':'A janela do Google foi fechada antes de terminar.','auth/cancelled-popup-request':'','auth/unauthorized-domain':'Este endereço ainda não foi autorizado no Firebase.','auth/operation-not-allowed':'Este tipo de login ainda não foi ativado no Firebase.'};
const trata=p=>p.catch(e=>{throw new Error(erros[e?.code]??'Não foi possível entrar. Tente de novo.')});
// sempre pergunta qual conta usar, em vez de repetir a última
const provedor=configurado?new F.GoogleAuthProvider().setCustomParameters({prompt:'select_account'}):null;
export const google=()=>trata(F.signInWithPopup(auth,provedor));
export const entra=(e,s)=>trata(F.signInWithEmailAndPassword(auth,e,s));
export const cria=(e,s)=>trata(F.createUserWithEmailAndPassword(auth,e,s));
export const lembra=e=>trata(F.sendPasswordResetEmail(auth,e));
export async function saiConta(){if(user)ls.set('cache-'+user.uid,null);await F.signOut(auth)}
export async function usaConvite(cod){cod=S(cod).trim().toUpperCase();if(!/^[A-Z0-9]{6,12}$/.test(cod))throw new Error('Confira o código do convite.');
  if(!ligado)throw new Error('Sem internet. Tente de novo quando a conexão voltar.');
  const c=(await F.get(no('convites/'+cod))).val();
  if(!c)throw new Error('Convite não encontrado. Confira com quem te enviou.');
  if(c.usado&&c.usado!=user.uid)throw new Error('Este convite já foi usado em outra conta. Peça um novo ao responsável.');
  await F.update(F.ref(db),{['membros/'+user.uid]:{musico:c.musico,codigo:cod},['convites/'+cod+'/usado']:user.uid})}
export const assumeApp=()=>F.set(no('dono'),user.uid);

/* ---- salvar: grava só o que mudou, tudo de uma vez ---- */
export function codigoNovo(){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(8));return[...r].map(x=>A[x%A.length]).join('')}
export async function grava(a,n){const u={},dif=(k,f)=>{const v=new Map(a[k].map(x=>[x.id,x])),w=new Map(n[k].map(x=>[x.id,x]));
    for(const[i,x]of w)if(JSON.stringify(f(x))!=JSON.stringify(v.has(i)?f(v.get(i)):null))u[k+'/'+i]=f(x);for(const i of v.keys())if(!w.has(i))u[k+'/'+i]=null};
  dif('cifras',paraCifra);dif('cultos',paraCulto);dif('musicos',m=>({nome:m.nome,tipo:m.tipo}));
  const va=new Map(a.musicos.map(m=>[m.id,m])),vn=new Map(n.musicos.map(m=>[m.id,m]));
  for(const[i,m]of vn){const o=va.get(i);if(m.codigo&&m.codigo!=o?.codigo){u['convites/'+m.codigo]={musico:i};if(o?.codigo)u['convites/'+o.codigo]=null;if(o?.uid)u['membros/'+o.uid]=null}}
  for(const[i,m]of va)if(!vn.has(i)){if(m.codigo)u['convites/'+m.codigo]=null;if(m.uid)u['membros/'+m.uid]=null}
  const esc=l=>new Set(l.flatMap(c=>c.musicos.map(m=>m+'/'+c.id))),ea=esc(a.cultos),en=esc(n.cultos);
  for(const e of en)if(!ea.has(e))u['escala/'+e]=true;for(const e of ea)if(!en.has(e))u['escala/'+e]=null;
  for(const c of a.cultos)if(!n.cultos.some(x=>x.id==c.id))u['vivo/'+c.id]=null;
  if(!Object.keys(u).length)return;if(!ligado)throw{code:'offline'};
  await prazo(F.update(F.ref(db),u))}
const prazo=p=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'demora'}),12000))]);

/* ---- no palco: procurar no repertório e pôr uma música no fim da lista ---- */
export async function repertorio(){if(!ligado)throw{code:'offline'};return Object.entries((await prazo(F.get(no('cifras')))).val()||{}).map(([i,c])=>deCifra(i,c))}
export async function acrescenta(cu,it){if(!ligado)throw{code:'offline'};const p='cultos/'+cu+'/itens';
  for(let k=0;;k++){const v=(await prazo(F.get(no(p)))).val()||{};if(Object.values(v).some(i=>i?.c==it.c))return;
    /* o líder só escreve em posição vazia: se outro acrescentou antes, tenta a seguinte */
    try{return await prazo(F.set(no(p+'/'+(Math.max(-1,...Object.keys(v).map(Number))+1)),{c:it.c,n:+it.n||0}))}catch(e){if(k>1||e?.code!='PERMISSION_DENIED')throw e}}}

/* ---- condução ao vivo ---- */
let queda=null;
export async function fala(e){if(!ligado)throw{code:'offline'};const r=no('vivo/'+e.cu);
  if(e.fim){queda?.cancel().catch(()=>{});queda=null}
  await F.set(r,e);
  // se o aparelho do líder cair, o servidor encerra a condução; só dá para registrar depois da primeira gravação
  if(!e.fim&&!queda){const q=queda=F.onDisconnect(r);q.update({fim:true}).catch(()=>{if(queda==q)queda=null})}}
export const caiu=()=>{queda=null};
