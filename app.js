'use strict';
{
/* ---------- utilidades ---------- */
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const okDate=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v);
const dm=s=>okDate(s)?s.slice(8,10)+'/'+s.slice(5,7):'';
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:NaN};
const kgf=n=>(Math.round(n*10)/10).toLocaleString('pt-BR')+' kg';
const fmtInt=n=>Math.round(n).toLocaleString('pt-BR');
const slug=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
const LSget=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const WD=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const PL={r:['#d62828','#fff'],b:['#1f4fd1','#fff'],y:['#f2b705','#111'],g:['#2a9d4b','#fff'],k:['#3a3d42','#fff'],o:['#e8590c','#fff'],v:['#7048e8','#fff']};

/* ---------- biblioteca de exercícios ---------- */
const LIB={
'supino-reto':['Supino reto com barra',['pe','tr','om'],'Escápulas juntas e pés firmes no chão; desça a barra até o meio do peito.','seg-1'],
'remada-curvada':['Remada curvada com barra',['co','tp','bi'],'Tronco inclinado uns 45° e coluna reta; puxe a barra em direção ao umbigo.','seg-2'],
'desenv-halteres':['Desenvolvimento com halteres',['om','tr'],'Sentado com encosto; suba sem arquear a lombar.','seg-3'],
'puxada-frontal':['Puxada frontal (pegada aberta)',['co','bi'],'Puxe até o alto do peito levando os cotovelos pra baixo; não jogue o corpo pra trás.','seg-4'],
'rosca-direta':['Rosca direta com barra',['bi','an'],'Cotovelos colados no corpo, sem balançar o tronco.','seg-5'],
'triceps-testa':['Tríceps testa',['tr'],'Só o antebraço se move; desça a barra até perto da testa.','seg-6'],
'leg-press-pesado':['Leg press (pesado)',['qu','gl'],'Pés na largura dos ombros; não tire o quadril do banco nem trave o joelho lá em cima.','ter-1'],
'hack':['Agachamento no hack',['qu','gl'],'Desça até a coxa ficar paralela ao chão, joelhos apontando pros pés.','ter-2'],
'mesa-flexora':['Mesa flexora',['po'],'Quadril colado no banco; desça devagar.','ter-3'],
'extensora':['Cadeira extensora',['qu'],'Segure 1 segundo com a perna esticada e controle a descida.','ter-4'],
'panturrilha-pe':['Panturrilha em pé',['pa'],'Alongue bem embaixo e suba até a ponta do pé.','ter-5'],
'prancha':['Prancha (abdominal)',['ab'],'Corpo reto da cabeça ao pé; contraia o abdômen e não deixe o quadril cair.','ter-6'],
'supino-inclinado':['Supino inclinado com halteres',['pe','om','tr'],'Banco a uns 30°; foca a parte de cima do peito.','qua-1'],
'peck-deck':['Peck deck (ou crucifixo)',['pe'],'Cotovelos levemente dobrados; sinta o peito alongar.','qua-2'],
'desenv-maquina':['Desenvolvimento na máquina',['om','tr'],'Costas apoiadas; não trave os cotovelos lá em cima.','qua-3'],
'elevacao-lateral':['Elevação lateral',['om'],'Carga leve; suba até a altura dos ombros, sem balançar.','qua-4'],
'triceps-corda':['Tríceps corda na polia',['tr'],'Cotovelos parados; abra a corda no final do movimento.','qua-5'],
'triceps-frances':['Tríceps francês (ou mergulho)',['tr'],'Cotovelos apontando pra cima e perto da cabeça; desça o halter atrás da nuca.','qua-6'],
'puxada-triangulo':['Puxada com triângulo',['co','bi'],'Peito estufado; leve o triângulo até o alto do peito.','qui-1'],
'remada-baixa':['Remada baixa (ou serrote)',['co','tp','bi'],'Puxe levando o cotovelo pra trás e junte as escápulas no final.','qui-2'],
'pulldown':['Pulldown com braço estendido',['co'],'Braços quase retos; empurre a barra até as coxas.','qui-3'],
'face-pull':['Face pull',['om','tp'],'Puxe a corda em direção ao rosto, abrindo os cotovelos.','qui-4'],
'rosca-alternada':['Rosca alternada',['bi','an'],'Gire o punho subindo, um braço de cada vez.','qui-5'],
'rosca-martelo':['Rosca martelo',['bi','an'],'Pegada neutra (palmas viradas pro corpo), sem balançar.','qui-6'],
'leg-press':['Leg press (mais repetições)',['qu','gl'],'Carga menor que no dia pesado; amplitude completa.','sab-1'],
'bulgaro':['Agachamento búlgaro (ou afundo)',['qu','gl'],'Tronco reto; o joelho de trás desce quase até o chão.','sab-2'],
'cadeira-flexora':['Cadeira flexora',['po'],'Sentado; puxe bem até embaixo.','sab-4'],
'elevacao-pelvica':['Elevação pélvica',['gl','po'],'Costas apoiadas no banco; suba o quadril e aperte o glúteo em cima.','sab-5'],
'panturrilha-sentado':['Panturrilha sentado',['pa'],'Segure 1 segundo lá em cima.','sab-6'],
'agachamento-livre':['Agachamento livre',['qu','gl'],'Barra apoiada no trapézio; desça com a coluna reta até a coxa ficar paralela.','agachamento-livre'],
'stiff':['Stiff com barra',['po','gl'],'Joelhos levemente dobrados; desça a barra rente às pernas com a coluna reta.','stiff'],
'terra':['Levantamento terra',['po','gl','co'],'Barra colada nas canelas; empurre o chão com os pés e mantenha a coluna neutra.','terra'],
'barra-fixa':['Barra fixa',['co','bi'],'Comece com os braços esticados e suba até o queixo passar da barra.','barra-fixa'],
'serrote':['Remada serrote',['co','bi'],'Um joelho e uma mão no banco; puxe o halter até a lateral do quadril.','serrote'],
'crucifixo':['Crucifixo com halteres',['pe'],'Cotovelos levemente dobrados; abra até sentir o peito alongar.','crucifixo'],
'supino-maquina':['Supino na máquina',['pe','tr','om'],'Ajuste o banco pra pegada ficar na altura do meio do peito.','supino-maquina'],
'crossover':['Crossover na polia',['pe'],'Tronco levemente inclinado; junte as mãos à frente do corpo.','crossover'],
'mergulho':['Mergulho nas paralelas',['tr','pe'],'Desça até o cotovelo fazer 90° e suba sem travar.','mergulho'],
'desenv-barra':['Desenvolvimento com barra',['om','tr'],'Em pé ou sentado; suba a barra em linha reta acima da cabeça.','desenv-barra'],
'encolhimento':['Encolhimento com halteres',['tp'],'Suba os ombros em direção às orelhas e segure 1 segundo.','encolhimento'],
'rosca-scott':['Rosca Scott',['bi'],'Braço apoiado no banco; desça até quase esticar o cotovelo.','rosca-scott'],
'rosca-punho':['Rosca de punho',['an'],'Antebraço apoiado; mova só o punho.','rosca-punho'],
'afundo':['Afundo com halteres',['qu','gl'],'Passo largo; o joelho de trás desce quase até o chão.','afundo'],
'abdutora':['Cadeira abdutora',['gl'],'Abra as pernas com controle e segure 1 segundo.','abdutora'],
'abdominal-infra':['Abdominal infra',['ab'],'Deitado; suba as pernas sem tirar a lombar do chão.','abdominal-infra'],
'abdominal-supra':['Abdominal supra',['ab'],'Suba só até tirar as escápulas do chão.','abdominal-supra']
};
const exInfo=it=>{const l=LIB[it.id];return l?{id:it.id,name:l[0],m:l[1],tip:it.t||l[2],img:l[3]}:{id:it.id,name:it.n||'Exercício',m:[],tip:it.t||'',img:null}};
const rangeOf=s=>{const m=String(s).match(/x\s*(\d+)(?:\s*[–-]\s*(\d+))?/i);return{top:m?+(m[2]||m[1]):0,sets:+(String(s).match(/^\s*(\d+)/)||[0,0])[1]}};

/* ---------- treino padrão ---------- */
const DEFAULT_PLAN=[
{n:'Superior',p:'r',f:'Dia de força. Exercícios compostos e pesados, poucas repetições e descanso longo (2–3 min).',ex:[['supino-reto','4 x 6–8'],['remada-curvada','4 x 6–8'],['desenv-halteres','3 x 8–10'],['puxada-frontal','3 x 8–10'],['rosca-direta','3 x 8–10'],['triceps-testa','3 x 8–10']]},
{n:'Inferior',p:'b',f:'Dia de força pras pernas. Leg press pesado no começo, depois volume nas máquinas.',ex:[['leg-press-pesado','4 x 6–8'],['hack','3 x 8–10'],['mesa-flexora','4 x 8–10'],['extensora','3 x 10–12'],['panturrilha-pe','4 x 10–15'],['prancha','3 x 30–60 s']]},
{n:'Push',p:'y',f:'Peito, ombro e tríceps com mais volume: repetições de 8 a 15 e descanso de 1–1,5 min nos isoladores.',ex:[['supino-inclinado','4 x 8–10'],['peck-deck','3 x 10–12'],['desenv-maquina','3 x 10–12'],['elevacao-lateral','4 x 12–15'],['triceps-corda','3 x 10–12'],['triceps-frances','3 x 8–12']]},
{n:'Pull',p:'g',f:'Costas e bíceps com mais volume. Puxe com as costas, não com os braços.',ex:[['puxada-triangulo','4 x 8–10'],['remada-baixa','4 x 8–12'],['pulldown','3 x 12'],['face-pull','3 x 12–15'],['rosca-alternada','3 x 10–12'],['rosca-martelo','3 x 10–12']]},
{rest:true},
{n:'Pernas',p:'o',f:'Pernas com mais repetições e unilateral. Leg press mais leve que no dia pesado.',ex:[['leg-press','4 x 10–12'],['bulgaro','3 x 10 cada perna'],['extensora','3 x 12–15'],['cadeira-flexora','3 x 10–12'],['elevacao-pelvica','3 x 10–12'],['panturrilha-sentado','4 x 12–15']]},
{rest:true}].map(d=>d.rest?{rest:true}:Object.assign({},d,{ex:d.ex.map(([id,s])=>({id,s}))}));
const OLD_IDS={seg:0,ter:1,qua:2,qui:3,sab:5};
const oldToNew=old=>{const m=String(old).match(/^(seg|ter|qua|qui|sab)-(\d)$/);if(!m)return null;const d=DEFAULT_PLAN[OLD_IDS[m[1]]];const it=d&&d.ex[+m[2]];return it?it.id:null};
function validPlan(p){
if(!Array.isArray(p)||p.length!==7)return null;
const out=p.map(d=>{if(!d||d.rest)return{rest:true};
const ex=(Array.isArray(d.ex)?d.ex:[]).slice(0,15).map(it=>it&&typeof it.id==='string'?{id:it.id.slice(0,48),s:String(it.s||'3 x 10–12').slice(0,30),n:it.n?String(it.n).slice(0,60):undefined,t:it.t?String(it.t).slice(0,200):undefined}:null).filter(Boolean);
return{n:String(d.n||'Treino').slice(0,30),p:d.p==='k'?'o':PL[d.p]?d.p:'r',f:String(d.f||'').slice(0,200),ex}});
return out;
}

/* ---------- gerador de treino ---------- */
Object.assign(LIB,{
'flexao':['Flexão de braço',['pe','tr','om'],'Corpo reto; se ficar pesado, apoie os joelhos no chão ou as mãos num banco.','flexao'],
'agachamento-goblet':['Agachamento com halter (goblet)',['qu','gl'],'Segure o halter junto ao peito e desça com a coluna reta até onde for confortável.','agachamento-goblet'],
'cardio':['Cardio leve (esteira inclinada, bike ou caminhada)',[],'Ritmo em que dá pra conversar com algum esforço. Prefira sem impacto se tiver sobrepeso ou dor no joelho.','cardio']});

Object.assign(LIB,{
'supino-halteres':['Supino reto com halteres',['pe','tr','om'],'Halteres na linha do peito; desça controlando e suba aproximando um pouco as mãos.','supino-halteres'],
'supino-inclinado-barra':['Supino inclinado com barra',['pe','om','tr'],'Banco a uns 30°; desça a barra até a parte de cima do peito.','supino-inclinado-barra'],
'remada-halteres':['Remada curvada com halteres',['co','tp','bi'],'Tronco inclinado e coluna reta; puxe os halteres até a lateral do abdômen.','remada-halteres'],
'rosca-scott-halter':['Rosca Scott com halter',['bi'],'Um braço de cada vez apoiado no banco; desça até quase esticar o cotovelo.','rosca-scott-halter'],
'stiff-halteres':['Stiff com halteres',['po','gl'],'Joelhos levemente dobrados; desça os halteres rente às pernas com a coluna reta.','stiff-halteres'],
'agachamento-smith':['Agachamento no Smith',['qu','gl'],'Barra guiada apoiada no trapézio; pés um pouco à frente e desça até a coxa ficar paralela.','agachamento-smith'],
'agachamento-corpo':['Agachamento sem peso',['qu','gl'],'Braços à frente pra equilibrar; quadril pra trás e coluna reta.','agachamento-corpo'],
'afundo-livre':['Afundo sem peso',['qu','gl'],'Mãos na cintura; passo largo e o joelho de trás desce quase até o chão.','afundo-livre'],
'flexao-joelhos':['Flexão com apoio dos joelhos',['pe','tr','om'],'Joelhos no chão e corpo reto dos joelhos à cabeça. Ótima pra começar.','flexao-joelhos']});
const VARS=[['supino-reto','supino-halteres','supino-maquina'],['supino-inclinado','supino-inclinado-barra'],['remada-curvada','remada-halteres'],['rosca-scott','rosca-scott-halter'],['stiff','stiff-halteres'],['hack','agachamento-smith','agachamento-livre'],['flexao','flexao-joelhos'],['afundo','afundo-livre','bulgaro'],['agachamento-goblet','agachamento-corpo'],['crucifixo','peck-deck','crossover'],['barra-fixa','puxada-frontal'],['desenv-halteres','desenv-barra','desenv-maquina'],['mergulho','triceps-frances']];
const variantsOf=id=>{const g=VARS.find(v=>v.includes(id));return g?g.filter(x=>x!==id):[]};
const COMPOUND=new Set(['supino-halteres','supino-inclinado-barra','remada-halteres','stiff-halteres','agachamento-smith','agachamento-corpo','afundo-livre','flexao-joelhos','supino-reto','supino-inclinado','supino-maquina','remada-curvada','leg-press-pesado','leg-press','hack','agachamento-livre','terra','barra-fixa','puxada-frontal','puxada-triangulo','remada-baixa','desenv-halteres','desenv-maquina','desenv-barra','bulgaro','agachamento-goblet','flexao','serrote','afundo','stiff','elevacao-pelvica','mergulho']);
const TPL={
fbA:['Corpo todo A','O corpo inteiro num treino só: ótimo pra começar e pra quem treina poucos dias.',['leg-press','supino-inclinado','puxada-frontal','desenv-maquina','mesa-flexora','prancha','rosca-alternada']],
fbB:['Corpo todo B','Variação do corpo todo, com outros exercícios pros mesmos músculos.',['hack','supino-reto','remada-baixa','elevacao-lateral','cadeira-flexora','triceps-corda','abdominal-infra']],
fbC:['Corpo todo C','Terceira variação: pernas unilaterais, costas e ombros.',['bulgaro','peck-deck','puxada-triangulo','elevacao-pelvica','extensora','face-pull','rosca-martelo']],
supA:['Superior A','Peito, costas, ombros e braços com exercícios compostos.',['supino-reto','remada-curvada','desenv-halteres','puxada-frontal','rosca-direta','triceps-testa','elevacao-lateral']],
infA:['Inferior A','Pernas com foco em força: leg press e agachamento.',['leg-press-pesado','hack','mesa-flexora','extensora','panturrilha-pe','prancha','abdominal-infra']],
supB:['Superior B','Variação do superior com halteres e polias.',['supino-inclinado','remada-baixa','elevacao-lateral','puxada-triangulo','rosca-martelo','triceps-corda','face-pull']],
infB:['Inferior B','Pernas com unilateral, posterior e glúteo.',['leg-press','bulgaro','cadeira-flexora','elevacao-pelvica','panturrilha-sentado','abdominal-infra','extensora']],
push:['Push','Peito, ombro e tríceps.',['supino-inclinado','peck-deck','desenv-maquina','elevacao-lateral','triceps-corda','triceps-frances','crossover']],
pull:['Pull','Costas e bíceps.',['puxada-triangulo','remada-baixa','pulldown','face-pull','rosca-alternada','rosca-martelo','encolhimento']],
legs:['Pernas','Pernas completas: quadríceps, posterior, glúteo e panturrilha.',['leg-press','bulgaro','extensora','cadeira-flexora','elevacao-pelvica','panturrilha-sentado','prancha']],
pushB:['Push B','Variação de peito, ombro e tríceps.',['supino-reto','crucifixo','desenv-halteres','elevacao-lateral','triceps-testa','mergulho','crossover']],
pullB:['Pull B','Variação de costas e bíceps.',['barra-fixa','remada-curvada','serrote','face-pull','rosca-direta','rosca-scott','encolhimento']],
legsB:['Pernas B','Variação de pernas com foco em força.',['leg-press-pesado','hack','mesa-flexora','extensora','panturrilha-pe','abdominal-infra','elevacao-pelvica']],
casaA:['Casa A','Treino em casa com halteres e o peso do corpo.',['agachamento-goblet','flexao','serrote','desenv-halteres','elevacao-pelvica','prancha','rosca-alternada']],
casaB:['Casa B','Variação em casa: pernas unilaterais, ombros e braços.',['afundo','flexao','serrote','elevacao-lateral','triceps-frances','abdominal-supra','rosca-martelo']]};
const SLOTS={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,5],6:[0,1,2,3,4,5]};
const SPLIT=(dias,nivel,local)=>{if(local==='casa')return Array.from({length:dias},(_,i)=>i%2?'casaB':'casaA');
if(dias<=2)return['fbA','fbB'];if(dias===3)return['fbA','fbB','fbC'];
if(dias===4)return['supA','infA','supB','infB'];if(dias===5)return['supA','infA','push','pull','legs'];return['push','pull','legs','pushB','pullB','legsB']};
const SWAP={
joelho:{bulgaro:'elevacao-pelvica',hack:'leg-press',afundo:'elevacao-pelvica','agachamento-goblet':'elevacao-pelvica','agachamento-livre':'leg-press'},
lombar:{'remada-curvada':'remada-baixa',terra:'elevacao-pelvica',stiff:'mesa-flexora','agachamento-livre':'leg-press','desenv-barra':'desenv-maquina',serrote:'remada-baixa'},
ombro:{'desenv-halteres':'face-pull','desenv-maquina':'face-pull','desenv-barra':'face-pull',mergulho:'triceps-corda','triceps-frances':'triceps-corda','supino-reto':'supino-maquina','triceps-testa':'triceps-corda','barra-fixa':'puxada-triangulo'},
peso:{'agachamento-livre':'leg-press',bulgaro:'elevacao-pelvica','barra-fixa':'puxada-frontal',mergulho:'triceps-corda',afundo:'elevacao-pelvica'}};
/* ---------- nível, dificuldade e volume (base: ACSM 2026, Pelland 2026, Remmert 2025, Schoenfeld 2016) ---------- */
Object.assign(LIB,{
'salto-caixa':['Salto na caixa (potência)',['qu','gl'],'Salte o mais rápido e alto que puder e aterrisse macio. Pare antes de cansar: é treino de velocidade, não de fadiga.',''],
'arremesso-medicine':['Arremesso de medicine ball no peito (potência)',['pe','tr','om'],'Bola leve (3–6 kg); empurre explosivo contra a parede e pegue de volta. Máxima velocidade em cada repetição.','']});
const POWER=new Set(['salto-caixa','arremesso-medicine']);
const NIVEIS={ini:'Iniciante',int:'Intermediário',ava:'Avançado'};
// 1 = fácil (máquina ou guiado), 2 = médio (halteres, polia, unilateral), 3 = exige técnica (barra livre ou peso do corpo pesado)
const DIF3=new Set(['agachamento-livre','terra','barra-fixa','mergulho','stiff','remada-curvada','desenv-barra','supino-inclinado-barra','bulgaro','salto-caixa']);
const DIF1=new Set(['leg-press','leg-press-pesado','hack','extensora','mesa-flexora','cadeira-flexora','supino-maquina','desenv-maquina','peck-deck','crossover','puxada-frontal','puxada-triangulo','remada-baixa','pulldown','triceps-corda','abdutora','panturrilha-pe','panturrilha-sentado','agachamento-smith','flexao-joelhos','agachamento-corpo','prancha','abdominal-supra','abdominal-infra','elevacao-pelvica','cardio','rosca-scott','face-pull','encolhimento','rosca-punho','arremesso-medicine']);
const difOf=id=>DIF3.has(id)?3:DIF1.has(id)?1:2;
const DIFTXT=['','Fácil','Médio','Exige técnica'];
const EASIER={'agachamento-livre':'agachamento-smith',terra:'stiff-halteres','barra-fixa':'puxada-frontal',mergulho:'triceps-corda',stiff:'stiff-halteres','remada-curvada':'remada-baixa','desenv-barra':'desenv-maquina','supino-inclinado-barra':'supino-inclinado',bulgaro:'afundo','salto-caixa':'agachamento-goblet'};
const HARDER={'supino-maquina':'supino-reto','desenv-maquina':'desenv-halteres','agachamento-smith':'agachamento-livre','flexao-joelhos':'flexao','afundo-livre':'afundo','agachamento-corpo':'agachamento-goblet','puxada-frontal':'barra-fixa','remada-halteres':'remada-curvada','triceps-frances':'mergulho'};
function levelId(id,nivel){if(nivel==='ini')return difOf(id)===3&&EASIER[id]||id;if(nivel==='ava')return HARDER[id]||id;return id}
// músculos contados no volume semanal: principal = 1 série, secundários = 0,5 (método fracionado)
const MUSN={pe:'Peito',co:'Costas',om:'Ombros',bi:'Bíceps',tr:'Tríceps',qu:'Quadríceps',po:'Posterior de coxa',gl:'Glúteos',pa:'Panturrilha',ab:'Abdômen'};
function addFrac(acc,id,sets){const l=LIB[id];if(!l||!sets)return;l[1].forEach((m,i)=>{if(m in MUSN)acc[m]=(acc[m]||0)+sets*(i?.5:1)})}
function dayVolume(d){const acc={};if(d&&!d.rest)d.ex.forEach(it=>addFrac(acc,it.id,rangeOf(it.s).sets||0));return acc}
function planVolume(p){const acc={};p.forEach(d=>{const v=dayVolume(d);for(const k in v)acc[k]=(acc[k]||0)+v[k]});return acc}
function volTarget(nivel,modo){if(modo==='manutencao')return[4,10];return nivel==='ini'?[8,14]:nivel==='ava'?[12,22]:[10,20]}
const minorM=m=>m==='pa'||m==='ab';
const sessionCap=tempo=>Math.max(8,Math.floor(((+tempo||60)-5)/2.7));
const setSets=(s,n)=>String(s).replace(/^\s*\d+/,String(n));
// dicas de execução com base em evidência (amplitude completa e ênfase na posição alongada: Wolf et al. 2023/2025)
const EVT={
'supino-reto':'Desça a barra até encostar no peito: a parte de baixo, com o peito alongado, é a que mais faz crescer.',
'supino-halteres':'Desça os halteres até sentir o peito alongar bem, sem encurtar a descida.',
'supino-inclinado':'Desça os halteres até sentir o peito alongar bem, sem encurtar a descida.',
'supino-inclinado-barra':'Desça a barra até a parte de cima do peito, amplitude completa.',
'supino-maquina':'Deixe as mãos voltarem até a linha do peito antes de empurrar de novo.',
'crucifixo':'Abra até o peito alongar e segure meio segundo ali antes de subir.',
'peck-deck':'Abra até o peito alongar e segure meio segundo ali antes de fechar.',
'crossover':'Deixe os braços voltarem bem abertos (peito alongado) antes de cada repetição.',
'puxada-frontal':'Lá em cima, estique os braços e deixe as costas alongarem antes de puxar de novo.',
'puxada-triangulo':'Lá em cima, estique os braços e deixe as costas alongarem antes de puxar de novo.',
'barra-fixa':'Comece cada repetição com os braços esticados (pendurado), não pela metade.',
'pulldown':'Deixe a barra subir até as costas alongarem antes de puxar.',
'remada-curvada':'Desça a barra até esticar os braços a cada repetição, sem perder a coluna reta.',
'remada-halteres':'Estique os braços embaixo antes de puxar de novo.',
'remada-baixa':'Na volta, deixe os braços esticarem e a escápula ir pra frente antes da próxima puxada.',
'serrote':'Deixe o halter descer até esticar o braço e alongar as costas.',
'triceps-frances':'Com o braço acima da cabeça o tríceps alonga mais: desça até o fundo, devagar.',
'triceps-testa':'Leve a barra um pouco atrás da cabeça pra alongar mais o tríceps.',
'triceps-corda':'Deixe a corda subir até o cotovelo dobrar bem antes de empurrar.',
'mergulho':'Desça até o cotovelo passar de 90° se o ombro estiver confortável.',
'rosca-direta':'Estique quase todo o cotovelo embaixo; a parte alongada conta muito.',
'rosca-alternada':'Estique quase todo o cotovelo embaixo; a parte alongada conta muito.',
'rosca-martelo':'Estique quase todo o cotovelo embaixo e suba sem balançar.',
'rosca-scott':'No banco Scott o bíceps trabalha alongado: desça até quase esticar, bem devagar.',
'rosca-scott-halter':'No banco Scott o bíceps trabalha alongado: desça até quase esticar, bem devagar.',
'elevacao-lateral':'Desça devagar (2–3 s). Não precisa passar da linha do ombro.',
'desenv-halteres':'Desça os halteres até a altura das orelhas ou um pouco abaixo.',
'desenv-maquina':'Desça até as mãos ficarem na altura do queixo antes de subir.',
'desenv-barra':'Desça a barra até o queixo ou o alto do peito.',
'leg-press':'Desça fundo, até onde a lombar continuar colada no banco: mais amplitude, mais coxa e glúteo.',
'leg-press-pesado':'Desça fundo, até onde a lombar continuar colada no banco: mais amplitude, mais coxa e glúteo.',
'hack':'Desça fundo, abaixo da paralela se o joelho deixar: agachamento profundo faz mais glúteo e coxa.',
'agachamento-smith':'Desça fundo, abaixo da paralela se o joelho deixar.',
'agachamento-livre':'Desça fundo, abaixo da paralela se o joelho deixar: agachamento profundo faz mais glúteo e coxa.',
'agachamento-goblet':'Desça fundo, com o tronco reto, e suba empurrando o chão.',
'extensora':'Volte até o joelho dobrar bem antes de subir de novo. Assento um pouco reclinado alonga mais.',
'mesa-flexora':'Estique a perna toda embaixo antes da próxima repetição.',
'cadeira-flexora':'Sentado o posterior trabalha mais alongado que deitado: ótima escolha. Estique a perna toda.',
'stiff':'Desça até sentir o posterior alongar, sem arredondar a lombar.',
'stiff-halteres':'Desça até sentir o posterior alongar, sem arredondar a lombar.',
'terra':'Coluna neutra do começo ao fim; cada repetição começa parada no chão.',
'bulgaro':'Desça até o joelho de trás quase tocar o chão: o glúteo alonga e trabalha mais.',
'afundo':'Desça até o joelho de trás quase tocar o chão.',
'afundo-livre':'Desça até o joelho de trás quase tocar o chão.',
'panturrilha-pe':'Pausa de 1–2 s embaixo, com o calcanhar bem alongado. É aí que a panturrilha cresce.',
'panturrilha-sentado':'Pausa de 1–2 s embaixo, com o calcanhar bem alongado.',
'elevacao-pelvica':'Segure 1 s em cima apertando o glúteo e desça controlando.'};
const evtOf=id=>EVT[id]||(POWER.has(id)?'Cada repetição o mais rápido possível. Se a velocidade cair, pare a série.':COMPOUND.has(id)?'Amplitude completa e descida controlada, em 2–3 segundos.':id==='cardio'||id==='prancha'?'':'Movimento controlado, sem balanço, até o fim da amplitude.');

function schemeFor(id,obj,nivel,idx,local,foco,modo){
if(POWER.has(id))return '3 x 3–5';
if(id==='flexao'||id==='flexao-joelhos')return modo==='manutencao'?'2 x 8–15':'3 x 8–15';
if(id==='prancha')return nivel==='ini'?'3 x 20–30 s':'3 x 30–60 s';
if(id==='cardio')return '1 x '+(obj==='perder'?(nivel==='ini'?'20':'25–30'):'15')+' min';
if(/^abdominal|panturrilha/.test(id))return '3 x 10–15';
const comp=COMPOUND.has(id);
if(modo==='manutencao')return comp?'2 x 6–10':'2 x 8–12';
if(local==='casa'&&comp)return '3 x 10–15';
const uni=/bulgaro|afundo|serrote/.test(id);
if((foco==='forca'||foco==='atleta')&&comp&&!uni&&idx<2)return nivel==='ini'?'3 x 5–6':'4 x 3–5';
if(nivel==='ini')return comp?'3 x 8–10':'3 x 10–12';
if(comp&&!uni&&idx<2)return '4 x 6–8';
return comp?'3 x 8–10':(nivel==='ava'?'3 x 12–15':'3 x 10–12')}
// ajusta as séries pra cada músculo ficar na faixa semanal do nível, sem passar do tempo de treino
function balancePlan(plan,a){
const[lo,hi]=volTarget(a.nivel,a.modo),cap=sessionCap(a.tempo),maxS=a.modo==='manutencao'?3:a.nivel==='ini'?3:4;
const days=plan.filter(d=>!d.rest),tot=d=>d.ex.reduce((x,it)=>x+(rangeOf(it.s).sets||0),0);
const primary=id=>LIB[id]&&LIB[id][1][0];const fixed=id=>id==='cardio'||POWER.has(id);
for(let g=0;g<80;g++){const v=planVolume(plan);let m=null,gap=0;
for(const k in MUSN){const want=minorM(k)?Math.min(lo,6):lo;if((v[k]||0)<want&&want-(v[k]||0)>gap){const can=days.some(d=>tot(d)<cap&&(dayVolume(d)[k]||0)<11&&d.ex.some(it=>primary(it.id)===k&&!fixed(it.id)&&(rangeOf(it.s).sets||0)<maxS));if(can){m=k;gap=want-(v[k]||0)}}}
if(!m)break;
const cand=days.filter(d=>tot(d)<cap&&(dayVolume(d)[m]||0)<11).sort((x,y)=>tot(x)-tot(y));
let done=false;for(const d of cand){const it=d.ex.filter(it=>primary(it.id)===m&&!fixed(it.id)&&(rangeOf(it.s).sets||0)<maxS).sort((x,y)=>rangeOf(x.s).sets-rangeOf(y.s).sets)[0];if(it){it.s=setSets(it.s,rangeOf(it.s).sets+1);done=true;break}}if(!done)break}
for(let g=0;g<80;g++){const v=planVolume(plan);const m=Object.keys(MUSN).find(k=>(v[k]||0)>hi+(minorM(k)?-6:0));if(!m)break;
let it=null;for(const d of days)for(const x of d.ex)if(primary(x.id)===m&&(rangeOf(x.s).sets||0)>2&&(!it||rangeOf(x.s).sets>rangeOf(it.s).sets))it=x;if(!it)break;it.s=setSets(it.s,rangeOf(it.s).sets-1)}
for(const d of days){let guard=0;while(tot(d)>cap&&guard++<40){const xs=d.ex.filter(x=>x.id!=='cardio'&&(rangeOf(x.s).sets||0)>2);if(xs.length){const it=xs.sort((x,y)=>(COMPOUND.has(x.id)?1:0)-(COMPOUND.has(y.id)?1:0)||rangeOf(y.s).sets-rangeOf(x.s).sets)[0];it.s=setSets(it.s,rangeOf(it.s).sets-1)}else{let k=-1;for(let j=d.ex.length-1;j>=0;j--)if(d.ex[j].id!=='cardio'&&!POWER.has(d.ex[j].id)){k=j;break}if(k<0||d.ex.length<=3)break;d.ex.splice(k,1)}}}
return plan}
function generatePlan(a){
const imc=a.peso/((a.altura/100)**2),modo=a.modo||'',nivel=a.nivel||'ini',obj=a.objetivo||'ganhar',foco=a.foco||'hipertrofia';
const dias=modo==='manutencao'?2:Math.min(6,Math.max(2,+a.dias||3)),cap=sessionCap(a.tempo);
const n=Math.max(4,Math.min(nivel==='ini'?5:nivel==='int'?6:7,Math.floor(cap/2.4)));const lim=new Set(a.limites||[]);if(imc>=30)lim.add('peso');
const split=SPLIT(dias,nivel,a.local),slots=SLOTS[dias],cores=['r','b','y','g','o','v'];
const plan=Array.from({length:7},()=>({rest:true}));
split.forEach((key,i)=>{const t=TPL[key];let ids=t[2].map(x=>levelId(x,nivel));
for(const l of lim){const m=SWAP[l];if(m)ids=ids.map(x=>m[x]||x)}
if(a.local==='casa'&&(nivel==='ini'||imc>=30))ids=ids.map(x=>({flexao:'flexao-joelhos',afundo:'afundo-livre'})[x]||x);
ids=[...new Set(ids)].slice(0,n);
if(foco==='atleta'&&modo!=='manutencao'&&!(imc>=30)){const legs=ids.some(x=>LIB[x]&&LIB[x][1][0]==='qu');const push=ids.some(x=>LIB[x]&&LIB[x][1][0]==='pe');const pw=legs?(lim.has('joelho')?null:'salto-caixa'):push&&!lim.has('ombro')?'arremesso-medicine':null;if(pw&&!(nivel==='ini'&&pw==='salto-caixa'))ids.unshift(pw)}
if(obj==='perder'||imc>=30)ids.push('cardio');
const off=ids.filter(x=>POWER.has(x)).length;
const f=modo==='manutencao'?'Modo manutenção: poucas séries, carga alta. Mantém músculo e força com pouco tempo.':t[1]+(obj==='perder'?' Treino pesado igual ao de quem ganha massa: é ele que segura o músculo no déficit. Cardio no final ou em outro horário.':obj==='ganhar'?' Foque em subir a carga aos poucos.':'')+(foco==='forca'||foco==='atleta'?' Os primeiros exercícios são pesados (descanso de 3 min).':'');
plan[slots[i%slots.length]]={n:modo==='manutencao'?(i?'Manutenção B':'Manutenção A'):t[0],p:cores[i%cores.length],f,ex:ids.map((id,k)=>({id,s:schemeFor(id,obj,nivel,k-off,a.local,foco,modo)}))}});
balancePlan(plan,Object.assign({},a,{nivel,modo}));
return validPlan(plan)}
function adaptPlanLevel(p,nivel){let n=0;const out=JSON.parse(JSON.stringify(p));out.forEach(d=>{if(d.rest)return;const seen=new Set();d.ex=d.ex.map(it=>{let id=it.id;if(LIB[id]){const t=nivel==='ini'?(difOf(id)===3?EASIER[id]:null):nivel==='ava'?HARDER[id]:null;if(t&&LIB[t]&&!d.ex.some(x=>x.id===t)){id=t;n++}}return Object.assign({},it,{id})}).filter(it=>{if(seen.has(it.id))return false;seen.add(it.id);return true})});return{plan:out,n}}

/* ---------- configuração ---------- */
const CFG=window.FICHA_CONFIG||{};
const HAS_SB=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase&&window.supabase.createClient);
const sb=HAS_SB?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;

/* ---------- armazenamento ---------- */
const LKEY='ficha-v2-local';
function LocalStore(){
let d=LSget(LKEY,null);
if(!d){d={registros:[],peso:[],perfil:{}};const old=LSget('ficha-dados-v1',null);
if(old){(old.registros||[]).forEach(r=>{const id=oldToNew(r.ex);if(id&&okDate(r.data))d.registros.push({id:'m'+Math.random().toString(36).slice(2,9),data:r.data,ex:id,nome:LIB[id][0],kg:+r.kg,reps:(r.reps||[]).map(Number),ts:+r.ts||0})});
(old.peso||[]).forEach(p=>{if(okDate(p.data))d.peso.push({id:'m'+Math.random().toString(36).slice(2,9),data:p.data,kg:+p.kg,ts:+p.ts||0})})}
LSset(LKEY,d);}
const save=()=>{if(!LSset(LKEY,d))throw new Error('cheio')};
const nid=()=>'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
return{kind:'local',
async load(){return{regs:d.registros.slice(),peso:d.peso.slice(),perfil:Object.assign({},d.perfil)}},
async addReg(r){const x=Object.assign({},r,{id:nid(),ts:Date.now()});d.registros.push(x);save();return x},
async delReg(id){d.registros=d.registros.filter(x=>x.id!==id);save()},
async addPeso(p){const x=Object.assign({},p,{id:nid(),ts:Date.now()});d.peso.push(x);save();return x},
async delPeso(id){d.peso=d.peso.filter(x=>x.id!==id);save()},
async savePerfil(p){d.perfil=Object.assign({},d.perfil,p);save()},
dump(){return JSON.parse(JSON.stringify(d))},
replace(n){d=n;save()}};
}
const isNetErr=e=>!navigator.onLine||/fetch|network|Failed/i.test(String(e&&(e.message||e)));
function RemoteStore(uid){
const QKEY='ficha-fila-'+uid;
const chk=({data,error})=>{if(error)throw error;return data};
const RIRKEY='ficha-rir-'+uid,rirMap=()=>LSget(RIRKEY,{})||{};
const mapR=r=>({id:r.id,data:r.data,ex:r.ex,nome:r.nome,kg:+r.kg,reps:(r.reps||[]).map(Number),rir:Array.isArray(r.rir)?r.rir:(rirMap()[r.id]||null),ts:Date.parse(r.criado_em)||0});
const mapP=p=>({id:p.id,data:p.data,kg:+p.kg,ts:Date.parse(p.criado_em)||0});
const queue=()=>LSget(QKEY,[]);
async function insert(table,row){if(table==='registros'&&row.rir&&LSget('ficha-sem-rir',false)){const{rir,...rest}=row;const d=chk(await sb.from(table).insert(rest).select().single());const m=rirMap();m[d.id]=rir;LSset(RIRKEY,m);return Object.assign(d,{rir})}
const res=await sb.from(table).insert(row).select().single();if(res.error&&table==='registros'&&row.rir&&colErr(res.error)){LSset('ficha-sem-rir',true);return insert(table,row)}return chk(res)}
async function enqueue(table,row){const q=queue();const tmp='q'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);q.push({table,row,tmp});LSset(QKEY,q);return tmp}
return{kind:'remote',
pending:()=>queue().length,
async flush(){const q=queue();if(!q.length)return 0;const rest=[];let n=0;for(const it of q){try{await insert(it.table,it.row);n++}catch(e){rest.push(it)}}LSset(QKEY,rest);return n},
async load(){
const [r,p,f]=await Promise.all([
sb.from('registros').select(LSget('ficha-sem-rir',false)?'id,data,ex,nome,kg,reps,criado_em':'id,data,ex,nome,kg,reps,rir,criado_em').order('data',{ascending:true}).order('criado_em',{ascending:true}).range(0,9999),
sb.from('pesagens').select('id,data,kg,criado_em').order('data',{ascending:true}).range(0,1999),
sb.from('perfis').select('*').eq('user_id',uid).maybeSingle()]);
let rr=r;if(r.error&&colErr(r.error)){LSset('ficha-sem-rir',true);rr=await sb.from('registros').select('id,data,ex,nome,kg,reps,criado_em').order('data',{ascending:true}).order('criado_em',{ascending:true}).range(0,9999)}
const regs=chk(rr).map(mapR),peso=chk(p).map(mapP);
queue().forEach(it=>{if(it.table==='registros')regs.push(Object.assign(mapR(it.row),{id:it.tmp,ts:Date.now(),pend:true}));else peso.push(Object.assign(mapP(it.row),{id:it.tmp,ts:Date.now(),pend:true}))});
return{regs,peso,perfil:chk(f)||{}}},
async addReg(x){const row={data:x.data,ex:x.ex,nome:x.nome,kg:x.kg,reps:x.reps};if(Array.isArray(x.rir)&&x.rir.some(v=>v!=null))row.rir=x.rir;try{return mapR(await insert('registros',row))}catch(e){if(isNetErr(e)){const t=await enqueue('registros',row);return Object.assign(mapR(row),{id:t,ts:Date.now(),pend:true})}throw e}},
async delReg(id){if(id[0]==='q'){LSset(QKEY,queue().filter(i=>i.tmp!==id));return}chk(await sb.from('registros').delete().eq('id',id))},
async addPeso(x){const row={data:x.data,kg:x.kg};try{return mapP(await insert('pesagens',row))}catch(e){if(isNetErr(e)){const t=await enqueue('pesagens',row);return Object.assign(mapP(row),{id:t,ts:Date.now(),pend:true})}throw e}},
async delPeso(id){if(id[0]==='q'){LSset(QKEY,queue().filter(i=>i.tmp!==id));return}chk(await sb.from('pesagens').delete().eq('id',id))},
async savePerfil(p){const row=Object.assign({user_id:uid},p,{atualizado_em:new Date().toISOString()});if(LSget('ficha-sem-ajustes',false)&&'ajustes' in row){delete row.ajustes;if(Object.keys(row).length<=2)return}
const res=await sb.from('perfis').upsert(row);if(res.error&&'ajustes' in row&&colErr(res.error)){LSset('ficha-sem-ajustes',true);delete row.ajustes;if(Object.keys(row).length>2)chk(await sb.from('perfis').upsert(row));return}chk(res)}};
}

/* ---------- estado ---------- */
const S={store:null,user:null,regs:[],peso:[],perfil:{},plan:DEFAULT_PLAN,day:0,editing:false,draft:null,recovering:/type=recovery/.test(location.hash)};
const planOf=()=>validPlan(S.perfil.plano)||DEFAULT_PLAN;
const trainDays=p=>p.filter(d=>!d.rest).length;
function pickDay(){const t=(new Date().getDay()+6)%7;const p=S.plan;if(!p[t].rest)return t;for(let i=1;i<7;i++){const k=(t+i)%7;if(!p[k].rest)return k}return 0}

/* ---------- metas do perfil ---------- */
/* ajustes de treino (nível, tempo, ênfase, cardio, semana leve): ficam no perfil e numa cópia local */
const AJKEY=()=>'ficha-ajustes-'+(S.user?S.user.id:'local');
function ajustes(){const r=S.perfil.ajustes&&typeof S.perfil.ajustes==='object'?S.perfil.ajustes:{},l=LSget(AJKEY(),{})||{},ob=LSget('ficha-ob-respostas',{})||{};
const a=Object.assign({},l,r);if(!NIVEIS[a.nivel])a.nivel=NIVEIS[ob.nivel]?ob.nivel:'int';if(![30,45,60,90].includes(+a.tempo))a.tempo=+ob.tempo||60;
if(!['hipertrofia','forca','atleta'].includes(a.foco))a.foco=ob.foco||'hipertrofia';if(!(+a.cardio>=0))a.cardio=(S.perfil.objetivo==='perder')?150:0;return a}
const colErr=e=>/ajustes|rir|column|schema cache|PGRST204/i.test(String(e&&(e.message||e.code)||''));
async function saveAjustes(patch){const a=Object.assign(ajustes(),patch);LSset(AJKEY(),a);
try{await S.store.savePerfil({ajustes:a})}catch(e){if(!colErr(e))throw e}S.perfil.ajustes=a;return a}
const leveOn=()=>{const a=ajustes();return!!(a.leveAte&&a.leveAte>=today())};

function metas(){
const p=S.perfil;const ps=sortedPeso();const peso=ps.length?ps[ps.length-1].kg:+p.peso_kg;
const obj=p.objetivo||'ganhar',aj=ajustes();
if(!(peso>20)||!(+p.altura_cm>100)||!(+p.idade>9)||!p.sexo)return{ok:false,obj,peso:peso>20?peso:null};
const bmr=10*peso+6.25*(+p.altura_cm)-5*(+p.idade)+(p.sexo==='f'?-161:5);
const dias=trainDays(S.plan);const af=dias<=2?1.4:dias<=4?1.5:dias===5?1.6:1.7;
const tdee=bmr*af,h2=(+p.altura_cm/100)**2,imc=peso/h2;
// ganhar: superávit de 10–20% (Iraki 2019), menor pra quem já é avançado; perder: até ~500 kcal (Murphy & Koehler 2022), mais só com IMC alto
const add=obj==='ganhar'?Math.round(tdee*(aj.nivel==='ini'?.15:aj.nivel==='int'?.12:.08)):obj==='perder'?-(imc>=30?Math.max(500,Math.round(tdee*.2)):Math.min(500,Math.round(tdee*.2))):0;
const ref=imc>=30?Math.min(peso,25*h2):peso,piso=p.sexo==='f'?1300:1500;
// proteína: ~1,6–2,2 g/kg (Morton 2018); no déficit, 2,2–2,6 g/kg pra segurar músculo (ISSN 2017, Helms 2014)
const pk=obj==='perder'?(imc>=30?2:aj.nivel==='ini'?2.2:2.4):1.8;
return{ok:true,obj,peso,imc,tdee:Math.round(tdee/50)*50,kcal:Math.max(piso,Math.round((tdee+add)/50)*50),prot:Math.round(ref*pk/5)*5,pk,add}}
const OBJS={ganhar:1,manter:1,perder:1};
// ritmo de peso em % do peso corporal por semana (Iraki 2019; Helms 2014)
const gfmt=kg=>Math.abs(kg)<1?fmtInt(Math.round(Math.abs(kg)*1000/10)*10)+' g':kgf(Math.abs(kg));
function rateOf(obj,peso){const aj=ajustes(),w=peso>20?peso:70;
const pr=obj==='ganhar'?(aj.nivel==='ava'?[.1,.25]:[.25,.5]):obj==='perder'?[-1,-.5]:[-.25,.25];
const lo=w*pr[0]/100,hi=w*pr[1]/100,pct=v=>String(Math.abs(v)).replace('.',',');
const txt=obj==='manter'?`peso estável (±${gfmt(hi)} por semana)`:obj==='ganhar'?`+${gfmt(lo)} a ${gfmt(hi)} por semana (${pct(pr[0])}–${pct(pr[1])}% do peso)`:`−${gfmt(hi)} a ${gfmt(lo)} por semana (${pct(pr[1])}–${pct(pr[0])}% do peso)`;
const rng=(x,y)=>{const A=gfmt(x),B=gfmt(y);return A.endsWith(' g')&&B.endsWith(' g')?A.slice(0,-2)+'–'+B:A+'–'+B};const sh=obj==='manter'?`±${gfmt(hi)}`:obj==='ganhar'?`+${rng(lo,hi)}`:`−${rng(hi,lo)}`;
return[lo,hi,txt,sh]}

/* ---------- desenho dos músculos ---------- */
const BASE_HALF='<path class="n" d="M-6 24Q-20 25-30 33Q-38 39-37 54L-29 58Q-27 80-22 97Q-27 104-26 112L0 115V24Z"/><path class="n" d="M-36 42Q-43 60-40 80Q-45 94-44 108L-35 109Q-31 93-29 80Q-26 66-28 55Z"/><path class="n" d="M-26 110Q-31 140-24 166Q-28 184-23 203L-11 203Q-8 184-9 168Q-3 140-1 114Z"/><ellipse class="n" cx="-40" cy="114" rx="4.5" ry="6.5"/><ellipse class="n" cx="-17" cy="206" rx="7" ry="3.5"/>';
const MUS_FRONT=[['tp','M-6 25Q-14 27-22 31L-8 32Z'],['om','M-22 31Q-35 31-37 44Q-37 52-33 56Q-28 46-22 42Z'],['pe','M-2 34L-21 33Q-31 40-29 51Q-18 58-2 54Z'],['bi','M-33 57Q-38 66-37 76Q-33 80-29 77Q-27 66-29 57Z'],['an','M-37 80Q-42 92-42 104Q-39 107-35 104Q-31 92-29 80Z'],['ab','M-2 58L-13 58Q-15 78-12 96L-2 98Z'],['ab','M-15 58Q-24 61-24 74Q-22 88-14 95Q-17 78-15 58Z'],['qu','M-3 113Q-22 106-26 113Q-29 140-22 160Q-14 165-8 159Q-3 137-3 113Z'],['pa','M-21 172Q-25 186-20 199L-14 199Q-10 186-10 172Z']];
const MUS_BACK=[['tp','M0 23L-6 23Q-14 27-22 31Q-12 40 0 55Z'],['om','M-22 31Q-35 31-37 44Q-37 52-33 56Q-28 46-22 42Z'],['co','M-3 52Q-18 42-27 46Q-29 66-15 88L-3 90Z'],['tr','M-33 57Q-39 66-37 78Q-33 80-29 77Q-27 66-29 57Z'],['an','M-37 80Q-42 92-42 104Q-39 107-35 104Q-31 92-29 80Z'],['co','M-3 91L-14 89Q-17 96-17 100L-3 102Z'],['gl','M-1 102Q-20 98-25 110Q-25 124-13 127Q-3 125-1 114Z'],['po','M-3 129Q-22 124-25 132Q-27 150-21 162Q-13 165-7 160Q-3 144-3 129Z'],['pa','M-21 170Q-27 181-22 195Q-16 199-12 193Q-9 181-10 170Z']];
function body(ms){
const half=list=>BASE_HALF+list.map(([g,d])=>`<path class="${ms.includes(g)?'on':'m'}" d="${d}"/>`).join('');
const fig=(cx,list)=>`<g transform="translate(${cx} 0)"><circle class="n" cx="0" cy="12" r="10"/><rect class="n" x="-5" y="19" width="10" height="7" rx="2"/>${half(list)}<g transform="scale(-1 1)">${half(list)}</g></g>`;
return `<svg class="body" viewBox="0 0 200 212" role="img" aria-label="Músculos trabalhados: frente e costas">${fig(50,MUS_FRONT)}${fig(150,MUS_BACK)}</svg>`;
}

function chart(box,pts,unit,emptyTxt){
const s=box.querySelector('svg');let em=box.querySelector('.empty');
if(!pts.length){s.innerHTML='';box._pts=null;if(!em){em=document.createElement('div');em.className='empty';box.appendChild(em)}em.innerHTML=emptyArt('chart',emptyTxt);return}
if(em)em.remove();
const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
const m={l:48,r:24,t:22,b:30},ys=pts.map(p=>p.y);let lo=Math.min(...ys),hi=Math.max(...ys);if(hi-lo<2){lo-=1;hi+=1}const pd=(hi-lo)*.12;lo-=pd;hi+=pd;
const X=i=>pts.length===1?(m.l+W-m.r)/2:m.l+i*(W-m.l-m.r)/(pts.length-1),Y=v=>m.t+(hi-v)*(H-m.t-m.b)/(hi-lo);
let g='';for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3;g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-8}" y="${Y(v)+4}" text-anchor="end">${esc((hi-lo>8?Math.round(v):Math.round(v*10)/10).toLocaleString('pt-BR'))}</text>`}
const line=pts.map((p,i)=>(i?'L':'M')+X(i)+' '+Y(p.y)).join(' ');
const area=line+` L${X(pts.length-1)} ${H-m.b} L${X(0)} ${H-m.b} Z`;
const step=Math.max(1,Math.ceil(pts.length/(W<520?3:7)));
let xl='';pts.forEach((p,i)=>{if(i%step===0||i===pts.length-1)xl+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${dm(p.l)}</text>`});
const L=pts[pts.length-1],lx=X(pts.length-1);
const gid='cg'+(box.id||'x');const anim=!box._drawn&&!RM();box._drawn=1;
s.innerHTML=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d62828" stop-opacity=".28"/><stop offset="1" stop-color="#d62828" stop-opacity="0"/></linearGradient></defs>${g}<path class="${anim?'carea':''}" d="${area}" fill="url(#${gid})"/><path class="${anim?'cline':''}" pathLength="1" d="${line}" fill="none" stroke="#d62828" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="${i===pts.length-1?5:3}" fill="${i===pts.length-1?'#2a9d4b':'var(--ink)'}"/>`).join('')}<text class="v" x="${Math.min(lx,W-m.r-4)}" y="${Y(L.y)-12}" text-anchor="${pts.length>1?'end':'middle'}">${esc(kgf(L.y))}</text>${xl}`;
box._pts=pts.map((p,i)=>({x:X(i),y:Y(p.y),p}))};
draw();if(box._ro)box._ro.disconnect();box._ro=new ResizeObserver(draw);box._ro.observe(s);
if(!box._tip){box._tip=1;const show=e=>{const P=box._pts;if(!P||!P.length)return;const r=s.getBoundingClientRect(),mx=e.clientX-r.left;let q=P[0];for(const z of P)if(Math.abs(z.x-mx)<Math.abs(q.x-mx))q=z;
let g=s.querySelector('.ctip');if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','ctip');s.appendChild(g)}
const lbl=dm(q.p.l)+' · '+kgf(q.p.y),w=lbl.length*7.6+22,tx=Math.min(Math.max(q.x-w/2,4),r.width-w-4);
g.innerHTML=`<line x1="${q.x}" x2="${q.x}" y1="28" y2="${r.height-30}" stroke="var(--soft)" stroke-dasharray="3 4"/><circle cx="${q.x}" cy="${q.y}" r="6.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><rect x="${tx}" y="0" width="${w}" height="26" rx="8" fill="var(--ink)"/><text x="${tx+w/2}" y="17.5" text-anchor="middle" fill="var(--bg)" font-weight="700">${esc(lbl)}</text>`};
s.addEventListener('pointermove',show);s.addEventListener('pointerdown',show);s.addEventListener('pointerleave',()=>{const g=s.querySelector('.ctip');if(g)g.remove()})}
}


/* ---------- dieta ---------- */
const M=[
{n:'Café da manhã',t:'~600 kcal',w:'Antes de sair de casa.',o:[
['Pão com ovos',[['Pão francês','2 unid. (100 g)',300,8],['Ovos mexidos','3 ovos (150 g)',215,19],['Leite integral','1 copo (200 ml)',120,6]]],
['Misto quente',[['Pão de forma','4 fatias (100 g)',260,9],['Muçarela','2 fatias (30 g)',90,7],['Presunto','2 fatias (30 g)',30,5],['Leite com achocolatado','300 ml + 20 g',260,9]]],
['Cuscuz',[['Cuscuz de milho','1 prato raso (200 g)',225,4],['Ovos','2 ovos (100 g)',145,13],['Manteiga','1 colher de chá (10 g)',70,0],['Café com leite','200 ml',120,6],['Banana','1 média',90,1]]],
['Vitamina (rápido)',[['Leite integral','300 ml',180,9],['Banana','1 média',90,1],['Aveia','4 colheres de sopa (40 g)',155,5],['Pasta de amendoim','2 colheres de sopa (30 g)',180,8]]]]},
{n:'Lanche da manhã',t:'~400 kcal',w:'No ônibus ou no estágio. Deixe na mochila.',o:[
['Pão com pasta de amendoim',[['Pão de forma','2 fatias (50 g)',130,5],['Pasta de amendoim','2 colheres de sopa (30 g)',180,8],['Banana','1 média',90,1]]],
['Iogurte e amendoim',[['Iogurte natural integral','1 pote (170 g)',105,7],['Amendoim torrado','1 punhado (30 g)',170,8],['Banana','1 média',90,1]]],
['Pão com ovo',[['Pão francês','1 unid. (50 g)',150,4],['Ovos cozidos','2 ovos (100 g)',145,13],['Fruta','1 maçã ou banana',80,1]]],
['Paçoca e leite',[['Paçoca','2 unid. (40 g)',180,6],['Leite integral','1 copo (200 ml)',120,6],['Fruta','1 maçã',70,0]]]]},
{n:'Almoço',t:'~800 kcal',w:'Monte o prato com a mistura do dia. Salada à vontade (pouca caloria).',o:[
['Arroz, feijão e frango',[['Arroz cozido','5–6 colheres de servir (250 g)',320,6],['Feijão','1 concha cheia (150 g)',115,7],['Peito de frango','1 filé grande (150 g)',240,48],['Azeite na salada','1 colher de sopa (10 g)',90,0]]],
['Arroz, feijão e carne',[['Arroz cozido','5–6 colheres de servir (250 g)',320,6],['Feijão','1 concha cheia (150 g)',115,7],['Carne moída ou bife','1 palma grande (150 g)',330,45],['Azeite na salada','1 colher de sopa (10 g)',90,0]]],
['Sem mistura em casa',[['Arroz cozido','5–6 colheres de servir (250 g)',320,6],['Feijão','1 concha cheia (150 g)',115,7],['Ovos fritos','3 ovos',270,19],['Atum em lata','1/2 lata (60 g)',70,15]]],
['Macarrão com carne moída',[['Macarrão cozido','1 prato fundo (250 g)',375,14],['Carne moída','150 g',330,45],['Molho de tomate','3 colheres de sopa',40,1],['Queijo ralado','1 colher de sopa (10 g)',40,4]]]]},
{n:'Lanche da tarde (pré-treino)',t:'~650 kcal',w:'A refeição que mais ajuda a engordar. Creatina pode ir junto.',o:[
['Shake no liquidificador',[['Leite integral','300 ml',180,9],['Whey','1 dose (30 g)',120,23],['Banana','1 média',90,1],['Pasta de amendoim','2 colheres de sopa (30 g)',180,8],['Aveia','3 colheres de sopa (30 g)',115,4]]],
['Na coqueteleira',[['Leite integral','300 ml',180,9],['Whey','1 dose (30 g)',120,23],['Pão de forma com pasta de amendoim','2 fatias + 30 g',310,13]]],
['Sem whey',[['Pão francês','2 unid. (100 g)',300,8],['Ovos mexidos','3 ovos (150 g)',215,19],['Leite com achocolatado','300 ml + 20 g',260,9]]]]},
{n:'Jantar',t:'~750 kcal',w:'Mesmo molde do almoço. Use a tabela de trocas.',o:[
['Prato completo',[['Arroz cozido','5 colheres de servir (225 g)',290,6],['Feijão','1 concha cheia (150 g)',115,7],['Mistura (veja as trocas)','1 porção',260,40],['Azeite na salada','1 colher de sopa (10 g)',90,0]]],
['Batata ou mandioca',[['Mandioca ou batata','2–3 pedaços (250 g)',310,2],['Feijão','1 concha (150 g)',115,7],['Frango ou carne','150 g',280,45],['Azeite','1 colher de sopa (10 g)',90,0]]],
['Lanche caseiro',[['Pão francês','2 unid. (100 g)',300,8],['Hambúrguer caseiro ou frango desfiado','150 g',300,40],['Muçarela','2 fatias (30 g)',90,7],['Suco natural ou leite','300 ml',120,3]]]]},
{n:'Ceia (opcional)',t:'~300 kcal',w:'Use quando o peso parar de subir.',o:[
['Leite com aveia',[['Leite integral','300 ml',180,9],['Aveia','3 colheres de sopa (30 g)',115,4]]],
['Iogurte com banana',[['Iogurte natural integral','1 pote (170 g)',105,7],['Banana','1 média',90,1],['Pasta de amendoim','1 colher de sopa (15 g)',90,4]]],
['Pão com ovo',[['Pão francês','1 unid. (50 g)',150,4],['Ovos','2 ovos',145,13]]]]}];
const MI=[['Peito de frango grelhado','150 g',240,48],['Coxa ou sobrecoxa sem pele','150 g',300,39],['Carne moída (patinho)','150 g',330,53],['Bife (acém, alcatra)','150 g',320,42],['Tilápia ou outro peixe','150 g',190,39],['Ovos','4 unid.',290,25],['Atum em lata (em água)','1 lata (120 g)',140,30],['Sardinha em lata','1 lata (85 g)',200,20],['Linguiça toscana','2 gomos (120 g)',330,22]];
const CA=[['Arroz cozido','250 g',320,6],['Macarrão cozido','210 g',320,12],['Mandioca cozida','250 g',310,2],['Cuscuz de milho','280 g',315,6],['Pão francês','2 unid.',300,8],['Batata cozida','300 g + 1 colher de azeite',250,6]];

/* ---------- helpers de dados ---------- */
const sortedPeso=()=>[...S.peso].sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:a.ts-b.ts);
const sortedRegs=()=>[...S.regs].sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:a.ts-b.ts);
const recsOf=id=>sortedRegs().filter(r=>r.ex===id);
function statusOf(range,rs){
if(!rs.length)return null;const l=rs[rs.length-1],r=rangeOf(range),reps=l.reps||[];
if(r.top&&reps.length&&reps.every(x=>x>=r.top))return['g','Subir carga'];
if(isStalled(rs))return['y','Travado']
return['n','Progredindo'];
}
const rangeFor=id=>{for(const d of S.plan)if(!d.rest)for(const it of d.ex)if(it.id===id)return it.s;return''};
function monday(d){const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));x.setHours(0,0,0,0);return x}
function flash(el,t){if(el)el.textContent=t}

/* ---------- cronômetro de descanso ---------- */
let AC=null,TM={end:0,left:0,run:false,id:0,label:''};
function beep(){try{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.setValueAtTime(.001,AC.currentTime);g.gain.exponentialRampToValueAtTime(.4,AC.currentTime+.02);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.6);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.65)}catch(e){}}
function tick(){const tb=$('timer');const left=TM.run?Math.max(0,Math.round((TM.end-Date.now())/1000)):TM.left;
$('tmTime').textContent=Math.floor(left/60)+':'+pad(left%60);tb.classList.toggle('ending',TM.run&&left<=3&&left>0);$('tmPause').textContent=TM.run?'Pausar':'Continuar';
if(TM.run&&left<=0){TM.run=false;clearInterval(TM.id);tb.classList.add('done');$('tmLabel').textContent='Descanso acabou: próxima série!';beep();if(document.hidden)notify('Descanso acabou','Hora de: '+TM.label,'descanso');setTimeout(beep,700);try{navigator.vibrate&&navigator.vibrate([250,120,250])}catch(e){}}}
function startTimer(sec,label){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(e){}
clearInterval(TM.id);TM={end:Date.now()+sec*1000,left:sec,run:true,id:setInterval(tick,250),label};
const tb=$('timer');tb.hidden=false;tb.classList.remove('done');$('tmLabel').textContent='Descanso · '+label;tick();
if(canNotify()&&Notification.permission==='default'&&!LSget('ficha-not-pedido',false)){LSset('ficha-not-pedido',true);askNotify().then(r=>{if(r==='granted')toast('Pronto: o app avisa quando o descanso acabar, mesmo em segundo plano.')})}}
$('tmMinus').addEventListener('click',()=>{if(TM.run)TM.end-=15000;else TM.left=Math.max(0,TM.left-15);tick()});
$('tmPlus').addEventListener('click',()=>{if(TM.run)TM.end+=15000;else TM.left+=15;$('timer').classList.remove('done');tick()});
$('tmPause').addEventListener('click',()=>{if(TM.run){TM.left=Math.max(0,Math.round((TM.end-Date.now())/1000));TM.run=false;clearInterval(TM.id)}else if(TM.left>0){TM.end=Date.now()+TM.left*1000;TM.run=true;TM.id=setInterval(tick,250)}tick()});
$('tmClose').addEventListener('click',()=>{clearInterval(TM.id);TM.run=false;$('timer').hidden=true});
// descanso: > 60 s ajuda a hipertrofia (Singer 2024); pesados pedem mais (Schoenfeld 2016)
const restFor=(s,id)=>{if(id==='prancha'||/^abdominal|panturrilha/.test(id))return 60;if(POWER.has(id))return 120;const top=rangeOf(s).top;if(top&&top<=5)return 180;if(COMPOUND.has(id))return top&&top<=8?150:120;return 90};
const shownSets=it=>{const n=rangeOf(it.s).sets||3;return leveOn()&&it.id!=='cardio'?Math.max(1,Math.ceil(n/2)):n};
const estMin=d=>Math.max(10,Math.round((5+d.ex.reduce((a,it)=>a+(it.id==='cardio'?(rangeOf(it.s).top||15):shownSets(it)*(restFor(it.s,it.id)/60+.75)),0))/5)*5);
const incOf=id=>/leg-press|hack|smith|agachamento-livre|terra/.test(id)?5:/halter|alternada|martelo|lateral|crucifixo|serrote|goblet|afundo|frances|bulgaro|encolh/.test(id)?2:2.5;
const rirTxt=v=>v==null?'–':v>=3?'3+':String(v);
// sugestão de carga: progressão dupla + repetições na reserva (Robinson 2024: terminar com ~1–3 sobrando)
function suggest(it,rs){if(!rs.length||it.id==='cardio'||POWER.has(it.id))return null;
const l=rs[rs.length-1],r=rangeOf(it.s),lm=String(it.s).match(/x\s*(\d+)/),low=lm?+lm[1]:0,reps=l.reps||[];
if(!r.top||!reps.length||/\bs$|min/.test(String(it.s).trim()))return null;
if(leveOn())return{kg:l.kg,kind:'keep',txt:`Semana leve: mantenha ${kgf(l.kg)} e pare com 3 ou mais sobrando`};
const rir=(l.rir||[]).filter(v=>v!=null),avg=rir.length?rir.reduce((a,b)=>a+b,0)/rir.length:null,inc=incOf(it.id);
if(reps.every(x=>x>=r.top)){const big=avg!=null&&avg>=3,kg=l.kg+inc*(big?2:1);return{kg,kind:'up',txt:`Hoje: suba pra ${kgf(kg)}`+(big?' (sobrou bastante da última vez)':'')}}
if(avg!=null&&avg>=3&&reps.every(x=>x>=low))return{kg:l.kg+inc,kind:'up',txt:`Ficou fácil: tente ${kgf(l.kg+inc)}`};
if(reps.filter(x=>x<low).length>=Math.ceil(reps.length/2)&&(avg==null||avg<1)&&l.kg>inc)return{kg:l.kg-inc,kind:'down',txt:`Pesado pra faixa: tente ${kgf(l.kg-inc)} e complete as repetições`};
if(isStalled(rs))return{kg:l.kg,kind:'warn',txt:`Travado: mantenha ${kgf(l.kg)} e busque +1 repetição`};
return{kg:l.kg,kind:'keep',txt:`Hoje: ${kgf(l.kg)}, tente +1 repetição`}}
// travado = mesma carga nos 3 últimos registros, em 10+ dias, sem ganhar repetições
function isStalled(rs){if(rs.length<3)return false;const t=rs.slice(-3);if(!t.every(x=>x.kg===t[0].kg))return false;
if((new Date(t[2].data)-new Date(t[0].data))/864e5<10)return false;const sum=x=>(x.reps||[]).reduce((a,b)=>a+b,0);return sum(t[2])<=sum(t[0])}
function stalledList(){const out=[];S.plan.forEach(d=>{if(!d.rest)d.ex.forEach(it=>{if(it.id!=='cardio'&&!out.includes(it.id)&&isStalled(recsOf(it.id)))out.push(it.id)})});return out}

/* ---------- sessão de hoje (séries marcadas) ---------- */
const SKEY='ficha-sessao-v3';
function ses(){let s=LSget(SKEY,null);if(!s||s.date!==today())s={date:today(),ex:{}};return s}
function sesSave(s){LSset(SKEY,s)}
const todayRegs=id=>S.regs.filter(r=>r.data===today()&&r.ex===id);
const e1rm=(kg,reps)=>kg*(1+Math.min(reps,15)/30);
const bestE1=rs=>rs.reduce((b,r)=>Math.max(b,...(r.reps||[0]).map(x=>e1rm(r.kg,x))),0);

/* ---------- avisos rápidos ---------- */
let toastT=0;
function toast(html,kind){const t=$('toast');t.innerHTML=html;t.className='toast show'+(kind?' '+kind:'');clearTimeout(toastT);toastT=setTimeout(()=>{t.className='toast'},kind==='big'?7000:3800)}


const DAYICON={
moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10z"/>',
arm:'<path d="M4.5 18.5c-.8-4.2.6-8.3 3.6-11.2L9.3 4h3.4l-.6 2.6-2 1.4.9 3.2c1.6-1.6 4.4-1.8 6.4-.3 2.4 1.8 2.3 5.6-.3 7.2-1.5.9-3.4 1.3-5.3 1.3H6z"/>',
chest:'<path d="M12 7.2C9.6 4.8 5.4 4.6 2.5 6.2v6.6c2.8 3.2 6.8 3.6 9.5 1.3 2.7 2.3 6.7 1.9 9.5-1.3V6.2c-2.9-1.6-7.1-1.4-9.5 1z"/><path d="M12 7.2v6.9M8 19h8"/>',
back:'<path d="M4 5.5l4.2-1.3L12 6l3.8-1.8L20 5.5l-2.6 7.2L15 20H9l-2.4-7.3z"/><path d="M12 6v14"/>',
bust:'<circle cx="12" cy="6.5" r="2.6"/><path d="M4 20v-3.5a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5V20"/>',
abs:'<rect x="7.5" y="3.5" width="9" height="17" rx="3"/><path d="M7.5 9h9M7.5 14h9M12 3.5v17"/>',
leg:'<path d="M9 3c-.6 3.5-.4 6.5 1 9.5l-1.5 6.5H15M14.5 3c.6 3.2.2 6.3-1.2 9.2l-.8 6.8"/><path d="M9.3 12.2h4.2"/>',
body:'<circle cx="12" cy="5" r="2.2"/><path d="M12 8v6M6.5 10.5l5.5 1 5.5-1M9 21l3-7 3 7"/>',
house:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
bell:'<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>'};
const DAYICON2={"abdomen": "<path d=\"M20 10l1 9-3 13c-1 8 0 15 3 21l11 3 11-3c3-6 4-13 3-21l-3-13 1-9M24 17l8 3 8-3M32 20v28\"/> <path d=\"M23 27q4 3 9 2 5 1 9-2M22 36q4 3 10 2 6 1 10-2M24 45q4 2 8 2 4 0 8-2\"/>", "braco": "<path d=\"M13 52c-3-4-4-8-3-13l4-18 5-8c1-2 4-3 6-2l7 3c3 2 2 6-1 7l-7-1-1 7 3 10c3-6 8-10 14-10 9 0 15 6 15 14 0 7-5 12-12 12H21c-3 0-6 0-8-1z\"/> <path d=\"M26 37c2 4 5 6 9 7\"/>", "cardio": "<path d=\"M32 53C26 49 9 37 8 25 7 17 12 11 19 11c6 0 10 3 13 8 3-5 7-8 13-8 7 0 12 6 11 14-1 12-18 24-24 28z\"/> <path d=\"M11 32h10l4-7 6 13 6-10 3 4h13\"/>", "casa": "<path d=\"M7 29 32 9l25 20M13 25v28h38V25\"/> <path d=\"M21 33h5v12h-5zM38 33h5v12h-5zM26 38h12m-12 2h12M18 37v4m28-4v4\"/>", "corpo-todo": "<path d=\"M32 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12z\"/> <path d=\"M23 23h18l14 9-3 5-11-5-2 11 5 13h-7l-5-10-5 10h-7l5-13-2-11-11 5-3-5z\"/>", "costas": "<path d=\"M25 10c-1 4-4 5-10 6-6 1-9 6-9 13l5 8 7-5c2 6 5 11 7 16l1 6h12l1-6c2-5 5-10 7-16l7 5 5-8c0-7-3-12-9-13-6-1-9-2-10-6\"/> <path d=\"M32 18v28M16 25c6 0 10 4 11 9M48 25c-6 0-10 4-11 9M19 38c4 2 7 4 9 8M45 38c-4 2-7 4-9 8\"/>", "descanso": "<path d=\"M32 9c-8 8-10 21-2 30 7 7 17 8 25 3-5 9-13 13-22 13C20 55 9 45 9 32 9 20 18 10 32 9z\"/>", "gluteo": "<path d=\"M19 9h26m-26 0c-1 7-6 11-7 18-1 6 0 10 3 15l5 13m25-46c1 7 6 11 7 18 1 6 0 10-3 15l-5 13\"/> <path d=\"M32 16v13c-2 6-9 9-15 6m15-6c2 6 9 9 15 6M32 29l-1 12-4 14m4-14 6 14M21 41l4 9m18-9-4 9\"/>", "mobilidade": "<path d=\"M26 9a5 5 0 1 1 0 10 5 5 0 0 1 0-10z\"/> <path d=\"M22 21c-4 1-7 5-9 8L8 39l4 3 8-10 5 10-8 6-9 4 2 4 14-3 8-6 12 3 10 6 3-4-10-9-12-6-4-13 10-8 11-2-1-5-14 1-8 7\"/>", "ombro": "<path d=\"M25 11c0 4-3 5-9 7-6 2-9 7-9 13v11l7 4 5-7 3 13m17-41c0 4 3 5 9 7 6 2 9 7 9 13v11l-7 4-5-7-3 13\"/> <path d=\"M8 27c4-3 10-2 13 2 1 4 0 7-2 10m37-12c-4-3-10-2-13 2-1 4 0 7 2 10M23 21l9 4 9-4\"/>", "peito": "<path d=\"M24 13c2 3 5 5 8 5s6-2 8-5l8 3c5 2 8 7 9 12l-5 9c-2 5-4 10-5 15M24 13l-8 3c-5 2-8 7-9 12l5 9c2 5 4 10 5 15\"/> <path d=\"M14 27c5-3 12-3 18 2 6-5 13-5 18-2l-2 10c-4 5-12 5-16 1-4 4-12 4-16-1zM32 29v9\"/>", "pernas": "<path d=\"M15 8h20c1 6 6 9 9 15 2 3 3 7 1 10l-9 15c-1 2 0 3 2 4l10 2c3 1 2 5-1 5H26c-3 0-5-2-5-5l1-9c0-6 3-12 7-16-8-5-13-12-14-21z\"/> <path d=\"M28 14c1 5 4 9 8 12m-4 8c-3 4-4 8-4 12\"/>", "quadriceps": "<path d=\"M19 9h26m-26 0c-5 9-6 18-4 27 1 5 5 8 6 13 1 4 6 7 11 7s10-3 11-7c1-5 5-8 6-13 2-9 1-18-4-27\"/> <path d=\"M32 11c-8 9-10 17-7 25l7 12 7-12c3-8 1-16-7-25zM16 27c0 8 4 13 9 16M48 27c0 8-4 13-9 16\"/>", "superior": "<path d=\"M32 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12z\"/> <path d=\"M23 21c-3 2-7 2-11 5-3 2-4 5-4 9L6 49l6 2 7-13 3 10-1 7h22l-1-7 3-10 7 13 6-2-2-14c0-4-1-7-4-9-4-3-8-3-11-5\"/> <path d=\"M24 29q8 6 16 0M25 42h14\"/>", "treino": "<path d=\"M11 19h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V22a3 3 0 0 1 3-3zM45 19h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V22a3 3 0 0 1 3-3zM22 29h20m-20 6h20M8 27H5v10h3m48-10h3v10h-3\"/>"};
const iconSet=()=>{const v=S.perfil&&S.perfil.ajustes&&S.perfil.ajustes.icones;return v==='classicos'||v==='novos'?v:LSget('ficha-icones','novos')};
function dayType(d){if(!d||d.rest)return'descanso';const n=slug(d.n);
if(/casa/.test(n))return'casa';if(/corpo|full/.test(n))return'corpo-todo';if(/cardio|hiit|aerob|corrida/.test(n))return'cardio';if(/mobilid|along|yoga/.test(n))return'mobilidade';
if(/peito|push|chest/.test(n))return'peito';if(/costa|pull|dorsal|back/.test(n))return'costas';if(/ombro|trapezio|shoulder/.test(n))return'ombro';if(/abd|core/.test(n))return'abdomen';
if(/quadricep|pernas-a|coxa/.test(n))return'quadriceps';if(/glut|posterior|pernas-b/.test(n))return'gluteo';if(/inferior|perna|leg/.test(n))return'pernas';
if(/superior|upper/.test(n))return'superior';if(/braco|bicep|tricep|arm/.test(n))return'braco';return'treino'}
const OLDMAP={descanso:'moon',casa:'house','corpo-todo':'body',cardio:'bell',mobilidade:'body',peito:'chest',costas:'back',ombro:'bust',abdomen:'abs',quadriceps:'leg',gluteo:'leg',pernas:'leg',superior:'arm',braco:'arm',treino:'bell'};
function dayIconSvg(d){const t=dayType(d);if(iconSet()==='classicos')return `<svg class="di" viewBox="0 0 24 24" aria-hidden="true">${DAYICON[OLDMAP[t]]}</svg>`;return `<svg class="di di2" viewBox="0 0 64 64" aria-hidden="true">${DAYICON2[t]}</svg>`}
function dayIcon(d){return DAYICON[OLDMAP[dayType(d)]]}
/* ---------- tela: treino ---------- */
const week=$('week'),rows=$('rows');
function renderWeek(){const p=S.editing?S.draft:S.plan,tw=(new Date().getDay()+6)%7;
week.innerHTML=p.map((d,i)=>{const c=d.rest?['transparent','#000']:PL[d.p];const short=d.rest?'Folga':esc(d.n.length>6?d.n.slice(0,5)+'.':d.n);
return `<button class="plate${d.rest?' rest':''}${i===tw?' today':''}" type="button" data-wd="${i}" style="--pc:${c[0]};--pt:${c[1]}" aria-pressed="${i===S.day}"><span class="disc"><b>${WD[i].slice(0,3)}</b>${dayIconSvg(d)}</span><span class="lab"><i class="lg">${d.rest?'Descanso':esc(d.n)}</i><i class="sh">${WD[i].slice(0,3)}</i><span>${i===tw?'hoje':d.rest?'recuperar':d.ex.length===1?'1 exercício':d.ex.length+' exercícios'}</span></span></button>`}).join('')+'<i class="weekbar" aria-hidden="true"></i>';placeBar()}
function refreshSets(i,it){const el=$('sets-'+i);if(el)el.innerHTML=setRows(i,it);renderQP(i)}
function setRows(i,it){
const info=exInfo(it),sv=ses(),cur=sv.ex[info.id]||[],rs=recsOf(info.id),last=rs[rs.length-1],r=rangeOf(it.s);
if(info.id==='cardio'){const c=cur[0]||{};return `<li class="set cardio${c.ok?' ok':''}"><span class="sn">1</span><input type="hidden" class="skg" id="skg-${i}-0" value="0"><input class="srp" id="srp-${i}-0" inputmode="numeric" value="${c.reps!=null?esc(c.reps):''}" placeholder="${esc(r.top||20)}" aria-label="Minutos de cardio"><span class="u">min</span><button type="button" class="chk" data-set="${i}:0" aria-label="Concluir cardio" aria-pressed="${!!c.ok}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></li>`}
const n=Math.max(cur.length,shownSets(it));const low=(String(it.s).match(/x\s*(\d+)/)||[0,''])[1];const sg=suggest(it,rs);
let h='';for(let k=0;k<n;k++){const c=cur[k]||{};const kg=c.kg!=null?c.kg:(sg?sg.kg:last?last.kg:'');const ph=last&&last.reps&&last.reps[k]?last.reps[k]:low;
h+=`<li class="set${c.ok?' ok':''}${S.pop===i+':'+k?' pop':''}"><span class="sn">${k+1}</span><input class="skg" id="skg-${i}-${k}" inputmode="decimal" value="${esc(String(kg).replace('.',','))}" placeholder="kg" aria-label="Carga da série ${k+1}"><span class="u">kg</span><input class="srp" id="srp-${i}-${k}" inputmode="numeric" value="${c.reps!=null?esc(c.reps):''}" placeholder="${esc(ph)}" aria-label="Repetições da série ${k+1}"><span class="u">reps</span><button type="button" class="rir${c.rir!=null?' v':''}" data-rir="${i}:${k}" aria-label="Repetições que ainda dava pra fazer na série ${k+1}: ${c.rir==null?'não marcado':rirTxt(c.rir)}"><small>sobra</small><b>${rirTxt(c.rir)}</b></button><button type="button" class="chk" data-set="${i}:${k}" aria-label="Concluir série ${k+1}" aria-pressed="${!!c.ok}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></li>`}
return h}
function dayProgress(){const d=S.plan[S.day];if(d.rest||S.editing){$('dayprog').hidden=true;return}
const done=d.ex.filter(it=>todayRegs(it.id).length).length,n=d.ex.length;$('dayprog').hidden=false;
$('dpTxt').textContent=`${done} de ${n} exercícios feitos hoje`;$('dpBar').style.width=(n?done/n*100:0)+'%'}
function renderTreino(){
renderWeek();const d=(S.editing?S.draft:S.plan)[S.day];const sheet=$('sheet');
const c=d.rest?['#8a8f98','#fff']:PL[d.p];sheet.style.setProperty('--c',c[0]);sheet.style.setProperty('--ct',c[1]);
$('dtag').textContent=WD[S.day]+(S.day===(new Date().getDay()+6)%7?' · hoje':'')+(leveOn()&&!S.editing?' · semana leve':'');
$('editBtn').hidden=S.editing;$('shareBtn').hidden=S.editing;$('focusBtn').hidden=S.editing||(S.editing?S.draft:S.plan)[S.day].rest;
if(S.editing){$('dname').textContent='Editando o treino';$('dfocus').textContent='Troque, adicione, remova ou reordene os exercícios de cada dia. Toque num dia acima pra editar outro.';rows.innerHTML=editorHTML(d);dayProgress();return}
if(d.rest){S.focus=null;document.body.classList.remove('focusing');$('dname').textContent='Dia de descanso';$('dfocus').textContent='Recuperar também faz o músculo crescer: coma bem, beba água e durma 7–9 h.';rows.innerHTML='';dayProgress();return}
const sets=d.ex.reduce((a,it)=>a+(it.id==='cardio'?0:shownSets(it)),0);
$('dname').textContent='Treino '+d.n;$('dfocus').textContent=(leveOn()?'Semana leve: metade das séries, mesma carga e 3 ou mais repetições sobrando. ':d.f?d.f+' ':'')+`${sets} séries · uns ${estMin(d)} min.`;
rows.innerHTML=d.ex.map((it,i)=>{const e=exInfo(it),q=encodeURIComponent(e.name.replace(/\(.*?\)/g,'')+' execução'),done=todayRegs(e.id).length>0;
const img=e.img?`<img src="img/${e.img}.webp" alt="Execução: ${esc(e.name)}" loading="lazy" width="240" height="180">`:`<div class="noimg"><span>${esc(e.name)}</span></div>`;
const df=LIB[e.id]?difOf(e.id):0,nv=ajustes().nivel,ev=evtOf(e.id),easy=EASIER[e.id];
const hero=e.img?`<img src="img/${e.img}.webp" alt="" loading="lazy" decoding="async">`:`<div class="fhnoimg"><span>${esc(e.name)}</span></div>`;
return `<article class="exr${done?' done':''}" data-id="${esc(e.id)}" style="--i:${i}"><div class="fhero" aria-hidden="true">${hero}<span class="fhn">${i+1}<small>/${d.ex.length}</small></span>${df?`<span class="fhd d${df}">${DIFTXT[df]}</span>`:''}<div class="fhmus">${body(e.m)}</div></div><div class="media">${img}<div class="mus" title="Músculos trabalhados">${body(e.m)}</div></div><div class="info"><span class="num">Exercício ${i+1} de ${d.ex.length}</span><div class="fdots" id="fd-${i}"></div><div class="ex">${esc(e.name)}${df?`<span class="difb d${df}">${DIFTXT[df]}</span>`:''}</div><p class="tip">${esc(e.tip)}</p>${ev?`<p class="evt"><b>Pra render mais:</b> ${esc(ev)}</p>`:''}${nv==='ini'&&df===3?`<p class="evt warnb">Este exige técnica. Peça pro professor olhar a execução${easy&&LIB[easy]?` ou troque por <b>${esc(LIB[easy][0])}</b>`:''}.</p>`:''}<a class="yt" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">Ver vídeo no YouTube</a>${variantsOf(e.id).length?`<div class="vars"><span>Trocar por:</span>${variantsOf(e.id).map(v=>`<button type="button" class="vchip" data-swap="${i}:${v}">${esc(LIB[v][0])}${difOf(v)!==df?`<small class="vd d${difOf(v)}">${difOf(v)===3?'mais difícil':difOf(v)===1?'mais fácil':'médio'}</small>`:''}</button>`).join('')}</div>`:''}<p class="last" id="last-${i}"></p>${noteHTML(e.id)}<button type="button" class="infotgl" data-info="${i}" aria-expanded="false">Ver dicas e vídeo do exercício</button></div><div class="side"><div class="sethead"><span class="sr">${esc(it.s)}</span>${done?'<span class="donechip">Feito hoje</span>':''}</div>${warmHTML(it,i,d)}<div class="qp" id="qp-${i}"></div><ol class="sets" id="sets-${i}">${setRows(i,it)}</ol><div class="setfoot"><button type="button" class="link" data-addset="${i}">+ série</button><button class="btn sm" type="button" data-save="${i}">${done?'Registrar de novo':'Salvar exercício'}</button></div></div></article>`}).join('');
fillLast();dayProgress();applyFocus();setThemeColor();d.ex.forEach((_,i)=>renderQP(i));
if(S.animDay&&!RM()){rows.classList.remove('stagger');void rows.offsetWidth;rows.classList.add('stagger');clearTimeout(rows._st);rows._st=setTimeout(()=>rows.classList.remove('stagger'),1200)}S.animDay=false;
}
function fillLast(){
if(S.editing)return;const d=S.plan[S.day];if(d.rest)return;
d.ex.forEach((it,i)=>{const el=$('last-'+i);if(!el)return;const rs=recsOf(it.id);
if(!rs.length){el.textContent='Primeira vez: comece leve e anote.';return}
const l=rs[rs.length-1],sg=suggest(it,rs),best=rs.reduce((b,r)=>r.kg>b?r.kg:b,0);
if(it.id==='cardio'){el.innerHTML=`Último: <b>${esc((l.reps||[])[0]||0)} min</b> · ${dm(l.data)}`;return}
el.innerHTML=`<span class="lastt">Último: <b>${esc(kgf(l.kg))}</b> × ${esc((l.reps||[]).join(', '))}${Array.isArray(l.rir)&&l.rir.some(v=>v!=null)?` · sobra ${esc(l.rir.map(rirTxt).join(', '))}`:''} · ${dm(l.data)}${l.pend?' · <span class="warn">a enviar</span>':''}<br>Recorde: <b>${esc(kgf(best))}</b>${sg?`<br><span class="sugl ${sg.kind==='up'?'up':sg.kind==='down'||sg.kind==='warn'?'warn':''}">${esc(sg.txt)}</span>`:''}</span>${rs.length>1?`<span class="sparkw">${spark(rs)}</span>`:''}`})}
function readSets(i){const it=S.plan[S.day].ex[i],info=exInfo(it),sv=ses(),cur=sv.ex[info.id]||[];const n=$('sets-'+i).children.length;const out=[];
for(let k=0;k<n;k++){const kg=num($('skg-'+i+'-'+k).value),rp=parseInt($('srp-'+i+'-'+k).value);out.push({kg:isFinite(kg)?kg:null,reps:rp>0?rp:null,ok:!!(cur[k]&&cur[k].ok),rir:cur[k]&&cur[k].rir!=null?cur[k].rir:null})}return out}
async function saveExercise(i,auto){
const it=S.plan[S.day].ex[i],info=exInfo(it),sets=readSets(i),done=sets.filter(s=>s.ok&&s.kg!=null&&s.reps);const el=$('last-'+i);
const use=done.length?done:sets.filter(s=>s.kg!=null&&s.kg>=0&&s.reps);
if(!use.length){el.textContent=info.id==='cardio'?'Coloque quantos minutos você fez.':'Preencha carga e repetições de pelo menos uma série.';return}
const kg=Math.max(...use.map(s=>s.kg)),reps=use.map(s=>Math.min(199,s.reps)).slice(0,10),rir=use.map(s=>s.rir!=null?s.rir:null).slice(0,10);
if(!(kg>=0&&kg<1000)){el.textContent='Confira a carga.';return}
const prev=recsOf(info.id),prevMax=prev.reduce((b,r)=>Math.max(b,r.kg),0),prevE=bestE1(prev),nowE=Math.max(...use.map(s=>e1rm(s.kg,s.reps)));
const b=document.querySelector(`[data-save="${i}"]`);if(b){b.disabled=true;b.textContent='Salvando…'}
try{const r=await S.store.addReg({data:today(),ex:info.id,nome:info.name,kg,reps,rir:rir.some(v=>v!=null)?rir:null});S.regs.push(r);
const sv=ses();delete sv.ex[info.id];sesSave(sv);
const pr=info.id!=='cardio'&&prev.length&&(kg>prevMax||nowE>prevE+0.01);
if(pr){toast(`<b>Novo recorde!</b> ${esc(info.name)}: ${esc(kgf(kg))} × ${reps[0]}`,'pr');confetti()}else if(!auto)toast('Exercício salvo.');
renderTreino();renderProg();renderHoje();checkDayDone();syncStats();if(S.focus!=null)focusNext()}
catch(err){el.textContent='Não deu pra salvar agora. Tente de novo.';if(b){b.disabled=false;b.textContent='Salvar exercício'}}}
function checkDayDone(){const d=S.plan[S.day];if(d.rest)return;if(!d.ex.every(it=>todayRegs(it.id).length))return;
const key='ficha-fim-'+today()+'-'+S.day;if(LSget(key,false))return;LSset(key,true);
const regs=S.regs.filter(r=>r.data===today()),series=regs.reduce((a,r)=>a+(r.reps||[]).length,0),vol=regs.reduce((a,r)=>a+r.kg*(r.reps||[]).reduce((x,y)=>x+y,0),0);
const st=LSget(sesStartKey(),null);if(st){const mn=Math.round((Date.now()-st)/60000);if(mn>=5&&mn<=300)LSset('ficha-dur-'+today(),mn)}
confetti();openDone(today(),S.day);checkBadges()}

/* ---------- editor de treino ---------- */
const fmtH=v=>(Math.round(v*2)/2).toLocaleString('pt-BR');
function volChipsHTML(p){const aj=ajustes(),[lo,hi]=volTarget(aj.nivel,aj.modo),v=planVolume(p);
return `<span class="vct">Séries por semana (faixa ${lo}–${hi}):</span>`+Object.keys(MUSN).map(k=>{const x=v[k]||0,w=minorM(k)?Math.min(lo,6):lo,off=x<w?' lo':x>Math.max(hi,25)?' hi':'';return `<span class="vc${off}" title="${off===' lo'?'Abaixo da faixa':off?'Acima do que costuma render':'Dentro da faixa'}">${MUSN[k]} <b>${fmtH(x)}</b></span>`}).join('')}
const libOptions=sel=>{const w=[],wo=[];for(const k in LIB)(LIB[k][3]?w:wo).push(`<option value="${k}"${k===sel?' selected':''}>${esc(LIB[k][0])}</option>`);
return `<optgroup label="Com imagem">${w.join('')}</optgroup><optgroup label="Sem imagem">${wo.join('')}</optgroup><option value="__custom"${sel&&!LIB[sel]?' selected':''}>Outro (digitar o nome)</option>`};
function editorHTML(d){
const head=`<div class="edhead"><label class="edchk"><input type="checkbox" id="edRest" ${d.rest?'checked':''}> Dia de descanso</label>${d.rest?'':`<label>Nome do treino<input id="edName" maxlength="30" value="${esc(d.n)}"></label><label>Cor<select id="edColor">${Object.keys(PL).filter(k=>k!=='k').map(k=>`<option value="${k}"${k===d.p?' selected':''}>${{r:'Vermelho',b:'Azul',y:'Amarelo',g:'Verde',k:'Preto',o:'Laranja',v:'Roxo'}[k]}</option>`).join('')}</select></label><label class="wide">Descrição<input id="edFocus" maxlength="200" value="${esc(d.f)}"></label>`}</div>`;
const list=d.rest?'':`<ol class="edlist">${d.ex.map((it,i)=>{const custom=!LIB[it.id];return `<li><span class="ednum">${i+1}</span><div class="edf"><select data-ei="${i}" data-f="id" aria-label="Exercício ${i+1}">${libOptions(it.id)}</select>${custom?`<input data-ei="${i}" data-f="n" maxlength="60" placeholder="Nome do exercício" value="${esc(it.n||'')}" aria-label="Nome do exercício">`:''}<input data-ei="${i}" data-f="s" maxlength="30" value="${esc(it.s)}" aria-label="Séries e repetições" class="eds"></div><div class="edb"><button type="button" class="del" data-act="up" data-ei="${i}" aria-label="Subir">↑</button><button type="button" class="del" data-act="down" data-ei="${i}" aria-label="Descer">↓</button><button type="button" class="del" data-act="rm" data-ei="${i}">Remover</button></div></li>`}).join('')}</ol><button type="button" class="btn" data-act="add">+ Adicionar exercício</button>`;
return head+(d.rest?'':`<div class="volchips" id="edVol">${volChipsHTML(S.draft)}</div>`)+list+`<div class="edfoot"><button type="button" class="btn pri" data-act="save">Salvar treino</button><button type="button" class="btn" data-act="cancel">Cancelar</button><button type="button" class="del" data-act="default">Restaurar treino padrão</button><span class="msg" id="edMsg" role="status"></span></div>`;
}
rows.addEventListener('change',e=>{if(!S.editing)return;const t=e.target,d=S.draft[S.day];
if(t.id==='edRest'){if(t.checked)S.draft[S.day]={rest:true};else{const used=S.draft.filter(x=>!x.rest).map(x=>x.p);const p=Object.keys(PL).filter(k=>k!=='k').find(k=>!used.includes(k))||'r';S.draft[S.day]={n:'Treino',p,f:'',ex:[{id:'supino-reto',s:'3 x 8–12'}]}}renderTreino();return}
if(t.id==='edColor'){d.p=t.value;renderWeek();return}
if(t.dataset.f==='s'){const v=$('edVol');if(v)v.innerHTML=volChipsHTML(S.draft);return}
if(t.dataset.f==='id'){const it=d.ex[+t.dataset.ei];if(t.value==='__custom'){it.id='c-'+Date.now().toString(36);it.n=''}else{it.id=t.value;delete it.n}renderTreino()}});
rows.addEventListener('input',e=>{if(!S.editing)return;const t=e.target,d=S.draft[S.day];if(d.rest)return;
if(t.id==='edName'){d.n=t.value;renderWeek()}else if(t.id==='edFocus')d.f=t.value;
else if(t.dataset.f==='s')d.ex[+t.dataset.ei].s=t.value;
else if(t.dataset.f==='n'){const it=d.ex[+t.dataset.ei];it.n=t.value;if(it.id.startsWith('c-')&&t.value.trim())it.id='c-'+slug(t.value)}});
async function editAct(a,i){const d=S.draft[S.day];
if(a==='add'){d.ex.push({id:'supino-reto',s:'3 x 10–12'});renderTreino()}
else if(a==='rm'){d.ex.splice(i,1);renderTreino()}
else if(a==='up'&&i>0){[d.ex[i-1],d.ex[i]]=[d.ex[i],d.ex[i-1]];renderTreino()}
else if(a==='down'&&i<d.ex.length-1){[d.ex[i+1],d.ex[i]]=[d.ex[i],d.ex[i+1]];renderTreino()}
else if(a==='cancel'){S.editing=false;S.draft=null;renderTreino()}
else if(a==='default'){S.draft=JSON.parse(JSON.stringify(DEFAULT_PLAN));renderTreino();flash($('edMsg'),'Treino padrão carregado. Toque em Salvar pra confirmar.')}
else if(a==='save'){const p=validPlan(S.draft);if(!trainDays(p)){flash($('edMsg'),'Deixe pelo menos um dia de treino.');return}
if(p.some(x=>!x.rest&&x.ex.some(it=>it.id.startsWith('c-')&&!String(it.n||'').trim()))){flash($('edMsg'),'Dê um nome pros exercícios do tipo "Outro".');return}
flash($('edMsg'),'Salvando…');try{await S.store.savePerfil({plano:p});S.perfil.plano=p;S.plan=p;S.editing=false;S.draft=null;if(S.plan[S.day].rest)S.day=pickDay();renderAll()}catch(err){flash($('edMsg'),'Não deu pra salvar. Confira a conexão e tente de novo.')}}}
$('editBtn').addEventListener('click',()=>{S.editing=true;S.draft=JSON.parse(JSON.stringify(S.plan));renderTreino()});
week.addEventListener('click',e=>{const b=e.target.closest('.plate');if(!b)return;const ch=S.day!==+b.dataset.wd;S.day=+b.dataset.wd;LSset('ficha-dia',S.day);if(ch)S.animDay=true;renderTreino();if(ch){const nb=week.querySelector(`[data-wd="${S.day}"]`);if(nb&&!RM()){nb.classList.add('spin')}}});
rows.addEventListener('click',async e=>{
const ab=e.target.closest('[data-act]');if(ab&&S.editing){editAct(ab.dataset.act,+ab.dataset.ei);return}
const sw=e.target.closest('[data-swap]');if(sw){const[i,v]=sw.dataset.swap.split(':');const day=S.plan[S.day],it=day.ex[+i],old=exInfo(it).name;const np=JSON.parse(JSON.stringify(S.plan));np[S.day].ex[+i]={id:v,s:it.s};
try{await S.store.savePerfil({plano:np});S.perfil.plano=np;S.plan=np;renderTreino();renderHoje();renderProg();toast(`Trocado: ${esc(old)} → ${esc(LIB[v][0])}`)}catch(err){toast('Não deu pra trocar agora.')}return}
const rb=e.target.closest('[data-rir]');if(rb){const[i,k]=rb.dataset.rir.split(':').map(Number),it=S.plan[S.day].ex[i],sv=ses(),cur=readSets(i);const o=[null,2,1,0,3],v=cur[k].rir;cur[k].rir=o[(o.indexOf(v)+1)%o.length];sv.ex[exInfo(it).id]=cur;sesSave(sv);refreshSets(i,it);const nb=document.querySelector(`[data-rir="${i}:${k}"]`);if(nb)nb.focus();return}
const add=e.target.closest('[data-addset]');if(add){const i=+add.dataset.addset,it=S.plan[S.day].ex[i],id=exInfo(it).id,sv=ses();const cur=readSets(i);cur.push({kg:cur.length?cur[cur.length-1].kg:null,reps:null,ok:false});sv.ex[id]=cur;sesSave(sv);refreshSets(i,it);return}
const ck=e.target.closest('[data-set]');if(ck){const[i,k]=ck.dataset.set.split(':').map(Number),it=S.plan[S.day].ex[i],info=exInfo(it),sv=ses();const cur=readSets(i);const s=cur[k];
if(s.ok){s.ok=false;sv.ex[info.id]=cur;sesSave(sv);refreshSets(i,it);return}
if(s.kg==null||!(s.kg>=0)){$('skg-'+i+'-'+k).focus();toast('Coloque a carga da série.');return}
if(!s.reps){const ph=parseInt($('srp-'+i+'-'+k).placeholder);if(ph>0)s.reps=ph;else{$('srp-'+i+'-'+k).focus();toast('Coloque as repetições da série.');return}}
s.ok=true;S.pop=i+':'+k;try{navigator.vibrate&&navigator.vibrate(15)}catch(err){}if(!LSget(sesStartKey(),null))LSset(sesStartKey(),Date.now());for(let j=k+1;j<cur.length;j++)if(!cur[j].ok&&cur[j].kg==null)cur[j].kg=s.kg;sv.ex[info.id]=cur;sesSave(sv);refreshSets(i,it);S.pop=null;
if(cur.every(x=>x.ok)){await saveExercise(i,true);if(info.id!=='cardio'){const nx=S.plan[S.day].ex.find(x=>!todayRegs(x.id).length);startTimer(restFor(it.s,it.id),nx?'próximo: '+exInfo(nx).name:'último exercício feito!')}}else startTimer(restFor(it.s,it.id),info.name+' · série '+(k+2));return}
const b=e.target.closest('[data-save]');if(b){saveExercise(+b.dataset.save,false)}});
rows.addEventListener('input',e=>{const t=e.target;if(S.editing||!t.matches('.skg,.srp'))return;const m=t.id.match(/-(\d+)-(\d+)$/);if(!m)return;const i=+m[1],it=S.plan[S.day].ex[i],sv=ses();sv.ex[exInfo(it).id]=readSets(i);sesSave(sv)});

/* ---------- tela: progresso ---------- */
const exsel=$('exsel');
function exList(){const seen=new Map();S.plan.forEach(d=>{if(!d.rest)d.ex.forEach(it=>{if(it.id!=='cardio'&&!seen.has(it.id))seen.set(it.id,{id:it.id,name:exInfo(it).name,s:it.s})})});
sortedRegs().forEach(r=>{if(r.ex!=='cardio'&&!seen.has(r.ex))seen.set(r.ex,{id:r.ex,name:r.nome||r.ex,s:'',old:true})});return[...seen.values()]}
function weeksStreak(goal,days){
if(!days.size||!goal)return 0;const mon=monday(new Date());const cnt=w=>{let n=0;for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(d.getDate()-7*w+i);if(days.has(iso(d)))n++}return n};
let s=cnt(0)>=goal?1:0;for(let w=1;w<520;w++){if(cnt(w)>=goal)s++;else break}return s}
function renderProg(){
const ps=sortedPeso(),regs=sortedRegs(),days=new Set(regs.map(r=>r.data)),mon=monday(new Date()),goal=trainDays(S.plan),mt=metas(),rt=rateOf(mt.obj,mt.peso),aj=ajustes();
const wk=[...days].filter(x=>x>=iso(mon)).length,streak=weeksStreak(goal,days);
// peso: média semanal (o peso do dia oscila 1–2 kg com água e comida)
const wa=weekAvgs(ps),TT=x=>new Date(x+'T12:00:00').getTime(),DY=864e5;
const roll=end=>{const a=ps.filter(p=>TT(p.data)<=end&&TT(p.data)>end-7*DY);return a.length?{avg:a.reduce((x,p)=>x+p.kg,0)/a.length,n:a.length}:null};
let rate=null,wl=null;if(ps.length){const tE=TT(ps[ps.length-1].data);wl=roll(tE);let eB=tE-21*DY,B=roll(eB);if(!B){eB=TT(ps[0].data)+6*DY;B=tE-eB>=7*DY?roll(eB):null}if(B)rate=(wl.avg-B.avg)/((tE-eB)/DY/7)}
const curr=ps.length?ps[ps.length-1].kg:null,diff=ps.length>=2?curr-ps[0].kg:null;
const rateTxt=rate==null?'precisa de pesagens com pelo menos 2 semanas de distância':rate<rt[0]?(mt.obj==='perder'?'perdendo rápido demais: coma ~200 kcal a mais':'abaixo da meta: coma ~200 kcal a mais'):rate>rt[1]?(mt.obj==='perder'?'perdendo devagar: corte ~200 kcal ou some cardio':'acima da meta: corte ~200 kcal pra ganhar menos gordura'):'dentro da meta';
const cm=cardioMin(0);
$('kpis').innerHTML=`<div class="fg"><strong>${wl?esc(kgf(wl.avg)):'—'}</strong><span>${wl?`média dos últimos 7 dias (${wl.n} ${wl.n===1?'pesagem':'pesagens'})`:'média dos últimos 7 dias'}${diff!=null?` · ${diff>=0?'+':''}${esc(kgf(diff))} desde ${dm(ps[0].data)}`:''}</span></div><div class="fg"><strong>${rate==null?'—':(rate>=0?'+':'−')+esc(gfmt(rate))}</strong><span>por semana: ${rateTxt}</span></div><div class="fg"><strong>${wk} de ${goal}</strong><span>treinos nesta semana</span></div><div class="fg"><strong>${streak} ${streak===1?'semana':'semanas'}</strong><span>seguidas batendo a meta de ${goal} treinos</span></div>${aj.cardio>0?`<div class="fg"><strong>${cm} de ${aj.cardio} min</strong><span>cardio nesta semana</span></div>`:''}`;
$('pesoMeta').textContent='meta: '+rt[2];
const daily=wa.some(w=>w.n>=2);
chart($('pchart'),daily?wa.map(w=>({l:w.k,y:Math.round(w.avg*10)/10})):ps.map(p=>({l:p.data,y:p.kg})),'kg','Sem pesagens ainda. Registre seu peso acima.');
$('pchartNote').textContent=daily?'O gráfico mostra a média de cada semana (a data é a segunda-feira).':ps.length?'Pesando mais vezes na semana, o gráfico passa a mostrar a média semanal, que é bem mais confiável.':'';
$('plist').innerHTML=[...ps].reverse().slice(0,8).map(p=>`<li><div>${dm(p.data)} <span>· ${esc(kgf(p.kg))}${p.pend?' · a enviar':''}</span></div><button class="del" type="button" data-delp="${esc(p.id)}">Apagar</button></li>`).join('');
let c='<em></em>'+['S','T','Q','Q','S','S','D'].map(x=>`<b>${x}</b>`).join('');const t0=today();
for(let w=7;w>=0;w--){const st=new Date(mon);st.setDate(st.getDate()-7*w);let n=0,cells='';for(let i=0;i<7;i++){const d=new Date(st);d.setDate(d.getDate()+i);const k=iso(d),on=days.has(k);if(on)n++;cells+=`<button type="button" class="cd ${k>t0?'fut':on?'on':''}" data-day="${k}" ${k>t0?'disabled':''} aria-label="${dm(k)}${on?', treinou':''}" title="${dm(k)}"></button>`}c+=`<em>${dm(iso(st))} · ${n}/${goal}</em>${cells}`}
$('cal').innerHTML=c;$('freqTxt').textContent=`${days.size} ${days.size===1?'dia treinado':'dias treinados'} no total`;$('freqMeta').textContent=goal;
const list=exList(),cur=exsel.value||LSget('ficha-exsel','');
exsel.innerHTML=list.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}${x.old?' (fora do treino atual)':''}</option>`).join('');
if(list.some(x=>x.id===cur))exsel.value=cur;
$('extab').innerHTML=list.map(x=>{const rs=recsOf(x.id);if(!rs.length)return'';const f=rs[0],l=rs[rs.length-1],d=l.kg-f.kg,st=statusOf(x.s||rangeFor(x.id),rs);return `<tr><td data-l="Exercício">${esc(x.name)}</td><td data-l="Início">${esc(kgf(f.kg))}</td><td data-l="Atual">${esc(kgf(l.kg))}</td><td data-l="Ganho" class="${d>0?'gup':d<0?'gdown':''}">${d>0?'+':''}${esc(kgf(d))}</td><td data-l="Último">${dm(l.data)}</td><td data-l="Status"><span class="chip ${st[0]}">${st[1]}</span></td></tr>`}).join('')||'<tr><td colspan="6">Nenhum exercício registrado ainda. Na tela Treino, preencha carga e repetições e toque em Salvar.</td></tr>';
{const vs=[];for(let w=7;w>=0;w--){const m=monday(new Date());m.setDate(m.getDate()-7*w);vs.push([dm(iso(m)),weekVolume(w)])}const mx=Math.max(1,...vs.map(v=>v[1]));
$('vol').innerHTML=vs.map(([l,v],i)=>`<div class="vrow${i===7?' cur':''}"><span>${l}</span><div class="vbar"><i style="width:${v/mx*100}%"></i></div><b>${v?fmtInt(v)+' kg':'—'}</b></div>`).join('')}
$('rlist').innerHTML=[...regs].reverse().slice(0,15).map(r=>`<li><div>${esc(r.nome)} <span>· ${r.ex==='cardio'?`${(r.reps||[])[0]||0} min`:`${esc(kgf(r.kg))} · ${esc((r.reps||[]).join(', '))} reps`} · ${dm(r.data)}${r.pend?' · a enviar':''}</span></div><button class="del" type="button" data-delr="${esc(r.id)}">Apagar</button></li>`).join('')||'<li><span>Nenhum registro ainda.</span></li>';
renderEx();renderDayDetail();renderMus();renderMedidas();checkBadges();
}
function weekAvgs(ps){const m=new Map();ps.forEach(p=>{const k=iso(monday(new Date(p.data+'T12:00:00')));if(!m.has(k))m.set(k,[]);m.get(k).push(p.kg)});return[...m.entries()].sort((a,b)=>a[0]<b[0]?-1:1).map(([k,a])=>({k,avg:a.reduce((x,y)=>x+y,0)/a.length,n:a.length}))}
function cardioMin(w){const mon=monday(new Date());mon.setDate(mon.getDate()-7*w);const a=iso(mon),e=new Date(mon);e.setDate(e.getDate()+7);const b=iso(e);return S.regs.filter(r=>r.ex==='cardio'&&r.data>=a&&r.data<b).reduce((x,r)=>x+((r.reps||[])[0]||0),0)}
// séries por músculo na semana: planejado (treino atual) e feito (registros desde segunda)
function renderMus(){const box=$('musVol');if(!box)return;const aj=ajustes(),[lo,hi]=volTarget(aj.nivel,aj.modo),pv=planVolume(S.plan),done={},mon=iso(monday(new Date()));
S.regs.filter(r=>r.data>=mon&&r.ex!=='cardio').forEach(r=>addFrac(done,r.ex,(r.reps||[]).length));
const MX=26,pc=v=>Math.min(100,v/MX*100),low=[],high=[];
$('musMeta').textContent=`faixa do nível ${NIVEIS[aj.nivel].toLowerCase()}: ${lo}–${hi} séries`;
box.innerHTML=Object.keys(MUSN).map(k=>{const w=minorM(k)?Math.min(lo,6):lo,p=pv[k]||0,d=done[k]||0,st=p<w?'lo':p>Math.max(hi,25)?'hi':'';if(st==='lo')low.push(MUSN[k]);if(st==='hi')high.push(MUSN[k]);
return `<div class="mvrow ${st}"><span>${MUSN[k]}</span><div class="mvt" role="img" aria-label="${MUSN[k]}: ${fmtH(d)} feitas de ${fmtH(p)} planejadas"><i class="band" style="left:${pc(w)}%;width:${pc(hi)-pc(w)}%"></i><i class="fill" style="width:${pc(d)}%"></i><i class="plan" style="left:calc(${pc(p)}% - 1.5px)"></i></div><b>${fmtH(d)} <small>de ${fmtH(p)}</small></b></div>`}).join('');
$('musTxt').innerHTML=(low.length?`<b>Abaixo da faixa no seu treino:</b> ${esc(low.join(', '))}. Some 1 ou 2 séries pra esses músculos em Treino → Editar treino. `:'')+(high.length?`<b>Acima do que costuma render:</b> ${esc(high.join(', '))}. Dá pra tirar séries sem perder resultado. `:'')+(!low.length&&!high.length?'Todos os músculos estão dentro da faixa recomendada pro seu nível.':'')}
function renderEx(){const id=exsel.value,rs=id?recsOf(id):[],sum=$('exsum');
if(!rs.length){sum.innerHTML='';chart($('echart'),[],'kg','Sem registros desse exercício ainda. Salve a carga na tela Treino.');return}
const best=rs.reduce((b,r)=>r.kg>b.kg?r:b,rs[0]),f=rs[0],l=rs[rs.length-1],d=l.kg-f.kg,st=statusOf(rangeFor(id),rs);
sum.innerHTML=`<div><span>Início</span><b>${esc(kgf(f.kg))}</b></div><div><span>Atual</span><b>${esc(kgf(l.kg))}</b></div><div><span>Ganho</span><b>${d>0?'+':''}${esc(kgf(d))}</b></div><div><span>Recorde</span><b>${esc(kgf(best.kg))}</b></div><div><span>1RM estimado</span><b>${esc(kgf(bestE1(rs)))}</b></div><div><span>Registros</span><b>${rs.length}</b></div><div><span>Status</span><b><span class="chip ${st[0]}">${st[1]}</span></b></div>`;
chart($('echart'),rs.map(r=>({l:r.data,y:r.kg})),'kg','')}
exsel.addEventListener('change',()=>{LSset('ficha-exsel',exsel.value);renderEx()});
$('progView').addEventListener('click',async e=>{const b=e.target.closest('[data-delp],[data-delr]');if(!b)return;b.disabled=true;
try{if(b.dataset.delp){await S.store.delPeso(b.dataset.delp);S.peso=S.peso.filter(x=>x.id!==b.dataset.delp)}else{await S.store.delReg(b.dataset.delr);S.regs=S.regs.filter(x=>x.id!==b.dataset.delr)}renderProg();renderTreino();renderHoje();syncStats()}catch(err){b.disabled=false;b.textContent='Tente de novo'}});
$('pdata').value=today();
$('pform').addEventListener('submit',async e=>{e.preventDefault();const msg=$('pmsg'),kg=num($('pkg').value),data=$('pdata').value;
if(!(kg>20&&kg<300)||!okDate(data)){msg.textContent='Confira o peso e a data.';return}
msg.textContent='Salvando…';try{const p=await S.store.addPeso({data,kg});S.peso.push(p);msg.textContent=p.pend?'Sem internet: vai ser enviado quando conectar.':'Salvo.';$('pkg').value='';renderProg();renderDieta();renderHoje()}catch(err){msg.textContent='Não deu pra salvar. Tente de novo.'}});

/* ---------- tela: hoje ---------- */
const TIPS=[
['Aquecimento','5 min de esteira ou bike leve e 1–2 séries leves do primeiro exercício antes das séries de verdade.'],
['Técnica antes de carga','Desça em 2–3 segundos e suba firme. Carga roubada com balanço não constrói músculo.'],
['1–3 reps sobrando','Termine as séries com 1 a 3 repetições sobrando e marque no campo "sobra". Ir até a falha não é necessário pra crescer.'],
['10 a 20 séries','Por músculo, some de 10 a 20 séries na semana, divididas em pelo menos 2 treinos. O app conta isso pra você em Progresso.'],
['Descanse o bastante','Pelo menos 1 a 2 minutos entre as séries. Descanso curto demais atrapalha o ganho de músculo.'],
['Amplitude completa','Desça até o fim do movimento. A parte em que o músculo está alongado é a que mais faz crescer.'],
['Suba aos poucos','1–2 kg nos halteres, 2–5 kg na barra, 5–10 kg no leg press. Progresso pequeno e constante vence.'],
['Proteína no dia todo','Divida a proteína em 4 ou 5 refeições, com 25–40 g em cada uma.'],
['Sono é treino','É dormindo que o músculo se recupera. Mire em 7–9 h e evite cafeína perto da hora de dormir.'],
['Creatina todo dia','3–5 g por dia, inclusive nos dias de descanso. O horário não importa.'],
['Semana leve','Não precisa ser em data fixa. Quando várias cargas travarem ou o cansaço acumular, faça uma semana com metade das séries. O app avisa.'],
['Faltou um dia?','Não junte dois treinos. Siga a sequência de onde parou.'],
['Água','Beba água ao longo do dia; urina clara é um bom sinal.']];
function prEvents(){const by={},ev=[];for(const r of sortedRegs()){if(r.ex==='cardio')continue;const m=by[r.ex];if(m!=null&&r.kg>m)ev.push(r);if(m==null||r.kg>m)by[r.ex]=r.kg}return ev}
function weekVolume(w){const mon=monday(new Date());mon.setDate(mon.getDate()-7*w);const a=iso(mon),e=new Date(mon);e.setDate(e.getDate()+7);const b=iso(e);
return S.regs.filter(r=>r.data>=a&&r.data<b).reduce((x,r)=>x+r.kg*(r.reps||[]).reduce((p,q)=>p+q,0),0)}
function renderHoje(){
const now=new Date(),h=now.getHours(),nome=(S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||'').split(' ')[0];
$('hjGreet').textContent=(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+(nome?', '+nome:'')+'.';
{const t=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});$('hjDate').textContent=t.charAt(0).toUpperCase()+t.slice(1)}
const tw=(now.getDay()+6)%7,d=S.plan[tw],card=$('hjCard');
if(d.rest){let nx=null;for(let i=1;i<7;i++){const k=(tw+i)%7;if(!S.plan[k].rest){nx=[k,S.plan[k]];break}}
card.style.setProperty('--c','#34336b');card.style.setProperty('--ct','#fff');card.classList.add('rest');
card.innerHTML=`<div class="hjc-body"><span class="tag">Hoje</span><h2>Dia de descanso</h2><p>Recuperar também faz o músculo crescer: coma bem, beba água e durma cedo.${nx?` Próximo treino: <b>${esc(nx[1].n)}</b>, ${WD[nx[0]].toLowerCase()}.`:''}</p>${nx?`<button class="btn big" type="button" data-goday="${nx[0]}">Ver o próximo treino</button>`:''}</div>`}
else{card.classList.remove('rest');const c=PL[d.p],ms=[...new Set(d.ex.flatMap(it=>exInfo(it).m))],done=d.ex.filter(it=>todayRegs(it.id).length).length,sets=d.ex.reduce((a,it)=>a+(it.id==='cardio'?0:shownSets(it)),0);
card.style.setProperty('--c',c[0]);card.style.setProperty('--ct',c[1]);
const lbl=done===d.ex.length?'Treino concluído':done?'Continuar treino':'Começar treino';
card.innerHTML=`<div class="hjc-body"><span class="tag">Treino de hoje</span><h2>${esc(d.n)}</h2><p>${d.ex.length} exercícios · ${sets} séries · uns ${estMin(d)} min${leveOn()?' · semana leve':''}</p><div class="hjthumbs">${d.ex.slice(0,d.ex.length>5?4:5).map(it=>{const e=exInfo(it),ok=todayRegs(it.id).length;return `<span class="hjt${ok?' ok':''}" title="${esc(e.name)}">${e.img?`<img src="img/${e.img}.webp" alt="" loading="lazy">`:`<b>${esc(e.name.slice(0,2))}</b>`}${ok?'<i>✓</i>':''}</span>`}).join('')}${d.ex.length>5?`<span class="hjt more">+${d.ex.length-4}</span>`:''}</div><div class="hjbar"><i style="width:${done/d.ex.length*100}%"></i></div><p class="hjsmall">${done} de ${d.ex.length} feitos</p><div class="obrow"><button class="btn big" type="button" data-goday="${tw}" data-focus="${done<d.ex.length?1:''}">${lbl}</button>${done===d.ex.length?`<button class="btn big ghost" type="button" data-done="${tw}">Compartilhar</button>`:''}</div></div><div class="hjc-fig">${body(ms)}</div>`}
// semana
const mon=monday(now),days=new Set(S.regs.map(r=>r.data)),goal=trainDays(S.plan);let n=0,dots='';
for(let i=0;i<7;i++){const x=new Date(mon);x.setDate(x.getDate()+i);const k=iso(x),on=days.has(k);if(on)n++;const pd=S.plan[i];
dots+=`<span class="wd${on?' on':''}${i===tw?' now':''}" style="--pc:${pd.rest?'var(--mute2)':PL[pd.p][0]}"><b>${'STQQSSD'[i]}</b></span>`}
const R=34,C=2*Math.PI*R,f=Math.min(1,goal?n/goal:0);
$('hjWeek').innerHTML=`<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${R}" fill="none" stroke="var(--mute)" stroke-width="9"/><circle cx="42" cy="42" r="${R}" fill="none" stroke="#2a9d4b" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*f} ${C}" style="--rc:${C*f}" class="ringv" transform="rotate(-90 42 42)"/></svg><div class="hjw-t"><strong>${n} de ${goal}</strong><span>treinos nesta semana</span><div class="wds">${dots}</div></div>`;
// números
const ps=sortedPeso(),cur=ps.length?ps[ps.length-1]:null,streak=weeksStreak(goal,days),prs=prEvents().filter(r=>(now-new Date(r.data))/864e5<=30).length,vol=weekVolume(0),volp=weekVolume(1);
$('hjStats').innerHTML=`<div class="fg"><strong>${streak}</strong><span>${streak===1?'semana seguida':'semanas seguidas'} batendo a meta</span></div><div class="fg"><strong>${cur?esc(kgf(cur.kg)):'—'}</strong><span>${cur?'peso em '+dm(cur.data):'sem pesagem ainda'}</span></div><div class="fg"><strong>${prs}</strong><span>${prs===1?'recorde':'recordes'} nos últimos 30 dias</span></div><div class="fg"><strong>${fmtInt(vol)} kg</strong><span>volume nesta semana${volp?` (${vol>=volp?'+':''}${fmtInt(vol-volp)} vs. anterior)`:''}</span></div>`;
// pesagem
$('hjPeso').hidden=!!(cur&&cur.data===today());
// cardio da semana
{const aj=ajustes(),box=$('hjCardio');if(aj.cardio>0){const cm=cardioMin(0),pct=Math.min(100,cm/aj.cardio*100);box.hidden=false;
box.innerHTML=`<div class="hjct"><b>Cardio da semana</b><span>${cm} de ${aj.cardio} min${cm>=aj.cardio?' · meta batida!':''}</span><div class="hjbar"><i style="width:${pct}%"></i></div></div><form class="hjpf" id="hjCardioForm"><input id="hjCmin" inputmode="numeric" placeholder="Minutos" aria-label="Minutos de cardio"><button class="btn pri" type="submit">Registrar</button><span class="msg" id="hjCmsg" role="status"></span></form>`}else box.hidden=true}
// semana leve só quando faz sentido (cargas travadas ou cansaço), não em calendário fixo
{const box=$('hjLeve'),st=stalledList(),aj=ajustes();
if(leveOn()){box.hidden=false;box.innerHTML=`<div><b>Semana leve até ${dm(aj.leveAte)}</b><span>Metade das séries, mesma carga, terminando com 3 ou mais repetições sobrando. Depois você volta ao normal mais descansado.</span></div><div class="obrow"><button class="btn" type="button" data-leve="off">Encerrar semana leve</button></div>`}
else if(st.length>=3&&!(LSget('ficha-leve-adiar','')>=today())){box.hidden=false;box.innerHTML=`<div><b>Hora de uma semana leve?</b><span>${st.length} exercícios estão travados há 2 semanas ou mais (${esc(st.slice(0,3).map(id=>exInfo({id}).name).join(', '))}${st.length>3?'…':''}). Uma semana com metade das séries ajuda a recuperar e destravar.</span></div><div class="obrow"><button class="btn pri" type="button" data-leve="on">Fazer semana leve</button><button class="btn" type="button" data-leve="later">Agora não</button></div>`}
else box.hidden=true}
// recordes recentes
const rec=prEvents().slice(-3).reverse();renderResumo();renderHojeAgua();$('hjPrs').innerHTML=rec.length?rec.map(r=>`<li><span class="medal" aria-hidden="true"></span><div><b>${esc(r.nome)}</b><span>${esc(kgf(r.kg))} × ${esc((r.reps||[]).join(', '))} · ${dm(r.data)}</span></div></li>`).join(''):`<li class="empty">${emptyArt('medal','Seus recordes vão aparecer aqui quando você superar uma carga.')}</li>`;
// dica
{const gb=$('hjGroup');if(S.store&&S.store.kind==='remote'&&G.cur&&G.members.length){gb.hidden=false;gb.innerHTML=`<div class="hjgh"><h3>${esc(G.cur.nome)}</h3><a href="#grupos" class="link">Ver grupo</a></div>${rankHTML(G.members,3)}`}else{gb.hidden=false;gb.innerHTML=`<div class="hjgh"><h3>Treine com seus amigos</h3><a href="#grupos" class="link">${S.store&&S.store.kind==='remote'?'Criar ou entrar num grupo':'Saiba mais'}</a></div><p class="msg">Monte um grupo e acompanhe quem está mantendo a frequência. Ninguém vê suas cargas nem seu peso.</p>`}}
const doy=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5),tp=TIPS[doy%TIPS.length];$('hjTip').innerHTML=`<b>${tp[0]}</b> ${tp[1]}`;
}
async function setLeve(v){try{if(v==='on'){const e=new Date();e.setDate(e.getDate()+6);await saveAjustes({leveAte:iso(e)});toast('Semana leve ativada: as séries do treino caem pela metade até '+dm(iso(e))+'.')}
else if(v==='off'){await saveAjustes({leveAte:null});toast('Semana leve encerrada.')}
else{const e=new Date();e.setDate(e.getDate()+14);LSset('ficha-leve-adiar',iso(e))}}catch(err){toast('Não deu pra salvar agora.')}renderHoje();renderTreino();renderPerfil()}
$('hoje').addEventListener('submit',async e=>{if(e.target.id!=='hjCardioForm')return;e.preventDefault();const v=parseInt($('hjCmin').value),m=$('hjCmsg');
if(!(v>0&&v<200)){m.textContent='Coloque os minutos (1 a 199).';return}m.textContent='Salvando…';
try{const r=await S.store.addReg({data:today(),ex:'cardio',nome:'Cardio',kg:0,reps:[v]});S.regs.push(r);toast(`${v} min de cardio registrados.`);renderHoje();renderProg();renderTreino();syncStats()}catch(err){m.textContent='Não deu pra salvar.'}});
$('hoje').addEventListener('click',e=>{const lv=e.target.closest('[data-leve]');if(lv){setLeve(lv.dataset.leve);return}const dn=e.target.closest('[data-done]');if(dn){openDone(today(),+dn.dataset.done);return}const b=e.target.closest('[data-goday]');if(!b)return;S.day=+b.dataset.goday;LSset('ficha-dia',S.day);location.hash='#treino';if(b.dataset.focus)enterFocus();else renderTreino()});
$('hjPesoForm').addEventListener('submit',async e=>{e.preventDefault();const kg=num($('hjKg').value),m=$('hjMsg');if(!(kg>20&&kg<300)){m.textContent='Confira o peso.';return}
m.textContent='Salvando…';try{const p=await S.store.addPeso({data:today(),kg});S.peso.push(p);$('hjKg').value='';m.textContent='';toast('Peso salvo.');renderHoje();renderProg();renderDieta();renderPerfil()}catch(err){m.textContent='Não deu pra salvar.'}});

/* ---------- dieta personalizada ---------- */
// alimento: [nome, unidade, passo, kcal por unidade, proteína por unidade, etiquetas, gramas por unidade (só exibição)]
const F={
pao_frances:['Pão francês','unid.',.5,150,4,['gluten'],50],
pao_forma:['Pão de forma','fatias',1,65,2.2,['gluten'],25],
pao_integral:['Pão integral','fatias',1,62,3,['gluten'],25],
tapioca:['Tapioca (goma hidratada)','g',10,2.4,0,[]],
cuscuz:['Cuscuz de milho','g',10,1.13,.022,[]],
ovo:['Ovo','unid.',1,72,6.3,['ovo'],50],
mucarela:['Muçarela','fatias',1,45,3.5,['leite','queijo'],15],
queijo_branco:['Queijo branco','fatias',1,70,5,['leite','queijo'],30],
peito_peru:['Peito de peru','fatias',1,16,3,['carne'],15],
requeijao:['Requeijão light','colheres de sopa',.5,55,3,['leite'],30],
manteiga:['Manteiga','colheres de chá',.5,36,0,['leite'],5],
leite_int:['Leite integral','ml',50,.61,.032,['leite','leiteb']],
leite_desn:['Leite desnatado','ml',50,.35,.034,['leite','leiteb']],
leite_zl:['Leite sem lactose','ml',50,.45,.033,['leite']],
bebida_veg:['Bebida vegetal de soja','ml',50,.4,.03,['soja']],
iogurte:['Iogurte natural','g',10,.62,.04,['leite','iog']],
iogurte_zl:['Iogurte sem lactose','g',10,.6,.04,['leite']],
whey:['Whey protein','g',5,4,.77,['leite','whey']],
whey_veg:['Proteína vegetal em pó','g',5,3.9,.72,['soja']],
banana:['Banana','unid.',.5,90,1,['banana']],
maca:['Maçã','unid.',.5,70,.3,[]],
mamao:['Mamão','g',10,.4,.005,[]],
aveia:['Aveia em flocos','g',5,3.85,.14,['gluten','aveia']],
pasta_amendoim:['Pasta de amendoim','g',5,6,.27,['amendoim']],
amendoim:['Amendoim torrado','g',5,5.7,.26,['amendoim']],
castanhas:['Castanhas (caju ou pará)','g',5,6,.16,['castanha']],
arroz:['Arroz','g',10,1.28,.025,[]],
arroz_int:['Arroz integral','g',10,1.24,.026,[]],
feijao:['Feijão','g',10,.76,.048,['feijao']],
grao:['Grão-de-bico cozido','g',10,1.64,.089,[]],
macarrao:['Macarrão cozido','g',10,1.57,.058,['gluten']],
batata:['Batata cozida','g',10,.52,.012,[]],
batata_doce:['Batata-doce cozida','g',10,.77,.006,['batata_doce']],
mandioca:['Mandioca cozida','g',10,1.25,.006,[]],
frango:['Peito de frango','g',10,1.59,.32,['frango']],
carne_moida:['Carne moída (patinho)','g',10,2.19,.359,['carne','vermelha']],
bife:['Bife (alcatra ou patinho)','g',10,2.1,.3,['carne','vermelha']],
tilapia:['Tilápia','g',10,1.28,.26,['peixe']],
atum:['Atum em água','g',10,1.16,.26,['peixe','atum']],
tofu:['Tofu','g',10,.8,.085,['soja','tofu']],
molho:['Molho de tomate','colheres de sopa',1,10,.3,[]],
azeite:['Azeite','colheres de sopa',.5,72,0,[]],
salada:['Salada e legumes','à vontade',0,40,2,[]],
cafe:['Café sem açúcar','à vontade',0,0,0,[]]};
// opções: [nome, objetivos, [[alimento, quantidade-base]]]
const MEALS={
cafe:{n:'Café da manhã',w:'Antes de sair de casa.',o:[
['Pão com ovos','pmg',[['pao_frances',2],['ovo',2],['leite_int',200]]],
['Misto quente','mg',[['pao_forma',2],['mucarela',2],['peito_peru',2],['leite_int',200]]],
['Pão integral com ovos e queijo','pm',[['pao_integral',2],['ovo',2],['queijo_branco',1],['cafe',1]]],
['Tapioca com ovo','pmg',[['tapioca',60],['ovo',2],['queijo_branco',1],['cafe',1]]],
['Cuscuz com ovos','pmg',[['cuscuz',150],['ovo',2],['manteiga',1],['leite_int',150]]],
['Iogurte com fruta e aveia','pm',[['iogurte',170],['mamao',150],['aveia',20]]],
['Vitamina reforçada','g',[['leite_int',300],['banana',1],['aveia',40],['pasta_amendoim',30]]],
['Pão com pasta de amendoim (vegano)','pmg',[['pao_integral',2],['pasta_amendoim',20],['banana',1],['bebida_veg',200]]],
['Tapioca com banana e castanhas (vegano)','pmg',[['tapioca',60],['banana',1],['castanhas',15],['bebida_veg',200]]],
['Cuscuz com tofu mexido (vegano)','pmg',[['cuscuz',150],['tofu',120],['azeite',.5],['cafe',1]]]]},
lanche:{n:'Lanche',w:'Prático pra levar na mochila.',o:[
['Fruta e castanhas','pmg',[['maca',1],['castanhas',20]]],
['Iogurte com banana','pmg',[['iogurte',170],['banana',1]]],
['Pão com pasta de amendoim','mg',[['pao_integral',2],['pasta_amendoim',30]]],
['Ovos cozidos e fruta','pm',[['ovo',2],['maca',1]]],
['Shake de whey','pmg',[['whey',30],['leite_desn',250],['banana',1]]],
['Sanduíche de frango','pmg',[['pao_integral',2],['frango',60],['salada',1]]],
['Shake vegetal','pmg',[['whey_veg',30],['bebida_veg',250],['banana',1]]],
['Banana com amendoim (vegano)','mg',[['banana',1],['amendoim',25]]],
['Shake hipercalórico caseiro','g',[['leite_int',300],['whey',30],['banana',1],['pasta_amendoim',30],['aveia',30]]]]},
principal:{n:'Refeição',w:'Monte o prato e complete com salada à vontade.',o:[
['Arroz, feijão e frango','pmg',[['arroz',200],['feijao',140],['frango',150],['salada',1],['azeite',.5]]],
['Arroz, feijão e carne','pmg',[['arroz',200],['feijao',140],['bife',150],['salada',1],['azeite',.5]]],
['Macarrão com carne moída','mg',[['macarrao',220],['carne_moida',150],['molho',3],['salada',1]]],
['Batata-doce com tilápia','pmg',[['batata_doce',250],['tilapia',180],['salada',1],['azeite',1]]],
['Arroz integral, feijão e ovos','pmg',[['arroz_int',180],['feijao',140],['ovo',3],['salada',1]]],
['Arroz, feijão e atum','pm',[['arroz',180],['feijao',140],['atum',120],['salada',1],['azeite',.5]]],
['Mandioca com carne','mg',[['mandioca',220],['bife',150],['salada',1]]],
['Arroz, grão-de-bico e tofu (vegano)','pmg',[['arroz',180],['grao',150],['tofu',150],['salada',1],['azeite',1]]],
['Batata-doce, feijão e tofu (vegano)','pmg',[['batata_doce',250],['feijao',140],['tofu',150],['salada',1],['azeite',1]]],
['Arroz, feijão e grão-de-bico (vegano)','pmg',[['arroz',180],['feijao',140],['grao',120],['salada',1],['azeite',1]]],
['Batata, feijão e frango','pm',[['batata',300],['feijao',140],['frango',150],['salada',1],['azeite',.5]]]]},
ceia:{n:'Ceia',w:'Antes de dormir.',o:[
['Iogurte com aveia','pmg',[['iogurte',170],['aveia',20]]],
['Leite com aveia','g',[['leite_int',300],['aveia',30]]],
['Ovos mexidos','pm',[['ovo',2]]],
['Queijo branco e fruta','pm',[['queijo_branco',2],['maca',1]]],
['Fruta com pasta de amendoim (vegano)','pmg',[['banana',1],['pasta_amendoim',15]]]]}};
const MEALPLAN={3:[['cafe',.3],['principal',.4,'Almoço'],['principal',.3,'Jantar']],4:[['cafe',.25],['principal',.35,'Almoço'],['lanche',.15,'Lanche da tarde'],['principal',.25,'Jantar']],5:[['cafe',.2],['lanche',.12,'Lanche da manhã'],['principal',.3,'Almoço'],['lanche',.15,'Lanche da tarde'],['principal',.23,'Jantar']],6:[['cafe',.18],['lanche',.1,'Lanche da manhã'],['principal',.27,'Almoço'],['lanche',.15,'Lanche da tarde'],['principal',.22,'Jantar'],['ceia',.08]]};
const DQ={
restr:[['vegetariano','Vegetariano'],['vegano','Vegano'],['lactose','Intolerância à lactose'],['gluten','Sem glúten (celíaco)']],
alerg:[['amendoim','Amendoim'],['castanha','Castanhas'],['ovo','Ovo'],['leite','Proteína do leite'],['peixe','Peixe e frutos do mar'],['soja','Soja']],
nao:[['ovo','Ovo'],['frango','Frango'],['vermelha','Carne vermelha'],['peixe','Peixe'],['atum','Atum'],['leiteb','Leite'],['iog','Iogurte'],['queijo','Queijo'],['amendoim','Pasta de amendoim'],['aveia','Aveia'],['banana','Banana'],['feijao','Feijão'],['batata_doce','Batata-doce'],['tofu','Tofu'],['whey','Whey']]};
const DKEY=()=>'ficha-dieta-'+(S.user?S.user.id:'local');
function dietPrefs(){const d=S.perfil.dieta&&typeof S.perfil.dieta==='object'?S.perfil.dieta:LSget(DKEY(),null);return d&&d.done?d:null}
function blocked(p){const b=new Set();const r=p.restr||[],a=p.alerg||[],n=p.nao||[];
if(r.includes('vegetariano')||r.includes('vegano'))['carne','frango','peixe'].forEach(x=>b.add(x));
if(r.includes('vegano'))['ovo','leite'].forEach(x=>b.add(x));
if(r.includes('gluten'))b.add('gluten');a.forEach(x=>b.add(x));n.forEach(x=>b.add(x));return b}
function subFood(id,p,obj){const r=p.restr||[],a=p.alerg||[];
if(r.includes('lactose')&&!a.includes('leite')&&!r.includes('vegano')){if(id==='leite_int'||id==='leite_desn')return'leite_zl';if(id==='iogurte')return'iogurte_zl'}
if(id==='whey'&&(r.includes('vegano')||a.includes('leite')))return'whey_veg';
if((r.includes('vegano')||a.includes('leite'))&&(id==='leite_int'||id==='leite_desn'))return'bebida_veg';
if(obj==='perder'){if(id==='leite_int')return'leite_desn';if(id==='pao_forma'||id==='pao_frances')return'pao_integral'}
if(obj==='ganhar'&&id==='leite_desn')return'leite_int';return id}
const roundStep=(q,st)=>st?Math.max(st,Math.round(q/st)*st):q;
const fmtQ=(q,u)=>{const v=(Math.round(q*10)/10).toLocaleString('pt-BR');if(u==='à vontade')return'à vontade';if(u==='g'||u==='ml')return v+' '+u;return v+' '+(q<=1&&u==='fatias'?'fatia':q<=1&&u==='colheres de sopa'?'colher de sopa':q<=1&&u==='colheres de chá'?'colher de chá':u)};
function buildOption(opt,p,obj,target){
const bl=blocked(p);let items=opt[2].map(([id,q])=>[subFood(id,p,obj),q]);
if(items.some(([id])=>F[id][5].some(t=>bl.has(t))))return null;
const base=items.reduce((s,[id,q])=>s+F[id][3]*q,0),fixed=items.filter(([id])=>!F[id][2]).reduce((s,[id,q])=>s+F[id][3]*q,0);
const f=Math.min(2.4,Math.max(.5,(target-fixed)/Math.max(1,base-fixed)));
items=items.map(([id,q])=>{const st=F[id][2];return[id,st?roundStep(q*f,st):q]});
const kcal=items.reduce((s,[id,q])=>s+F[id][3]*q,0),prot=items.reduce((s,[id,q])=>s+F[id][4]*q,0);
const name=items.some(x=>x[0]==='whey_veg')&&/whey/i.test(opt[0])?'Shake de proteína vegetal':opt[0];
return{name,items,kcal,prot}}
function renderDieta(){
const mt=metas(),p=dietPrefs(),box=$('dietQ');
const title={ganhar:'Dieta pra ganhar peso',manter:'Dieta pra manter o peso',perder:'Dieta pra perder gordura'}[mt.obj];$('dietTitle').textContent=title;
if(!p){$('dietBody').hidden=true;box.hidden=false;renderDietQ(null);$('dietIntro').textContent='Antes de montar sua dieta, me conta um pouco do que você come.';$('dietFigs').innerHTML='';$('dietEdit').hidden=true;return}
box.hidden=true;$('dietBody').hidden=false;$('dietEdit').hidden=false;
const kcal=mt.ok?mt.kcal:3200,prot=mt.ok?mt.prot:110,rt=rateOf(mt.obj,mt.peso),og=mt.obj[0];
const tags=[...(p.restr||[]).filter(x=>!(x==='vegetariano'&&(p.restr||[]).includes('vegano'))).map(x=>DQ.restr.find(y=>y[0]===x)[1]),...(p.alerg||[]).map(x=>'alergia a '+DQ.alerg.find(y=>y[0]===x)[1].toLowerCase()),...(p.nao||[]).length?['sem '+(p.nao||[]).map(x=>DQ.nao.find(y=>y[0]===x)[1].toLowerCase()).join(', ')]:[]];
$('dietIntro').textContent=(mt.ok?'Calculada pelo seu perfil':'Preencha o perfil pra calcular suas calorias; até lá, uso valores padrão')+` · ${p.ref} refeições por dia`+(tags.length?' · '+tags.join(' · '):'')+'. As quantidades já estão ajustadas pra bater a sua meta.';
$('dietFigs').innerHTML=`<div class="fg"><strong>${fmtInt(kcal)} kcal</strong><span>meta por dia${mt.ok?'':' (padrão)'}</span></div><div class="fg"><strong>${prot} g</strong><span>proteína por dia</span></div><div class="fg"><strong>${mt.ok?fmtInt(mt.tdee)+' kcal':'—'}</strong><span>gasto estimado por dia</span></div><div class="fg"><strong>${rt[3]}</strong><span>ritmo esperado por semana</span></div>`;
const L='ABCDEFGHI',shop=new Map();
$('meals').innerHTML=(MEALPLAN[p.ref]||MEALPLAN[5]).map(([k,share,label],mi)=>{const m=MEALS[k],tgt=Math.round(kcal*share/10)*10;
const seen=new Set();const opts=m.o.filter(o=>o[1].includes(og)).map(o=>buildOption(o,p,mt.obj,tgt)).filter(o=>{if(!o)return false;const k=o.items.map(x=>x[0]).sort().join();if(seen.has(k))return false;seen.add(k);return true}).slice(0,4);
opts.forEach(o=>o.items.forEach(([id])=>{if(F[id][2])shop.set(F[id][0],1)}));
const sel=Math.min(+(LSget('ficha-optsel',{})||{})[mi]||0,Math.max(0,opts.length-1));S.mealOpts=S.mealOpts||{};S.mealOpts[mi]=opts.map(o=>({kcal:o.kcal,prot:o.prot}));
const tabs=opts.length>1?`<div class="otabs" role="tablist">${opts.map((o,i)=>`<button type="button" role="tab" class="otab${i===sel?' on':''}" data-otab="${mi}:${i}" aria-selected="${i===sel}"><b>${L[i]}</b>${esc(o.name.length>22?o.name.slice(0,21)+'…':o.name)}</button>`).join('')}</div>`:'';
const body=opts.length?opts.map((o,i)=>`<div class="opt" data-oi="${i}"><h4>Opção ${L[i]}: ${esc(o.name)}</h4><ul class="fl">${o.items.map(([id,q])=>`<li>${esc(F[id][0])}<small>${esc(fmtQ(q,F[id][1]))}${F[id][6]&&F[id][1]!=='g'&&F[id][2]?' ('+fmtInt(q*F[id][6])+' g)':''}</small><b>${F[id][3]?fmtInt(F[id][3]*q)+' kcal':''}</b></li>`).join('')}</ul><div class="tot"><span>${fmtInt(o.kcal)} kcal</span><span>${Math.round(o.prot)} g proteína</span></div></div>`).join(''):'<p class="msg">Nenhuma opção desta refeição combina com as suas restrições. Toque em "Editar preferências" pra revisar.</p>';
return `<div class="meal" data-mi="${mi}"><div class="mh"><h3>${label||m.n}</h3><span>meta: ~${fmtInt(tgt)} kcal</span><button type="button" class="mchk" data-mchk="${mi}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>Feita</button><p>${m.w}</p></div>${tabs}<div class="opts" data-sel="${sel}">${body}</div></div>`}).join('');
const bl=blocked(p);
$('mist').innerHTML=MI2.filter(r=>!r[4].some(t=>bl.has(t))).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} g</td></tr>`).join('');
$('carb').innerHTML=CA.filter((r,i)=>!(bl.has('gluten')&&/Macarrão|Pão/.test(r[0]))).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} g</td></tr>`).join('');
renderAgua();renderMealChecks();initOptCarousels();
$('shopList').innerHTML=[...shop.keys()].sort().map(x=>`<li>${esc(x)}</li>`).join('');
}
const MI2=[['Peito de frango grelhado','150 g',240,48,['frango']],['Coxa ou sobrecoxa sem pele','150 g',300,39,['frango']],['Carne moída (patinho)','150 g',330,53,['carne','vermelha']],['Bife (acém, alcatra)','150 g',320,42,['carne','vermelha']],['Tilápia ou outro peixe','150 g',190,39,['peixe']],['Ovos','4 unid.',290,25,['ovo']],['Atum em lata (em água)','1 lata (120 g)',140,30,['peixe','atum']],['Tofu','200 g',160,17,['soja','tofu']],['Grão-de-bico ou lentilha cozidos','200 g',330,18,[]]];
function renderDietQ(p){const cur=p||{restr:[],alerg:[],nao:[],ref:5};
const grp=(k,title,hint)=>`<fieldset class="dq"><legend>${title}</legend>${hint?`<p class="msg">${hint}</p>`:''}<div class="chips">${DQ[k].map(([v,l])=>`<button type="button" class="chip" data-dq="${k}" data-v="${v}" aria-pressed="${(cur[k]||[]).includes(v)}">${l}</button>`).join('')}</div></fieldset>`;
$('dietQ').innerHTML=`<div class="dqcard"><h3>Antes de montar sua dieta</h3><p class="msg">Marque o que vale pra você. Se nada valer, é só deixar em branco e salvar.</p>${grp('restr','Restrições')}${grp('alerg','Alergias','As opções com esses alimentos somem da sua dieta.')}${grp('nao','Não gosto de comer')}<fieldset class="dq"><legend>Quantas refeições você faz por dia?</legend><div class="chips">${[3,4,5,6].map(n=>`<button type="button" class="chip" data-ref="${n}" aria-pressed="${cur.ref===n}">${n} refeições</button>`).join('')}</div></fieldset><div class="obrow"><button type="button" class="btn pri" id="dqSave">Montar minha dieta</button>${p?'<button type="button" class="btn" id="dqCancel">Cancelar</button>':''}<span class="msg" id="dqMsg" role="status"></span></div></div>`}
$('dietQ').addEventListener('click',async e=>{const c=e.target.closest('[data-dq]');if(c){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');
if(c.dataset.v==='vegano'&&c.getAttribute('aria-pressed')==='true'){const v=$('dietQ').querySelector('[data-dq=restr][data-v=vegetariano]');v.setAttribute('aria-pressed','true')}return}
const r=e.target.closest('[data-ref]');if(r){$('dietQ').querySelectorAll('[data-ref]').forEach(x=>x.setAttribute('aria-pressed',String(x===r)));return}
if(e.target.closest('#dqCancel')){renderDieta();return}
if(e.target.closest('#dqSave')){const g=k=>[...$('dietQ').querySelectorAll(`[data-dq=${k}][aria-pressed=true]`)].map(x=>x.dataset.v);
const rb=$('dietQ').querySelector('[data-ref][aria-pressed=true]');const d={done:true,restr:g('restr'),alerg:g('alerg'),nao:g('nao'),ref:rb?+rb.dataset.ref:5};
$('dqMsg').textContent='Salvando…';LSset(DKEY(),d);
try{await S.store.savePerfil({dieta:d});S.perfil.dieta=d}catch(err){S.perfil.dieta=d}
renderDieta();window.scrollTo(0,0)}});
$('dietEdit').addEventListener('click',()=>{$('dietBody').hidden=true;$('dietQ').hidden=false;renderDietQ(dietPrefs());$('dietEdit').hidden=true});


/* ---------- assistente (chat) ---------- */
const OB={step:0,a:{}};
const obNeeded=()=>{const p=S.perfil,aj=p.ajustes&&typeof p.ajustes==='object'?p.ajustes:{};if(aj.ob)return false;if(p.sexo&&+p.idade&&+p.altura_cm)return false;if(validPlan(p.plano)||S.regs.length||S.peso.length)return false;return true};
const imcTxt=v=>v<18.5?'abaixo do peso':v<25?'peso normal':v<30?'sobrepeso':'obesidade';
const OBSTEPS=[
{k:'sexo',q:a=>`Oi${a.nome?', '+esc(a.nome.split(' ')[0]):''}! Eu vou montar um treino e uma meta de calorias pensados pra você. São só algumas perguntas rápidas.<br><br>Primeiro: qual é o seu sexo? (Isso muda o cálculo do seu gasto de energia.)`,t:'chips',o:[['m','Masculino'],['f','Feminino']]},
{k:'idade',q:()=>'Quantos anos você tem?',t:'num',ph:'Ex.: 25',unit:'anos',min:12,max:90,int:true},
{k:'altura',q:()=>'Qual a sua altura?',t:'num',ph:'Ex.: 175',unit:'cm',min:120,max:230,int:true},
{k:'peso',q:()=>'E o seu peso hoje?',t:'num',ph:'Ex.: 70,5',unit:'kg',min:30,max:300},
{k:'objetivo',q:a=>{const v=a.peso/((a.altura/100)**2);const sug=v>=25?'Pelo seu IMC, perder gordura costuma ser o melhor começo, mas a escolha é sua.':v<18.5?'Pelo seu IMC, ganhar massa costuma ser o melhor caminho, mas a escolha é sua.':'Seu peso está numa faixa saudável, então qualquer um dos três funciona.';return `Seu IMC é <b>${v.toLocaleString('pt-BR',{maximumFractionDigits:1})}</b> (${imcTxt(v)}). ${sug}<br><br>Qual é a sua meta?`},t:'chips',o:[['perder','Perder gordura'],['ganhar','Ganhar massa muscular'],['manter','Manter o peso e ficar mais forte']]},
{k:'nivel',q:()=>'Há quanto tempo você treina musculação?',t:'chips',o:[['ini','Nunca treinei ou menos de 6 meses'],['int','De 6 meses a 2 anos'],['ava','Mais de 2 anos']]},
{k:'foco',q:()=>'Qual é a ênfase do seu treino?',t:'chips',o:[['hipertrofia','Músculo (hipertrofia)'],['forca','Força (cargas pesadas)'],['atleta','Atleta: pratico um esporte']]},
{k:'dias',q:()=>'Quantos dias por semana você consegue treinar, de verdade?',t:'chips',o:[['2','2 dias'],['3','3 dias'],['4','4 dias'],['5','5 dias'],['6','6 dias']]},
{k:'tempo',q:()=>'Quanto tempo você tem por treino?',t:'chips',o:[['30','30 min'],['45','45 min'],['60','1 hora'],['90','1h30']]},
{k:'local',q:()=>'Onde você vai treinar?',t:'chips',o:[['academia','Na academia'],['casa','Em casa, com halteres']]},
{k:'limites',q:()=>'Tem alguma dor ou limitação? Pode marcar mais de uma, ou "Nenhuma".',t:'multi',o:[['joelho','Joelho'],['lombar','Lombar (costas)'],['ombro','Ombro']]}];
function obBubble(html,me){const d=document.createElement('div');d.className='msgb'+(me?' me':'');d.innerHTML=html;$('obChat').appendChild(d);const ch=$('obChat');ch.scrollTop=ch.scrollHeight;requestAnimationFrame(()=>{ch.scrollTop=ch.scrollHeight})}
function obAsk(){const st=OBSTEPS[OB.step],box=$('obInput');if(!st){obFinish();return}
const typing=document.createElement('div');typing.className='msgb typing';typing.innerHTML='<i></i><i></i><i></i>';$('obChat').appendChild(typing);$('obChat').scrollTop=$('obChat').scrollHeight;box.innerHTML='';
setTimeout(()=>{typing.remove();obBubble(st.q(OB.a));
if(st.t==='chips')box.innerHTML=`<div class="chips">${st.o.map(([v,l])=>`<button type="button" class="chip" data-v="${v}">${l}</button>`).join('')}</div>`;
else if(st.t==='multi')box.innerHTML=`<div class="chips">${st.o.map(([v,l])=>`<button type="button" class="chip" data-m="${v}" aria-pressed="false">${l}</button>`).join('')}</div><div class="obrow"><button type="button" class="btn" data-none="1">Nenhuma</button><button type="button" class="btn pri" data-ok="1">Continuar</button></div>`;
else{box.innerHTML=`<form class="obrow" id="obForm"><label class="obnum"><input id="obVal" inputmode="${st.int?'numeric':'decimal'}" placeholder="${st.ph}" aria-label="${st.unit}" autocomplete="off"><span>${st.unit}</span></label><button class="btn pri" type="submit">Enviar</button></form><p class="msg" id="obErr" role="status"></p>`;setTimeout(()=>{const i=$('obVal');if(i)i.focus()},50)}},450)}
function obAnswer(v,label){const st=OBSTEPS[OB.step];OB.a[st.k]=v;obBubble(esc(label),true);OB.step++;obAsk()}
$('obInput').addEventListener('click',e=>{const st=OBSTEPS[OB.step];if(!st)return;
const c=e.target.closest('[data-v]');if(c){obAnswer(st.k==='dias'||st.k==='tempo'?+c.dataset.v:c.dataset.v,c.textContent);return}
const m=e.target.closest('[data-m]');if(m){m.setAttribute('aria-pressed',m.getAttribute('aria-pressed')==='true'?'false':'true');return}
if(e.target.closest('[data-none]')){obAnswer([],'Nenhuma');return}
if(e.target.closest('[data-ok]')){const sel=[...$('obInput').querySelectorAll('[data-m][aria-pressed=true]')];obAnswer(sel.map(x=>x.dataset.m),sel.length?sel.map(x=>x.textContent).join(', '):'Nenhuma')}});
$('obInput').addEventListener('submit',e=>{e.preventDefault();const st=OBSTEPS[OB.step],v=st.int?parseInt($('obVal').value):num($('obVal').value);
if(!(v>=st.min&&v<=st.max)){$('obErr').textContent=`Digite um valor entre ${st.min} e ${st.max} ${st.unit}.`;return}
obAnswer(v,String(v).replace('.',',')+' '+st.unit)});
async function obFinish(){const a=OB.a,box=$('obInput');box.innerHTML='';
const plan=generatePlan(a);const aj0=ajustes(),aj=Object.assign({},aj0,{ob:'feito',local:a.local||'academia',limites:a.limites||[],nivel:a.nivel,tempo:a.tempo,foco:a.foco,modo:'',leveAte:null,cardio:a.objetivo==='perder'?Math.max(150,+aj0.cardio||0):(S.perfil.objetivo==='perder'?0:+aj0.cardio||0)});LSset(AJKEY(),aj);
const perfil={sexo:a.sexo,idade:a.idade,altura_cm:a.altura,peso_kg:a.peso,objetivo:a.objetivo,plano:plan,ajustes:aj};
if(a.nome&&!S.perfil.nome)perfil.nome=a.nome;
const old=Object.assign({},S.perfil);Object.assign(S.perfil,perfil);S.plan=plan;const mt=metas();
const dias=plan.map((d,i)=>d.rest?null:`<li><b>${WD[i]}</b> · ${esc(d.n)} <span>(${d.ex.length} exercícios)</span></li>`).filter(Boolean).join('');
const imc=a.peso/((a.altura/100)**2);
let aviso='';if(imc>=30||a.idade>=60||(a.limites||[]).length)aviso='<br><br><b>Importante:</b> '+(imc>=30?'como seu IMC está na faixa de obesidade, troquei exercícios de impacto por máquinas e incluí cardio leve. ':'')+((a.limites||[]).length?'Troquei os exercícios que costumam forçar '+a.limites.map(x=>({joelho:'o joelho',lombar:'a lombar',ombro:'o ombro'}[x])).join(' e ')+'. ':'')+'Vale passar por uma avaliação médica antes de começar e parar qualquer exercício que cause dor.';
const[vlo,vhi]=volTarget(a.nivel);
obBubble(`Pronto! Montei seu plano:<ul class="obplan">${dias}</ul>Cada músculo é treinado pelo menos 2 vezes por semana, com ${vlo} a ${vhi} séries semanais (a faixa pro nível ${NIVEIS[a.nivel].toLowerCase()}), e cada treino cabe em uns ${a.tempo} min.${a.nivel==='ini'?' Como você está começando, escolhi exercícios mais fáceis de aprender (máquinas e halteres).':a.nivel==='ava'?' Como você já tem experiência, incluí exercícios livres que exigem mais técnica.':''}<br><br>Sua meta é de <b>${fmtInt(mt.kcal)} kcal</b> e <b>${mt.prot} g de proteína</b> por dia (${({perder:'déficit pra perder gordura',ganhar:'superávit pra ganhar massa',manter:'pra manter o peso'})[a.objetivo]}).${aviso}<br><br>Você pode mudar qualquer exercício depois em <b>Treino → Editar treino</b>.`);
box.innerHTML='<p class="msg">Salvando seu plano…</p>';
try{await S.store.savePerfil(perfil);
if(!S.peso.length){try{const p=await S.store.addPeso({data:today(),kg:a.peso});S.peso.push(p)}catch(e){}}
LSset('ficha-ob-respostas',a);S.day=pickDay();
box.innerHTML='<div class="obrow"><button type="button" class="btn pri big2" id="obGo">Ver meu treino</button></div>';
$('obGo').addEventListener('click',()=>{document.body.classList.remove('onboarding');renderAll();location.hash='#hoje';window.scrollTo(0,0);afterReady()})}
catch(err){S.perfil=old;box.innerHTML='<p class="msg">Não deu pra salvar. Confira a internet.</p><div class="obrow"><button type="button" class="btn pri" id="obRetry">Tentar de novo</button></div>';$('obRetry').addEventListener('click',obFinish)}}
function startOnboarding(){document.body.classList.add('onboarding');$('obChat').innerHTML='';
OB.step=0;OB.a={nome:S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||''};window.scrollTo(0,0);obAsk()}
$('obSkip').addEventListener('click',()=>{document.body.classList.remove('onboarding');LSset('ficha-ob-pulou',true);saveAjustes({ob:'pulou'}).catch(()=>{});renderAll();afterReady()});
$('obRedo').addEventListener('click',()=>startOnboarding());

/* ---------- compartilhar treino ---------- */
const b64u={enc:s=>{const b=new TextEncoder().encode(s);let bin='';b.forEach(x=>bin+=String.fromCharCode(x));return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
dec:s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const bin=atob(s);return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))}};
function shareLink(){const compact=S.plan.map(d=>d.rest?0:[d.n,d.p,d.ex.map(e=>e.n?[e.id,e.s,e.n]:[e.id,e.s])]);
const nome=(S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||'').split(' ')[0].slice(0,20);
return location.origin+location.pathname+'?t='+b64u.enc(JSON.stringify({v:1,de:nome,p:compact}))}
function readShared(raw){try{if(!raw||raw.length>8000)return null;const o=JSON.parse(b64u.dec(raw));if(!o||!Array.isArray(o.p)||o.p.length!==7)return null;
const plan=validPlan(o.p.map(d=>!Array.isArray(d)?{rest:true}:{n:d[0],p:d[1],f:'',ex:(Array.isArray(d[2])?d[2]:[]).map(e=>Array.isArray(e)?{id:String(e[0]),s:String(e[1]||''),n:e[2]}:null).filter(Boolean)}));
if(!plan||!trainDays(plan))return null;return{de:typeof o.de==='string'?o.de.slice(0,20):'',plan}}catch(e){return null}}
{const u=new URL(location.href),t=u.searchParams.get('t');if(t){LSset('ficha-compartilhado',t);u.searchParams.delete('t');history.replaceState(null,'',u.pathname+u.search+u.hash)}}
function checkShared(){if(document.body.classList.contains('onboarding')||document.body.classList.contains('authing'))return;
const raw=LSget('ficha-compartilhado',null);if(!raw)return;const sh=readShared(raw);if(!sh){LSset('ficha-compartilhado',null);return}
const m=$('shareModal');const dias=sh.plan.map((d,i)=>d.rest?null:`<li><span class="sdot" style="background:${PL[d.p][0]}"></span><b>${WD[i]}</b> · ${esc(d.n)} <span>(${d.ex.length} exercícios)</span></li>`).filter(Boolean).join('');
$('smTitle').textContent=sh.de?`${sh.de} compartilhou um treino com você`:'Treino compartilhado com você';
$('smBody').innerHTML=`<ul class="smdays">${dias}</ul><p class="msg">Se você usar este treino, ele substitui o seu treino atual. Seus registros de carga e de peso continuam salvos.</p>`;
m.hidden=false;$('smUse').focus()}
$('smUse').addEventListener('click',async()=>{if($('smUse').dataset.mode==='grupo'){const c=LSget('ficha-convite',null);$('smUse').disabled=true;$('smMsg').textContent='Entrando…';try{await joinGroup(c);LSset('ficha-convite',null);$('shareModal').hidden=true;$('smUse').dataset.mode='';$('smUse').textContent='Usar este treino';G.cur=null;await loadGroups();location.hash='#grupos';toast('Você entrou no grupo.')}catch(err){$('smMsg').textContent=gErr(err)}$('smUse').disabled=false;return}
const sh=readShared(LSget('ficha-compartilhado',null));if(!sh){$('shareModal').hidden=true;return}
$('smUse').disabled=true;$('smMsg').textContent='Salvando…';
try{await S.store.savePerfil({plano:sh.plan});S.perfil.plano=sh.plan;S.plan=sh.plan;LSset('ficha-compartilhado',null);$('shareModal').hidden=true;S.day=pickDay();renderAll();toast('Treino adicionado à sua ficha.')}
catch(e){$('smMsg').textContent='Não deu pra salvar. Confira a internet e tente de novo.'}$('smUse').disabled=false});
$('smNo').addEventListener('click',()=>{if($('smUse').dataset.mode==='grupo'){LSset('ficha-convite',null);$('smUse').dataset.mode='';$('smUse').textContent='Usar este treino';$('shareModal').hidden=true;return}LSset('ficha-compartilhado',null);$('shareModal').hidden=true;checkInvite()});
$('shareBtn').addEventListener('click',()=>{const p=$('sharePanel');if(!p.hidden){p.hidden=true;return}const link=shareLink();$('shareUrl').value=link;
const txt='Olha o meu treino no Overload: '+link;$('shareWa').href='https://wa.me/?text='+encodeURIComponent(txt);$('shareNative').hidden=!navigator.share;$('shareMsg').textContent='';p.hidden=false});
$('shareCopy').addEventListener('click',async()=>{const v=$('shareUrl').value;try{await navigator.clipboard.writeText(v);$('shareMsg').textContent='Link copiado.'}catch(e){$('shareUrl').select();$('shareMsg').textContent='Selecione o link e copie.'}});
$('shareNative').addEventListener('click',async()=>{try{await navigator.share({title:'Meu treino',text:'Olha o meu treino no Overload',url:$('shareUrl').value})}catch(e){}});
$('shareClose').addEventListener('click',()=>{$('sharePanel').hidden=true});

/* ---------- modo treino (tela cheia) ---------- */
let WL=null;
async function wakeOn(){try{if('wakeLock' in navigator&&document.visibilityState==='visible')WL=await navigator.wakeLock.request('screen')}catch(e){WL=null}}
function wakeOff(){try{WL&&WL.release()}catch(e){}WL=null}
document.addEventListener('visibilitychange',()=>{if(S.focus!=null&&document.visibilityState==='visible')wakeOn()});
let lastFocus=null;function applyFocus(){const on=S.focus!=null&&!S.editing&&!S.plan[S.day].rest;document.body.classList.toggle('focusing',on);if(!on){lastFocus=null;return}
const d=S.plan[S.day],n=d.ex.length;if(S.focus>=n)S.focus=n-1;
[...rows.children].forEach((c,i)=>c.classList.toggle('cur',i===S.focus));
if(lastFocus!==S.focus&&!RM()){const c=rows.children[S.focus];if(c){c.classList.remove('fin-r','fin-l');void c.offsetWidth;c.classList.add(lastFocus!=null&&S.focus<lastFocus?'fin-l':'fin-r')}}lastFocus=S.focus;
const done=d.ex.filter(it=>todayRegs(it.id).length).length;
$('fcStep').textContent=`Exercício ${S.focus+1} de ${n}`;$('fcName').textContent='Treino '+d.n;
$('fcBar').style.width=(done/n*100)+'%';$('fcPrev').disabled=S.focus===0;$('fcNext').textContent=S.focus===n-1?'Concluir':'Próximo';}
function enterFocus(i){const d=S.plan[S.day];if(d.rest)return;
if(i==null){i=d.ex.findIndex(it=>!todayRegs(it.id).length);if(i<0)i=0}
S.focus=i;renderTreino();window.scrollTo(0,0);wakeOn()}
function exitFocus(){S.focus=null;document.body.classList.remove('focusing');wakeOff();renderTreino()}
function focusNext(){const d=S.plan[S.day];if(S.focus==null)return;
let j=-1;for(let k=1;k<=d.ex.length;k++){const x=(S.focus+k)%d.ex.length;if(!todayRegs(d.ex[x].id).length){j=x;break}}
if(j<0){exitFocus();return}S.focus=j;applyFocus();window.scrollTo(0,0)}
$('focusBtn').addEventListener('click',()=>enterFocus());
// arrastar pro lado no modo treino troca de exercício
{let sx=0,sy=0,st=0,ok=false;rows.addEventListener('touchstart',e=>{if(S.focus==null||e.touches.length!==1)return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();ok=!e.target.closest('input,button,.qp,.vars,.sets')},{passive:true});
rows.addEventListener('touchend',e=>{if(!ok||S.focus==null)return;ok=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6&&Date.now()-st<600){if(dx<0){const n=S.plan[S.day].ex.length;if(S.focus<n-1){S.focus++;applyFocus();window.scrollTo(0,0)}}else if(S.focus>0){S.focus--;applyFocus();window.scrollTo(0,0)}}},{passive:true})}
$('fcExit').addEventListener('click',exitFocus);
$('fcPrev').addEventListener('click',()=>{if(S.focus>0){S.focus--;applyFocus();window.scrollTo(0,0)}});
$('fcNext').addEventListener('click',()=>{const n=S.plan[S.day].ex.length;if(S.focus>=n-1){exitFocus();return}S.focus++;applyFocus();window.scrollTo(0,0)});
document.addEventListener('keydown',e=>{if(S.focus==null)return;if(e.key==='Escape')exitFocus();else if(e.key==='ArrowRight'&&!/INPUT/.test(document.activeElement.tagName))$('fcNext').click();else if(e.key==='ArrowLeft'&&!/INPUT/.test(document.activeElement.tagName))$('fcPrev').click()});

/* ---------- histórico por dia ---------- */
let selDay=null;
function renderDayDetail(){const box=$('dayDetail');if(!box)return;const days=[...new Set(S.regs.map(r=>r.data))].sort();
const k=selDay||days[days.length-1];if(!k){box.innerHTML='<p class="msg">Toque num dia do calendário pra ver o que você fez nele.</p>';return}
const rs=sortedRegs().filter(r=>r.data===k),ps=S.peso.filter(p=>p.data===k),dt=new Date(k+'T12:00:00');
const vol=rs.reduce((a,r)=>a+r.kg*(r.reps||[]).reduce((x,y)=>x+y,0),0),ser=rs.reduce((a,r)=>a+(r.reps||[]).length,0);
const t=dt.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
box.innerHTML=`<div class="ddh"><h4>${esc(t.charAt(0).toUpperCase()+t.slice(1))}</h4>${rs.length?`<span>${rs.length} ${rs.length===1?'exercício':'exercícios'} · ${ser} séries · ${fmtInt(vol)} kg de volume</span>`:''}</div>
${rs.length?`<ul class="ddl">${rs.map(r=>`<li><b>${esc(r.nome)}</b><span>${r.ex==='cardio'?esc((r.reps||[])[0]||0)+' min':esc(kgf(r.kg))+' × '+esc((r.reps||[]).join(', '))}</span></li>`).join('')}</ul>`:'<p class="msg">Nenhum treino registrado neste dia.</p>'}
${ps.length?`<p class="msg">Pesagem: <b>${esc(kgf(ps[ps.length-1].kg))}</b></p>`:''}`;
$('cal').querySelectorAll('.cd').forEach(b=>b.classList.toggle('sel',b.dataset.day===k))}
$('cal').addEventListener('click',e=>{const b=e.target.closest('.cd');if(!b||b.disabled)return;selDay=b.dataset.day;renderDayDetail()});

/* ---------- grupos ---------- */
const G={list:[],cur:null,members:[],err:'',loaded:false};
const CODE_ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>CODE_ABC[b%CODE_ABC.length]).join('');
const myName=()=>((S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||(S.user&&S.user.email||'Atleta').split('@')[0]).split(' ')[0]).slice(0,30);
const gErr=e=>{const m=String(e&&(e.message||e.code)||'');if(/relation|does not exist|42P01|schema cache|PGRST20/i.test(m))return'Os grupos ainda não foram ativados no banco de dados (falta rodar o SQL dos grupos).';if(/codigo invalido/i.test(m))return'Código não encontrado. Confira as letras e números.';if(isNetErr(e))return'Sem conexão com a internet.';return'Não deu certo agora. Tente de novo.'};
function myStats(){const days=new Set(S.regs.map(r=>r.data)),mon=iso(monday(new Date())),goal=trainDays(S.plan),lim=new Date();lim.setDate(lim.getDate()-30);
return{semana:mon,dias_semana:[...days].filter(x=>x>=mon).length,meta_semana:goal,sequencia:weeksStreak(goal,days),treinos_mes:[...days].filter(x=>x>=iso(lim)).length,atualizado_em:new Date().toISOString()}}
let syncT=0;
function syncStats(){if(!S.store||S.store.kind!=='remote'||!G.list.length)return;clearTimeout(syncT);syncT=setTimeout(async()=>{try{await sb.from('membros').update(Object.assign(myStats(),{nome:myName()})).eq('user_id',S.user.id);if(G.cur)await loadMembers()}catch(e){}},800)}
async function loadGroups(){if(!S.store||S.store.kind!=='remote'){G.loaded=true;renderGrupos();return}
try{const{data,error}=await sb.from('membros').select('grupo_id,grupos(id,nome,codigo,dono)').eq('user_id',S.user.id);if(error)throw error;
G.list=(data||[]).map(r=>r.grupos).filter(Boolean);G.err='';const keep=G.cur&&G.list.find(g=>g.id===G.cur.id);G.cur=keep||G.list[0]||null;
if(G.list.length){await sb.from('membros').update(Object.assign(myStats(),{nome:myName()})).eq('user_id',S.user.id);if(okFoto(S.perfil.foto)){try{await sb.from('membros').update({foto:S.perfil.foto}).eq('user_id',S.user.id)}catch(e){}}}
if(G.cur)await loadMembers()}catch(e){G.err=gErr(e)}G.loaded=true;renderGrupos();renderHoje()}
async function loadMembers(){const{data,error}=await sb.from('membros').select('*').eq('grupo_id',G.cur.id);if(error)throw error;
const mon=iso(monday(new Date()));G.members=(data||[]).map(m=>Object.assign({},m,{dias_semana:m.semana===mon?m.dias_semana:0})).sort((a,b)=>b.dias_semana-a.dias_semana||b.sequencia-a.sequencia||b.treinos_mes-a.treinos_mes||String(a.nome).localeCompare(String(b.nome)))}
function rankHTML(list,limit){return `<ol class="rank">${list.slice(0,limit||99).map((m,i)=>{const me=S.user&&m.user_id===S.user.id,pct=m.meta_semana?Math.min(100,m.dias_semana/m.meta_semana*100):0;
return `<li class="${me?'me':''}"><span class="pos">${i+1}</span><span class="ravatar">${avatarHTML(m.foto,m.nome)}</span><div class="rk"><div class="rkt"><b>${esc(m.nome)}${me?' (você)':''}</b><span>${m.dias_semana} de ${m.meta_semana||'—'} nesta semana</span></div><div class="hjbar"><i style="width:${pct}%"></i></div><small>${m.sequencia} ${m.sequencia===1?'semana seguida':'semanas seguidas'} · ${m.treinos_mes} treinos em 30 dias</small></div></li>`}).join('')}</ol>`}
function renderGrupos(){const box=$('grBody');if(!box)return;
if(!S.store||S.store.kind!=='remote'){box.innerHTML='<p class="pfres">Grupos precisam de uma conta, porque o ranking é compartilhado com os seus amigos. Crie uma conta no Perfil pra usar.</p>';return}
if(!G.loaded){box.innerHTML='<p class="msg">Carregando…</p>';return}
const join=`<div class="grcards"><form class="grc" id="grCreate"><h3>Criar um grupo</h3><p class="msg">Você vira o dono e recebe um código pra convidar os amigos.</p><label>Nome do grupo<input id="grName" maxlength="40" placeholder="Ex.: Galera da academia" required></label><button class="btn pri" type="submit">Criar grupo</button></form><form class="grc" id="grJoin"><h3>Entrar com código</h3><p class="msg">Peça o código de 6 letras pra quem criou o grupo.</p><label>Código<input id="grCode" maxlength="6" placeholder="Ex.: K7M2QX" autocapitalize="characters" required></label><button class="btn" type="submit">Entrar</button></form></div><p class="msg" id="grMsg" role="status">${esc(G.err)}</p>`;
if(!G.list.length){box.innerHTML=`<p class="focus">Entre num grupo com seus amigos e acompanhem quem está treinando mais. O ranking é de <b>frequência</b> (dias treinados), nunca de carga, e ninguém vê seus pesos nem suas cargas.</p>`+join;return}
const g=G.cur,link=location.origin+location.pathname+'?g='+encodeURIComponent(g.codigo),owner=S.user&&g.dono===S.user.id;
box.innerHTML=`${G.list.length>1?`<label class="sel">Grupo<select id="grSel">${G.list.map(x=>`<option value="${esc(x.id)}"${x.id===g.id?' selected':''}>${esc(x.nome)}</option>`).join('')}</select></label>`:''}
<div class="grhead"><div><h3>${esc(g.nome)}</h3><span class="msg">${G.members.length} ${G.members.length===1?'pessoa':'pessoas'} · ranking desta semana</span></div><div class="grcode"><span>Código</span><b>${esc(g.codigo)}</b></div></div>
${rankHTML(G.members)}
<div class="sharep"><b>Convide seus amigos</b><span class="msg">Mande o link ou o código. Quem entrar vê só nome, dias treinados e sequência.</span><div class="obrow"><input id="grLink" readonly value="${esc(link)}" aria-label="Link de convite"><button class="btn pri" type="button" id="grCopy">Copiar link</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Entra no meu grupo de treino "'+g.nome+'": '+link)}">WhatsApp</a></div></div>
<div class="obrow"><button class="btn" type="button" id="grLeave">${owner?'Apagar o grupo':'Sair do grupo'}</button><button class="link" type="button" id="grMore">Criar ou entrar em outro grupo</button></div><div id="grMoreBox" hidden>${join}</div>`}
async function createGroup(nome){for(let t=0;t<4;t++){const codigo=newCode();const{data,error}=await sb.from('grupos').insert({nome,codigo,dono:S.user.id}).select().single();
if(!error){const r=await sb.from('membros').insert(Object.assign({grupo_id:data.id,user_id:S.user.id,nome:myName()},myStats()));if(r.error)throw r.error;return data}
if(!/duplicate|23505/.test(error.message||error.code))throw error}throw new Error('codigo')}
async function joinGroup(code){const{data,error}=await sb.rpc('entrar_grupo',{p_codigo:code.toUpperCase().trim(),p_nome:myName()});if(error)throw error;return data}
$('grBody').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,msg=$('grMsg')||{};const b=f.querySelector('button');b.disabled=true;msg.textContent='Aguarde…';
try{if(f.id==='grCreate'){const g=await createGroup(f.querySelector('#grName').value.trim().slice(0,40));G.cur=g;toast('Grupo criado! Agora é só convidar.')}
else{const id=await joinGroup(f.querySelector('#grCode').value);G.cur={id};toast('Você entrou no grupo.')}
await loadGroups()}catch(err){if($('grMsg'))$('grMsg').textContent=gErr(err);b.disabled=false}});
$('grBody').addEventListener('change',async e=>{if(e.target.id!=='grSel')return;G.cur=G.list.find(g=>g.id===e.target.value);try{await loadMembers()}catch(err){}renderGrupos()});
$('grBody').addEventListener('click',async e=>{const t=e.target;
if(t.id==='grCopy'){try{await navigator.clipboard.writeText($('grLink').value);toast('Link copiado.')}catch(err){$('grLink').select()}}
if(t.id==='grMore'){$('grMoreBox').hidden=!$('grMoreBox').hidden}
if(t.id==='grLeave'){const g=G.cur,owner=g.dono===S.user.id;if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent=owner?'Toque de novo pra apagar o grupo de todos':'Toque de novo pra confirmar';return}
try{if(owner){const{error}=await sb.from('grupos').delete().eq('id',g.id);if(error)throw error}else{const{error}=await sb.from('membros').delete().eq('grupo_id',g.id).eq('user_id',S.user.id);if(error)throw error}
G.cur=null;await loadGroups();toast(owner?'Grupo apagado.':'Você saiu do grupo.')}catch(err){toast(gErr(err))}}});
{const u=new URL(location.href),c=u.searchParams.get('g');if(c&&/^[A-Za-z0-9]{6}$/.test(c)){LSset('ficha-convite',c.toUpperCase());u.searchParams.delete('g');history.replaceState(null,'',u.pathname+u.search+u.hash)}}
function checkInvite(){const c=LSget('ficha-convite',null);if(!c||document.body.classList.contains('onboarding')||document.body.classList.contains('authing'))return;
if(!S.store||S.store.kind!=='remote'){return}
$('smTitle').textContent='Você foi convidado pra um grupo de treino';$('smBody').innerHTML=`<p>Código do grupo: <b>${esc(c)}</b></p><p class="msg">No grupo, os participantes veem seu primeiro nome, quantos dias você treinou na semana e sua sequência. Cargas, peso e dieta não aparecem.</p>`;
$('smUse').textContent='Entrar no grupo';$('smUse').dataset.mode='grupo';$('shareModal').hidden=false}

/* ---------- foto de perfil ---------- */
const okFoto=f=>typeof f==='string'&&f.length<200000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f);
const avatarHTML=(foto,name)=>okFoto(foto)?`<img src="${foto}" alt="">`:esc(((name||'?').trim()[0]||'?').toUpperCase());
function fileToAvatar(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),im=new Image();
im.onload=()=>{try{const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
x.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,256,256);let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>110000&&q>.4){q-=.12;d=c.toDataURL('image/jpeg',q)}URL.revokeObjectURL(url);res(d)}catch(e){rej(e)}};
im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};im.src=url})}
function renderFoto(){const n=S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||(S.user&&S.user.email)||'';
$('pfFoto').innerHTML=avatarHTML(S.perfil.foto,n);$('pfFotoRm').hidden=!okFoto(S.perfil.foto);$('avatar').innerHTML=avatarHTML(S.perfil.foto,n)}
async function saveFoto(foto){const m=$('pfFotoMsg');m.textContent='Salvando…';
try{await S.store.savePerfil({foto});S.perfil.foto=foto;renderFoto();m.textContent=foto?'Foto salva.':'Foto removida.';
if(S.store.kind==='remote'&&G.list.length){try{await sb.from('membros').update({foto}).eq('user_id',S.user.id);if(G.cur){await loadMembers();renderGrupos();renderHoje()}}catch(e){}}}
catch(err){m.textContent=/foto|column|schema/i.test(String(err&&err.message))?'A foto de perfil ainda não foi ativada no banco (falta rodar o SQL da foto).':'Não deu pra salvar. Confira a internet.'}}
for(const id of['fotoCam','fotoGal'])$(id).addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
if(!/^image\//.test(f.type)){$('pfFotoMsg').textContent='Escolha um arquivo de imagem.';return}
$('pfFotoMsg').textContent='Preparando a foto…';try{await saveFoto(await fileToAvatar(f))}catch(err){$('pfFotoMsg').textContent='Não consegui abrir essa imagem. Tente outra.'}});
$('pfFotoRm').addEventListener('click',()=>saveFoto(null));

/* ---------- tela: perfil ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-icset]');if(!b)return;LSset('ficha-icones',b.dataset.icset);if(S.perfil.ajustes)S.perfil.ajustes.icones=b.dataset.icset;saveAjustes({icones:b.dataset.icset}).catch(()=>{});renderWeek();renderPerfil();toast(b.dataset.icset==='novos'?'Usando os ícones novos.':'Usando os ícones clássicos.')});
function renderPerfil(){renderFoto();{const v=iconSet();document.querySelectorAll('[data-icset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.icset===v)))}
const p=S.perfil,mt=metas(),ps=sortedPeso();
$('pfNome').value=p.nome||'';$('pfSexo').value=p.sexo||'';$('pfIdade').value=p.idade||'';$('pfAltura').value=p.altura_cm||'';
$('pfPeso').value=ps.length?String(ps[ps.length-1].kg).replace('.',','):(p.peso_kg?String(p.peso_kg).replace('.',','):'');
$('pfPesoNota').textContent=ps.length?'Vem da sua última pesagem na tela Progresso.':'';
$('pfObj').value=p.objetivo||'ganhar';
renderPerfilResumo();
const remote=S.store&&S.store.kind==='remote';
$('acctTxt').innerHTML=remote?`Conectado como <b>${esc(S.user.email)}</b>. Seus dados ficam salvos na nuvem e aparecem em qualquer aparelho em que você entrar.`:HAS_SB?'Você está usando sem conta: os dados ficam só neste navegador. Crie uma conta pra salvar na nuvem e acessar de qualquer aparelho.':'Os dados ficam salvos neste navegador.';
$('acctLogin').hidden=remote||!HAS_SB;$('acctOut').hidden=!remote;
const loc=LSget(LKEY,null);const n=loc?(loc.registros||[]).length+(loc.peso||[]).length:0;
$('importBox').hidden=!(remote&&n>0);$('importTxt').textContent=`Este aparelho tem ${n} registros salvos de quando você usava sem conta.`;
$('bkInL').hidden=remote;
renderAjustes();renderAvisos();
}
/* ---------- perfil: escolhas de treino ---------- */
const BKKEY=()=>'ficha-plano-anterior-'+(S.user?S.user.id:'local');
const NIVTXT={ini:'Exercícios em máquinas e halteres, mais fáceis de aprender, e de 8 a 14 séries por músculo na semana. Os que exigem técnica aparecem marcados.',int:'Todos os exercícios liberados e de 10 a 20 séries por músculo na semana.',ava:'Inclui exercícios livres que exigem técnica (agachamento livre, barra fixa, remada curvada…) e de 12 a 22 séries por músculo na semana.'};
const FOCOTXT={hipertrofia:'Faixas de 6 a 15 repetições: o melhor pra ganhar músculo.',forca:'Os 2 primeiros exercícios de cada treino ficam pesados (3 a 5 repetições, acima de ~80% da carga máxima, 3 min de descanso). O resto segue pra músculo.',atleta:'Força pesada nos principais e um exercício de potência no começo (salto ou arremesso, carga leve e o mais rápido possível).'};
function renderAjustes(){const a=ajustes();
document.querySelectorAll('#pfTreino [data-aj]').forEach(g=>{const k=g.dataset.aj;g.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(String(a[k])===b.dataset.v)))});
$('pfNivelTxt').textContent=NIVTXT[a.nivel];$('pfFocoTxt').textContent=FOCOTXT[a.foco];
$('pfCardioTxt').textContent=+a.cardio?'Aparece na tela Hoje pra você registrar. Pra emagrecer, 150 a 250 min por semana dão o melhor resultado.':'Sem meta de cardio. Pra emagrecer, o recomendado é 150 a 250 min por semana.';
const bk=LSget(BKKEY(),null);$('pfUndo').hidden=!bk;
const man=a.modo==='manutencao';$('pfManut').textContent=man?'Voltar ao treino normal':'Ativar';$('pfManTxt').textContent=man?'Ativo: 2 treinos por semana com poucas séries e carga alta.':'Sem tempo por uma fase? 2 treinos por semana, poucas séries e carga alta mantêm músculo e força por meses.';
const lv=leveOn();$('pfLeveTxt').textContent=lv?`Ativa até ${dm(a.leveAte)}: metade das séries, mesma carga.`:'Está cansado ou com várias cargas travadas? Uma semana com metade das séries ajuda a recuperar. O app avisa quando parece a hora.';$('pfLeve').textContent=lv?'Encerrar':'Fazer semana leve'}
function profileAnswers(extra){const p=S.perfil,mt=metas(),a=ajustes(),ob=Object.assign({},LSget('ficha-ob-respostas',{})||{},a.local?{local:a.local,limites:a.limites||[]}:{});
return Object.assign({peso:mt.peso||+p.peso_kg||70,altura:+p.altura_cm||170,dias:trainDays(S.plan)||3,objetivo:p.objetivo||'ganhar',nivel:a.nivel,tempo:a.tempo,foco:a.foco,local:ob.local||'academia',limites:ob.limites||[]},extra||{})}
async function replacePlan(np,msg,patch){const m=$('pfAjMsg');m.textContent='Salvando…';
try{LSset(BKKEY(),S.plan);await S.store.savePerfil({plano:np});S.perfil.plano=np;S.plan=np;if(patch)await saveAjustes(patch);S.day=pickDay();renderAll();$('pfAjMsg').textContent=msg;toast(msg)}catch(e){m.textContent='Não deu pra salvar. Confira a internet.'}}
$('pfTreino').addEventListener('click',async e=>{const b=e.target.closest('[data-aj] [data-v]');if(b){const k=b.closest('[data-aj]').dataset.aj,v=k==='tempo'||k==='cardio'?+b.dataset.v:b.dataset.v;
try{await saveAjustes({[k]:v});renderAjustes();renderHoje();renderProg();renderDieta();renderPerfilResumo();if(!S.editing)renderTreino();
$('pfAjMsg').textContent=k==='nivel'?'Nível salvo. Toque em "Adaptar exercícios ao nível" pra ajustar o seu treino atual.':k==='cardio'?'Meta de cardio salva.':'Salvo. Pra aplicar no treino, toque em "Gerar treino novo com essas escolhas".'}catch(err){$('pfAjMsg').textContent='Não deu pra salvar. Confira a internet.'}return}
const t=e.target.closest('button');if(!t)return;
if(t.id==='pfAdapt'){const a=ajustes(),r=adaptPlanLevel(S.plan,a.nivel);const p=validPlan(r.plan);if(!r.n){$('pfAjMsg').textContent=a.nivel==='int'?'No nível intermediário todos os exercícios valem, então nada precisou mudar.':'Seu treino já combina com esse nível.';return}
await replacePlan(p,`${r.n} ${r.n===1?'exercício trocado':'exercícios trocados'} pra combinar com o nível ${NIVEIS[a.nivel].toLowerCase()}.`)}
if(t.id==='pfGen'){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Toque de novo pra substituir seu treino';setTimeout(()=>{t.dataset.sure='';t.textContent='Gerar treino novo com essas escolhas'},5000);return}
t.dataset.sure='';t.textContent='Gerar treino novo com essas escolhas';await replacePlan(generatePlan(profileAnswers()),'Treino novo montado com as suas escolhas.',{modo:''})}
if(t.id==='pfUndo'){const bk=validPlan(LSget(BKKEY(),null));if(!bk)return;try{await S.store.savePerfil({plano:bk});S.perfil.plano=bk;S.plan=bk;LSset(BKKEY(),null);if(ajustes().modo)await saveAjustes({modo:''});S.day=pickDay();renderAll();toast('Treino anterior de volta.')}catch(err){$('pfAjMsg').textContent='Não deu pra salvar.'}}
if(t.id==='pfManut'){if(ajustes().modo==='manutencao'){const bk=validPlan(LSget(BKKEY(),null));if(bk){try{await S.store.savePerfil({plano:bk});S.perfil.plano=bk;S.plan=bk;LSset(BKKEY(),null);await saveAjustes({modo:''});S.day=pickDay();renderAll();toast('De volta ao treino normal.')}catch(err){$('pfAjMsg').textContent='Não deu pra salvar.'}}else await replacePlan(generatePlan(profileAnswers({dias:Math.max(3,trainDays(S.plan))})),'De volta ao treino normal.',{modo:''});return}
await replacePlan(generatePlan(profileAnswers({modo:'manutencao'})),'Modo manutenção ativado: 2 treinos curtos por semana.',{modo:'manutencao'})}
if(t.id==='pfLeve')setLeve(leveOn()?'off':'on')});
function renderPerfilResumo(){const mt=metas();$('pfResumo').innerHTML=mt.ok?`Sua meta: <b>${fmtInt(mt.kcal)} kcal</b> e <b>${mt.prot} g de proteína</b> por dia (${String(mt.pk).replace('.',',')} g por kg${mt.imc>=30?' do peso de referência':''}). Gasto estimado de ${fmtInt(mt.tdee)} kcal com ${trainDays(S.plan)} treinos por semana${mt.add?`, ${mt.add>0?'+':'−'}${fmtInt(Math.abs(mt.add))} kcal pra ${mt.obj==='ganhar'?'ganhar massa':'perder gordura'}`:''}.`:'Preencha sexo, idade, altura e peso pra calcular suas calorias.'}
$('pform2').addEventListener('submit',async e=>{e.preventDefault();const msg=$('pfMsg');
const p={nome:$('pfNome').value.trim().slice(0,60)||null,sexo:$('pfSexo').value||null,idade:parseInt($('pfIdade').value)||null,altura_cm:parseInt($('pfAltura').value)||null,peso_kg:num($('pfPeso').value)||null,objetivo:$('pfObj').value};
if(p.idade&&(p.idade<10||p.idade>100)){msg.textContent='Confira a idade.';return}
if(p.altura_cm&&(p.altura_cm<100||p.altura_cm>250)){msg.textContent='Altura em centímetros, ex.: 175.';return}
if(p.peso_kg&&(p.peso_kg<20||p.peso_kg>300)){msg.textContent='Confira o peso.';return}
msg.textContent='Salvando…';
try{await S.store.savePerfil(p);Object.assign(S.perfil,p);msg.textContent='Perfil salvo.';renderPerfil();renderDieta();renderProg();setHello()}catch(err){msg.textContent='Não deu pra salvar. Tente de novo.'}});
$('acctOut').addEventListener('click',async()=>{try{await sb.auth.signOut()}catch(e){}LSset('ficha-modo',null);location.hash='';location.reload()});
$('acctLogin').addEventListener('click',()=>{LSset('ficha-modo',null);showAuth('criar')});
$('importBtn').addEventListener('click',async()=>{const b=$('importBtn'),msg=$('importMsg'),loc=LSget(LKEY,null);if(!loc)return;b.disabled=true;msg.textContent='Enviando…';
try{const R=(loc.registros||[]).map(r=>({data:r.data,ex:r.ex,nome:r.nome,kg:r.kg,reps:r.reps}));const P=(loc.peso||[]).map(p=>({data:p.data,kg:p.kg}));
if(R.length){const{error}=await sb.from('registros').insert(R);if(error)throw error}
if(P.length){const{error}=await sb.from('pesagens').insert(P);if(error)throw error}
if(loc.perfil&&loc.perfil.plano&&!S.perfil.plano)await S.store.savePerfil({plano:loc.perfil.plano});
localStorage.removeItem(LKEY);msg.textContent='Pronto, registros enviados pra sua conta.';await reload()}
catch(err){msg.textContent='Não deu pra enviar. Tente de novo.';b.disabled=false}});
$('bkOut').addEventListener('click',()=>{const data={registros:S.regs,peso:S.peso,perfil:S.perfil};const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='backup-ficha-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);$('bkMsg').textContent='Backup baixado.'});
$('bkIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f||S.store.kind!=='local')return;
try{const d=JSON.parse(await f.text());const reg=(Array.isArray(d.registros)?d.registros:[]).map(r=>Object.assign({},r,{ex:LIB[r.ex]||String(r.ex).startsWith('c-')?r.ex:oldToNew(r.ex)})).filter(r=>r.ex&&okDate(r.data)&&isFinite(+r.kg)).map((r,i)=>({id:'b'+i+Date.now().toString(36),data:r.data,ex:String(r.ex).slice(0,48),nome:String(r.nome||'').slice(0,60),kg:+r.kg,reps:(Array.isArray(r.reps)?r.reps:[]).map(Number).filter(n=>n>0&&n<200).slice(0,10),ts:+r.ts||i}));
const pes=(Array.isArray(d.peso)?d.peso:[]).filter(p=>okDate(p.data)&&+p.kg>20&&+p.kg<300).map((p,i)=>({id:'b'+i+Date.now().toString(36)+'p',data:p.data,kg:+p.kg,ts:+p.ts||i}));
const pf=d.perfil&&typeof d.perfil==='object'?d.perfil:{};const plano=validPlan(pf.plano);
S.store.replace({registros:reg,peso:pes,perfil:{nome:typeof pf.nome==='string'?pf.nome.slice(0,60):null,sexo:pf.sexo==='f'||pf.sexo==='m'?pf.sexo:null,idade:+pf.idade||null,altura_cm:+pf.altura_cm||null,peso_kg:+pf.peso_kg||null,objetivo:OBJS[pf.objetivo]?pf.objetivo:'ganhar',plano,ajustes:pf.ajustes&&typeof pf.ajustes==='object'?pf.ajustes:undefined}});
$('bkMsg').textContent=`Restaurado: ${reg.length} registros e ${pes.length} pesagens.`;await reload()}catch(err){$('bkMsg').textContent='Arquivo de backup inválido.'}e.target.value=''});

/* ---------- autenticação ---------- */
let AUTH='entrar';
function showAuth(mode){AUTH=mode;document.body.classList.add('authing');
const t={entrar:['Entrar','Entre pra ver seu treino e seu progresso de qualquer aparelho.'],criar:['Criar conta','Grátis. Seus registros ficam salvos na nuvem, só você vê.'],esqueci:['Recuperar senha','Mandamos um link pro seu e-mail pra você criar uma senha nova.'],nova:['Nova senha','Digite a senha nova pra sua conta.']}[mode];
$('auTitle').textContent=t[0];$('auSub').textContent=t[1];$('auMsg').textContent='';
$('auNomeL').hidden=mode!=='criar';$('auEmailL').hidden=mode==='nova';$('auPassL').hidden=mode==='esqueci';$('auPass2L').hidden=!(mode==='criar'||mode==='nova');$('auPass2').value='';
$('auPass').autocomplete=mode==='entrar'?'current-password':'new-password';
$('auGo').textContent={entrar:'Entrar',criar:'Criar conta',esqueci:'Enviar link',nova:'Salvar senha'}[mode];
$('auLinks').innerHTML=mode==='entrar'?'<button type="button" class="link" data-m="criar">Criar uma conta</button><button type="button" class="link" data-m="esqueci">Esqueci minha senha</button>':mode==='nova'?'':'<button type="button" class="link" data-m="entrar">Já tenho conta: entrar</button>';
}
$('auLinks').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)showAuth(b.dataset.m)});
$('auLocal').addEventListener('click',()=>{LSset('ficha-modo','local');document.body.classList.remove('authing');startLocal()});
const PTerr=e=>{const m=String(e&&e.message||'');if(/Invalid login/i.test(m))return'E-mail ou senha incorretos.';if(/not confirmed/i.test(m))return'Confirme seu e-mail primeiro (veja a caixa de entrada e o spam).';if(/already registered|already been registered/i.test(m))return'Esse e-mail já tem conta. Tente entrar.';if(/at least|6 characters|weak/i.test(m))return'A senha precisa ter pelo menos 6 caracteres.';if(/rate limit|too many/i.test(m))return'Muitas tentativas. Espere um pouco e tente de novo.';if(isNetErr(e))return'Sem conexão com a internet.';return'Não deu certo. Tente de novo.'};
$('auForm').addEventListener('submit',async e=>{e.preventDefault();const msg=$('auMsg'),email=$('auEmail').value.trim(),pass=$('auPass').value,go=$('auGo');
go.disabled=true;msg.textContent='Aguarde…';const redirect=location.origin+location.pathname;
try{
if(AUTH==='entrar'){const{error}=await sb.auth.signInWithPassword({email,password:pass});if(error)throw error;msg.textContent=''}
else if(AUTH==='criar'){if(pass.length<6)throw{message:'6 characters'};if(pass!==$('auPass2').value){msg.textContent='As senhas não são iguais.';go.disabled=false;return}const nome=$('auNome').value.trim().slice(0,60);const{data,error}=await sb.auth.signUp({email,password:pass,options:{data:{nome},emailRedirectTo:redirect}});if(error)throw error;
if(data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0){msg.textContent='Esse e-mail já tem conta. Entre com a sua senha ou use "Esqueci minha senha".';go.disabled=false;return}
if(data.session){if(nome)LSset('ficha-nome-pendente',nome);msg.textContent=''}else{if(nome)LSset('ficha-nome-pendente',nome);msg.textContent='Conta criada! Abra o link que mandamos pro seu e-mail pra confirmar e depois entre aqui.';showAuthKeep()}}
else if(AUTH==='esqueci'){const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:redirect});if(error)throw error;msg.textContent='Se esse e-mail tiver conta, o link chega em alguns minutos. Veja também o spam.'}
else if(AUTH==='nova'){if(pass.length<6)throw{message:'6 characters'};if(pass!==$('auPass2').value){msg.textContent='As senhas não são iguais.';go.disabled=false;return}const{error}=await sb.auth.updateUser({password:pass});if(error)throw error;S.recovering=false;msg.textContent='Senha alterada.';const{data}=await sb.auth.getSession();if(data.session)startRemote(data.session.user)}
}catch(err){msg.textContent=PTerr(err)}go.disabled=false});
function showAuthKeep(){$('auPass').value=''}

/* ---------- v6: notificações, lembretes, privacidade ---------- */
const canNotify=()=>'Notification' in window&&'serviceWorker' in navigator;
async function notify(title,body,tag){try{if(!canNotify()||Notification.permission!=='granted')return;const r=await navigator.serviceWorker.getRegistration();if(r)r.showNotification(title,{body,tag:tag||'ficha',renotify:true,icon:'icons/icon-192.png',badge:'icons/icon-192.png',vibrate:[250,120,250]});else new Notification(title,{body,tag})}catch(e){}}
async function askNotify(){if(!canNotify())return'nao';if(Notification.permission!=='default')return Notification.permission;try{return await Notification.requestPermission()}catch(e){return'nao'}}
const ICSDAY=['MO','TU','WE','TH','FR','SA','SU'];
function icsFile(hora){const[h,m]=hora.split(':').map(Number),now=new Date(),stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',url=location.origin+location.pathname;
const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Overload//PT-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
S.plan.forEach((d,i)=>{if(d.rest)return;const dt=new Date(now);dt.setDate(dt.getDate()+((i-(now.getDay()+6)%7+7)%7));const ymd=iso(dt).replace(/-/g,''),t=pad(h)+pad(m)+'00',e=new Date(dt);e.setHours(h+1,m);
L.push('BEGIN:VEVENT','UID:ficha-'+ICSDAY[i]+'-'+stamp+'@overload-treino','DTSTAMP:'+stamp,'DTSTART:'+ymd+'T'+t,'DTEND:'+ymd+'T'+pad(e.getHours())+pad(e.getMinutes())+'00','RRULE:FREQ=WEEKLY;BYDAY='+ICSDAY[i],'SUMMARY:Treino '+d.n.replace(/[,;\\]/g,' '),'DESCRIPTION:Abra a ficha: '+url,'URL:'+url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Hora do treino '+d.n.replace(/[,;\\]/g,' '),'TRIGGER:-PT15M','END:VALARM','END:VEVENT')});
L.push('END:VCALENDAR');return L.join('\r\n')}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function renderAvisos(){const st=canNotify()?Notification.permission:'nao';
$('pfNotTxt').textContent=st==='granted'?'Ativadas: o app avisa quando o descanso acaba, mesmo com ele em segundo plano.':st==='denied'?'Bloqueadas no navegador. Libere nas configurações do site pra receber o aviso do descanso.':st==='nao'?'Este navegador não permite notificações. No iPhone, instale o app na tela inicial primeiro.':'Receba um aviso quando o descanso acabar, mesmo com o app em segundo plano.';
$('pfNot').hidden=st!=='default';{const hs=aguaHoras();$('pfAg1').value=hs[0];$('pfAg2').value=hs[1]}$('pfHora').value=ajustes().hora||LSget('ficha-hora','18:00')}
$('pfNot').addEventListener('click',async()=>{const r=await askNotify();renderAvisos();if(r==='granted'){notify('Notificações ativadas','Você vai ser avisado quando o descanso acabar.','teste')}});
$('pfAgIcs').addEventListener('click',()=>{const hs=[$('pfAg1').value||'10:00',$('pfAg2').value||'16:00'];saveAjustes({aguaHoras:hs}).then(scheduleAgua).catch(()=>{});download(new Blob([icsAgua(hs)],{type:'text/calendar;charset=utf-8'}),'lembretes-agua.ics');$('pfAgMsg').textContent='Arquivo baixado. Abra ele pra criar os 2 lembretes diários de água no calendário do celular.'});
['pfAg1','pfAg2'].forEach(id=>$(id).addEventListener('change',()=>{saveAjustes({aguaHoras:[$('pfAg1').value||'10:00',$('pfAg2').value||'16:00']}).then(scheduleAgua).catch(()=>{})}));
$('pfIcs').addEventListener('click',()=>{const h=$('pfHora').value||'18:00';LSset('ficha-hora',h);saveAjustes({hora:h}).catch(()=>{});if(!trainDays(S.plan)){toast('Seu treino não tem dias de treino.');return}
download(new Blob([icsFile(h)],{type:'text/calendar;charset=utf-8'}),'lembretes-treino.ics');$('pfIcsMsg').textContent='Arquivo baixado. Abra ele pra adicionar os lembretes ao calendário do celular (avisa 15 min antes).'});
// privacidade e exclusão de conta
$('privOpen').addEventListener('click',()=>{$('privModal').hidden=false;$('privClose').focus()});
$('auPriv').addEventListener('click',()=>{$('privModal').hidden=false;$('privClose').focus()});
$('privClose').addEventListener('click',()=>{$('privModal').hidden=true});
$('delOpen').addEventListener('click',()=>{const remote=S.store&&S.store.kind==='remote';$('delBox').hidden=false;$('delTxt').textContent=remote?'Isso apaga para sempre a sua conta, treinos, registros, pesagens, medidas, dieta, foto e os grupos que você criou. Não dá pra desfazer. Se quiser guardar uma cópia, baixe o backup antes.':'Isso apaga todos os dados salvos neste aparelho. Não dá pra desfazer.';$('delIn').value='';$('delIn').focus()});
$('delCancel').addEventListener('click',()=>{$('delBox').hidden=true});
$('delGo').addEventListener('click',async()=>{const m=$('delMsg');if($('delIn').value.trim().toUpperCase()!=='EXCLUIR'){m.textContent='Digite EXCLUIR pra confirmar.';return}
$('delGo').disabled=true;m.textContent='Apagando…';
try{if(S.store.kind==='remote'){const{error}=await sb.rpc('excluir_conta');if(error)throw error;try{await sb.auth.signOut()}catch(e){}}
Object.keys(localStorage).filter(k=>k.startsWith('ficha')).forEach(k=>localStorage.removeItem(k));location.hash='';location.reload()}
catch(err){$('delGo').disabled=false;m.textContent=/function|excluir_conta|PGRST20|42883/i.test(String(err&&(err.message||err.code)))?'A exclusão de conta ainda não foi ativada no banco (falta rodar o SQL evolucao.sql).':'Não deu certo agora. Confira a internet e tente de novo.'}});

/* ---------- medidas corporais ---------- */
const MED=[['braco','Braço'],['peito','Peito'],['cintura','Cintura'],['quadril','Quadril'],['coxa','Coxa']];
const medidas=()=>{const m=ajustes().medidas;return Array.isArray(m)?m.filter(x=>x&&okDate(x.data)).sort((a,b)=>a.data<b.data?-1:1):[]};
function renderMedidas(){const ms=medidas(),box=$('medTab');$('mdata').value=$('mdata').value||today();
if(!ms.length){box.innerHTML=emptyArt('tape','Nenhuma medida ainda. Meça braço, peito, cintura, quadril e coxa a cada 2–4 semanas.');$('medSum').innerHTML='';return}
const f=ms[0],l=ms[ms.length-1],dif=k=>l[k]!=null&&f[k]!=null&&ms.length>1?l[k]-f[k]:null;
$('medSum').innerHTML=MED.map(([k,n])=>{const d=dif(k);return `<div><span>${n}</span><b>${l[k]!=null?esc(String(l[k]).replace('.',','))+' cm':'—'}</b>${d!=null?`<small class="${d===0?'':(k==='cintura'?(d<0?'up':'warn'):(d>0?'up':'warn'))}">${d>0?'+':''}${esc(String(Math.round(d*10)/10).replace('.',','))} cm</small>`:''}</div>`}).join('');
box.innerHTML=`<div class="scroll"><table class="tbl"><thead><tr><th>Data</th>${MED.map(x=>`<th>${x[1]}</th>`).join('')}<th></th></tr></thead><tbody>${[...ms].reverse().slice(0,8).map(x=>`<tr><td>${dm(x.data)}</td>${MED.map(([k])=>`<td>${x[k]!=null?esc(String(x[k]).replace('.',',')):'—'}</td>`).join('')}<td><button class="del delx" type="button" data-delm="${esc(x.data)}" aria-label="Apagar medidas de ${dm(x.data)}">×</button></td></tr>`).join('')}</tbody></table></div>`;
const tip=dif('cintura'),br=dif('braco');$('medTxt').textContent=ms.length<2?'Na próxima medição o app mostra quanto mudou desde a primeira.':S.perfil.objetivo==='ganhar'?(tip!=null&&tip>2&&!(br>0)?'A cintura subiu mais que o braço: pode estar ganhando mais gordura que músculo. Vale reduzir ~200 kcal.':'Braço subindo e cintura estável é o sinal de que o ganho é músculo.'):'Cintura descendo é o melhor sinal de que você está perdendo gordura, mesmo quando a balança demora.'}
$('mform').addEventListener('submit',async e=>{e.preventDefault();const m=$('mmsg'),data=$('mdata').value;if(!okDate(data)){m.textContent='Confira a data.';return}
const row={data};let any=false;for(const[k]of MED){const v=num($('m_'+k).value);if(isFinite(v)){if(v<10||v>250){m.textContent='Medidas em centímetros, entre 10 e 250.';return}row[k]=Math.round(v*10)/10;any=true}}
if(!any){m.textContent='Preencha pelo menos uma medida.';return}
const list=medidas().filter(x=>x.data!==data);list.push(Object.assign({},medidas().find(x=>x.data===data)||{},row));
m.textContent='Salvando…';try{await saveAjustes({medidas:list.slice(-200)});MED.forEach(([k])=>$('m_'+k).value='');m.textContent='Medidas salvas.';renderMedidas();checkBadges()}catch(err){m.textContent='Não deu pra salvar.'}});
$('medTab').addEventListener('click',async e=>{const b=e.target.closest('[data-delm]');if(!b)return;try{await saveAjustes({medidas:medidas().filter(x=>x.data!==b.dataset.delm)});renderMedidas()}catch(err){toast('Não deu pra apagar.')}});

/* ---------- anotações por exercício ---------- */
const notas=()=>{const n=ajustes().notas;return n&&typeof n==='object'?n:{}};
rows.addEventListener('click',e=>{const b=e.target.closest('[data-note]');if(!b||S.editing)return;const id=b.dataset.note,cur=notas()[id]||'';
const w=document.createElement('form');w.className='noteed';w.innerHTML=`<input maxlength="80" value="${esc(cur)}" placeholder="Ex.: banco na posição 4, pino 6" aria-label="Anotação do exercício"><button class="btn sm pri" type="submit">Salvar</button>`;b.replaceWith(w);const inp=w.querySelector('input');inp.focus();
w.addEventListener('submit',async ev=>{ev.preventDefault();const n=Object.assign({},notas()),v=inp.value.trim().slice(0,80);if(v)n[id]=v;else delete n[id];try{await saveAjustes({notas:n})}catch(err){toast('Não deu pra salvar a anotação.')}renderTreino()})});
const noteHTML=id=>{const n=notas()[id];return `<button type="button" class="notebtn${n?' has':''}" data-note="${esc(id)}">${n?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>${esc(n)}`:'+ Anotação (banco, pino, pegada)'}</button>`};
// aquecimento antes dos compostos pesados
function warmHTML(it,idx,d){if(!COMPOUND.has(it.id)||POWER.has(it.id)||leveOn())return'';const comps=d.ex.filter(x=>COMPOUND.has(x.id)&&!POWER.has(x.id));if(comps.indexOf(it)>1)return'';
const rs=recsOf(it.id);if(!rs.length)return'';const sg=suggest(it,rs),kg=sg?sg.kg:rs[rs.length-1].kg;if(!(kg>=20))return'';const inc=incOf(it.id),r=v=>Math.max(inc,Math.round(v/inc)*inc);
return `<p class="warm"><b>Aquecimento</b> ${esc(kgf(r(kg*.5)))} × 8 · ${esc(kgf(r(kg*.7)))} × 4 <span>(não conta como série)</span></p>`}
// mini gráfico de evolução
function spark(rs){const v=rs.slice(-8).map(r=>r.kg);if(v.length<2)return'';const lo=Math.min(...v),hi=Math.max(...v),W=90,H=26,sp=hi-lo||1;
const pts=v.map((x,i)=>[(i*(W-6)/(v.length-1)+3).toFixed(1),(H-3-(x-lo)/sp*(H-6)).toFixed(1)]);const up=v[v.length-1]>v[0];
return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-label="Evolução da carga"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${up?'#2a9d4b':'currentColor'}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="2.6" fill="${up?'#2a9d4b':'currentColor'}"/></svg>`}

/* ---------- ilustrações de telas vazias ---------- */
function emptyArt(kind,txt){const art={
plate:'<circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="40" cy="40" r="20" fill="none" stroke="currentColor" stroke-width="2" opacity=".5"/><circle cx="40" cy="40" r="6" fill="currentColor"/>',
chart:'<path d="M10 66h60" stroke="currentColor" stroke-width="3"/><path d="M14 56l14-14 12 8 18-24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 7"/><circle cx="58" cy="26" r="5" fill="#2a9d4b"/>',
medal:'<path d="M28 8l12 22 12-22" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="48" r="20" fill="none" stroke="currentColor" stroke-width="4"/><path d="M40 38l3 7 7 .6-5.4 4.6 1.7 7L40 53.5 33.7 57l1.7-7L30 45.6l7-.6z" fill="#f2b705"/>',
tape:'<rect x="10" y="30" width="60" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="4"/><path d="M20 30v8M30 30v12M40 30v8M50 30v12M60 30v8" stroke="currentColor" stroke-width="3"/>'}[kind]||'';
return `<div class="emptyart"><svg viewBox="0 0 80 80" aria-hidden="true">${art}</svg><p>${esc(txt)}</p></div>`}

/* ---------- conquistas ---------- */
const BADGES=[
['t1','Primeiro treino','Registre o primeiro exercício','plate',x=>x.dias>=1,x=>`${Math.min(1,x.dias)}/1`],
['t10','10 treinos','Treine em 10 dias diferentes','plate',x=>x.dias>=10,x=>`${Math.min(10,x.dias)}/10`],
['t50','50 treinos','Treine em 50 dias diferentes','plate',x=>x.dias>=50,x=>`${Math.min(50,x.dias)}/50`],
['t100','100 treinos','Treine em 100 dias diferentes','plate',x=>x.dias>=100,x=>`${Math.min(100,x.dias)}/100`],
['s4','4 semanas seguidas','Bata a meta de treinos 4 semanas seguidas','fire',x=>x.best>=4,x=>`${Math.min(4,x.best)}/4`],
['s12','12 semanas seguidas','3 meses sem falhar a meta da semana','fire',x=>x.best>=12,x=>`${Math.min(12,x.best)}/12`],
['pr1','Primeiro recorde','Supere uma carga sua','medal',x=>x.prs>=1,x=>`${Math.min(1,x.prs)}/1`],
['pr25','25 recordes','Supere suas cargas 25 vezes','medal',x=>x.prs>=25,x=>`${Math.min(25,x.prs)}/25`],
['lp100','100 kg no leg press','Faça uma série com 100 kg ou mais no leg press','bar',x=>x.leg>=100,x=>`${fmtInt(Math.min(100,x.leg))}/100 kg`],
['bw','Supino com o próprio peso','Faça supino com carga igual ao seu peso','bar',x=>x.bw,x=>x.bwTxt],
['ser1k','1.000 séries','Some mil séries registradas','bar',x=>x.series>=1000,x=>`${fmtInt(Math.min(1000,x.series))}/1.000`],
['car150','Semana de cardio','Faça 150 min de cardio numa semana','heart',x=>x.car>=150,x=>`${Math.min(150,x.car)}/150 min`],
['pes7','Balança em dia','Pese-se em 7 dias de uma mesma semana','scale',x=>x.pes7,x=>x.pesTxt],
['med1','Fita métrica','Registre suas medidas','scale',x=>x.med>=1,x=>`${Math.min(1,x.med)}/1`]];
const BICON={plate:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',fire:'<path d="M12 21c-4 0-6.5-2.7-6.5-6.2 0-3.6 3-5.3 3.4-9.3 2.4 1.5 3.6 3.6 3.8 6 .9-.8 1.5-2 1.6-3.3 2.6 2 4.2 4.4 4.2 7 0 3.4-2.5 5.8-6.5 5.8z"/>',medal:'<circle cx="12" cy="14" r="6"/><path d="M8.5 3.5L12 9l3.5-5.5"/>',bar:'<path d="M3 9v6M6 6.5v11M18 6.5v11M21 9v6M6 12h12"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',scale:'<path d="M12 4v16M5 20h14M7 7h10"/><path d="M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z"/>'};
function badgeData(){const regs=S.regs,days=new Set(regs.map(r=>r.data)),goal=trainDays(S.plan);
let best=0;{const mon=monday(new Date());let run=0;for(let w=0;w<260;w++){let n=0;for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(d.getDate()-7*w+i);if(days.has(iso(d)))n++}if(goal&&n>=goal){run++;best=Math.max(best,run)}else if(w>0)run=0}}
const leg=Math.max(0,...regs.filter(r=>/leg-press/.test(r.ex)).map(r=>r.kg)),ps=sortedPeso(),pw=ps.length?ps[ps.length-1].kg:+S.perfil.peso_kg||0;
const sup=Math.max(0,...regs.filter(r=>/^supino/.test(r.ex)).map(r=>r.kg));
let car=0;for(let w=0;w<52;w++)car=Math.max(car,cardioMin(w));
const wk={};ps.forEach(p=>{const k=iso(monday(new Date(p.data+'T12:00:00')));(wk[k]=wk[k]||new Set()).add(p.data)});const pmax=Math.max(0,...Object.values(wk).map(s=>s.size));
return{dias:days.size,best,prs:prEvents().length,leg,bw:pw>0&&sup>=pw,bwTxt:pw?`${fmtInt(sup)}/${fmtInt(pw)} kg`:'—',series:regs.filter(r=>r.ex!=='cardio').reduce((a,r)=>a+(r.reps||[]).length,0),car,pes7:pmax>=7,pesTxt:`${pmax}/7 dias`,med:medidas().length}}
const BKEY=()=>'ficha-conquistas-'+(S.user?S.user.id:'local');
function renderBadges(){const box=$('badges');if(!box)return;const x=badgeData(),n=BADGES.filter(b=>b[4](x)).length;$('bdgMeta').textContent=`${n} de ${BADGES.length}`;
box.innerHTML=BADGES.map(b=>{const on=b[4](x);return `<div class="bdg${on?' on':''}" title="${esc(b[2])}"><span class="bi bi-${b[3]}"><svg viewBox="0 0 24 24" aria-hidden="true">${BICON[b[3]]}</svg></span><b>${esc(b[1])}</b><small>${on?'Conquistada':esc(b[5](x))}</small></div>`}).join('')}
function checkBadges(){if(!S.store)return;const x=badgeData(),on=BADGES.filter(b=>b[4](x)).map(b=>b[0]),seen=LSget(BKEY(),null);LSset(BKEY(),on);renderBadges();if(!seen)return;
const nw=on.filter(k=>!seen.includes(k));if(nw.length){const b=BADGES.find(y=>y[0]===nw[0]);setTimeout(()=>{toast(`<b>Conquista desbloqueada!</b> ${esc(b[1])}`,'pr');confetti()},600)}}

/* ---------- confete ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);const x=c.getContext('2d'),W=c.width=innerWidth*devicePixelRatio,H=c.height=innerHeight*devicePixelRatio;
const cols=['#d62828','#1f4fd1','#f2b705','#2a9d4b','#e8590c','#7048e8'],P=Array.from({length:110},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.32,vx:(Math.random()-.5)*W*.022,vy:-Math.random()*H*.022-H*.006,r:(4+Math.random()*6)*devicePixelRatio,c:cols[Math.random()*6|0],a:Math.random()*6,va:(Math.random()-.5)*.3}));
const t0=performance.now();(function f(t){const k=(t-t0)/1600;x.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=H*.0009;p.a+=p.va;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(k<1)requestAnimationFrame(f);else c.remove()})(t0)}

/* ---------- cartão de treino concluído ---------- */
const sesStartKey=()=>'ficha-inicio-'+today();
function dayResult(date){const regs=S.regs.filter(r=>r.data===date),prs=prEvents().filter(r=>r.data===date);
return{regs,series:regs.filter(r=>r.ex!=='cardio').reduce((a,r)=>a+(r.reps||[]).length,0),vol:regs.reduce((a,r)=>a+r.kg*(r.reps||[]).reduce((x,y)=>x+y,0),0),prs,min:LSget('ficha-dur-'+date,null)}}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
async function workoutCanvas(date,dayIdx){try{await document.fonts.load('800 80px Archivo');await document.fonts.load('500 30px Archivo')}catch(e){}
const d=S.plan[dayIdx]&&!S.plan[dayIdx].rest?S.plan[dayIdx]:{n:'Treino',p:'r'},col=PL[d.p]||PL.r,R=dayResult(date),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
x.fillStyle='#111214';x.fillRect(0,0,W,H);
const g=x.createRadialGradient(W*.85,H*.12,40,W*.85,H*.12,W*.9);g.addColorStop(0,col[0]);g.addColorStop(1,'rgba(17,18,20,0)');x.globalAlpha=.55;x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1;
// anilha
const cx=W-210,cy=230;x.fillStyle=col[0];x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=6;x.beginPath();x.arc(cx,cy,118,0,7);x.stroke();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.arc(cx,cy,58,0,7);x.fill();x.fillStyle='#c9ccd1';x.beginPath();x.arc(cx,cy,40,0,7);x.fill();x.fillStyle='#111214';x.beginPath();x.arc(cx,cy,26,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(cx,cy,128,Math.PI*1.12,Math.PI*1.4);x.stroke();
const F=(w,s)=>`${w} ${s}px Archivo, system-ui, sans-serif`;
x.fillStyle='rgba(255,255,255,.7)';x.font=F(600,34);const dt=new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});x.fillText(dt.charAt(0).toUpperCase()+dt.slice(1),80,140);
x.fillStyle='#fff';x.font=F(850,108);x.fillText('Treino',80,270);x.fillStyle=col[0]==='#f2b705'?'#f2b705':'#fff';
let nm=d.n.toUpperCase();x.font=F(900,122);while(x.measureText(nm).width>W-160&&nm.length>3)nm=nm.slice(0,-1);x.fillStyle=col[0];x.fillText(nm,80,395);
x.fillStyle='rgba(255,255,255,.6)';x.font=F(600,36);x.fillText('concluído ✓',80,455);
const st=[[R.min?R.min+' min':'—','duração'],[String(R.series),'séries'],[fmtInt(R.vol)+' kg','volume'],[String(R.prs.length),R.prs.length===1?'recorde':'recordes']];
st.forEach(([v,l],i)=>{const X=80+(i%2)*470,Y=520+Math.floor(i/2)*190;x.fillStyle='rgba(255,255,255,.07)';rr(x,X,Y,450,165,28);x.fill();x.fillStyle=i===3&&R.prs.length?'#f2b705':'#fff';x.font=F(850,70);x.fillText(v,X+34,Y+92);x.fillStyle='rgba(255,255,255,.6)';x.font=F(500,32);x.fillText(l,X+36,Y+138)});
let Y=960;x.font=F(700,34);const list=R.regs.filter(r=>r.ex!=='cardio').slice(0,5);
list.forEach(r=>{const pr=R.prs.some(p=>p.id===r.id);x.fillStyle=pr?'#f2b705':'#fff';let n=r.nome;x.font=F(700,34);while(x.measureText(n).width>620&&n.length>4)n=n.slice(0,-2);if(n!==r.nome)n+='…';x.fillText((pr?'★ ':'')+n,80,Y);x.fillStyle='rgba(255,255,255,.65)';x.font=F(500,32);const t=kgf(r.kg)+' × '+(r.reps||[]).join(', ');x.fillText(t,W-80-x.measureText(t).width,Y);Y+=58});
x.fillStyle='rgba(255,255,255,.18)';x.fillRect(80,H-130,W-160,2);x.fillStyle='rgba(255,255,255,.75)';x.font=F(800,34);x.fillText('Overload',80,H-72);
const nome=(S.perfil.nome||'').split(' ')[0];if(nome){x.font=F(500,32);x.fillStyle='rgba(255,255,255,.55)';x.fillText(nome,W-80-x.measureText(nome).width,H-72)}
return c}
async function openDone(date,dayIdx){const m=$('doneModal'),R=dayResult(date);$('dnTitle').textContent='Treino concluído!';
$('dnSub').textContent=`${R.series} séries · ${fmtInt(R.vol)} kg${R.min?' · '+R.min+' min':''}${R.prs.length?' · '+R.prs.length+(R.prs.length===1?' recorde':' recordes'):''}. Agora é comer e descansar.`;
m.hidden=false;$('dnImg').removeAttribute('src');const c=await workoutCanvas(date,dayIdx);$('dnImg').src=c.toDataURL('image/png');m.dataset.date=date;m.dataset.day=dayIdx}
$('dnClose').addEventListener('click',()=>{$('doneModal').hidden=true});
$('dnShare').addEventListener('click',async()=>{const m=$('doneModal'),c=await workoutCanvas(m.dataset.date,+m.dataset.day);c.toBlob(async b=>{const f=new File([b],'treino-'+m.dataset.date+'.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Meu treino'})}catch(e){}}else{download(b,f.name);toast('Imagem baixada.')}},'image/png')});
$('dnSave').addEventListener('click',async()=>{const m=$('doneModal'),c=await workoutCanvas(m.dataset.date,+m.dataset.day);c.toBlob(b=>download(b,'treino-'+m.dataset.date+'.png'),'image/png')});

/* ---------- resumo da semana ---------- */
const FRASES=['Constância vence intensidade. Semana que vem tem mais.','Músculo se constrói assim: semana após semana.','Mais uma semana no banco. O resultado vem.','Quem aparece toda semana sempre chega lá.'];
function renderResumo(){const box=$('hjResumo'),now=new Date(),wd=(now.getDay()+6)%7;let w=wd===6?0:wd===0?1:-1;
const key='ficha-resumo-'+iso(monday(new Date(now.getTime()-(w>0?7*864e5:0))));if(w<0||LSget(key,false)){box.hidden=true;return}
const mon=monday(new Date());mon.setDate(mon.getDate()-7*w);const a=iso(mon),e=new Date(mon);e.setDate(e.getDate()+7);const b=iso(e);
const regs=S.regs.filter(r=>r.data>=a&&r.data<b),days=new Set(regs.map(r=>r.data)).size,goal=trainDays(S.plan),series=regs.filter(r=>r.ex!=='cardio').reduce((x,r)=>x+(r.reps||[]).length,0),vol=weekVolume(w),volp=weekVolume(w+1),prs=prEvents().filter(r=>r.data>=a&&r.data<b).length;
const ps=sortedPeso(),avg=(lo,hi)=>{const s=ps.filter(p=>p.data>=lo&&p.data<hi);return s.length?s.reduce((x,p)=>x+p.kg,0)/s.length:null},pm=new Date(mon);pm.setDate(pm.getDate()-7);const pa=avg(a,b),pb=avg(iso(pm),a);
if(!regs.length&&pa==null){box.hidden=true;return}
box.hidden=false;box.innerHTML=`<div class="rsh"><div><span class="tag">${w?'Semana passada':'Sua semana'}</span><h3>Resumo de ${dm(a)} a ${dm(iso(new Date(e.getTime()-864e5)))}</h3></div><button class="link" type="button" data-rsok="${key}">Fechar</button></div>
<div class="rsg"><div><b>${days}<small>/${goal}</small></b><span>treinos</span></div><div><b>${series}</b><span>séries</span></div><div><b>${fmtInt(vol)}<small> kg</small></b><span>volume${volp?` (${vol>=volp?'+':''}${Math.round((vol-volp)/volp*100)}%)`:''}</span></div><div><b>${prs}</b><span>${prs===1?'recorde':'recordes'}</span></div>${pa!=null?`<div><b>${esc(kgf(pa))}</b><span>peso médio${pb!=null?` (${pa>=pb?'+':'−'}${esc(gfmt(pa-pb))})`:''}</span></div>`:''}</div>
<p class="msg">${days>=goal?'Meta da semana batida! ':''}${FRASES[(+a.slice(8))%FRASES.length]}</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rsok]');if(b){LSset(b.dataset.rsok,true);$('hjResumo').hidden=true}});

/* ---------- check-in da dieta ---------- */
function checkin(){const c=ajustes().checkin;return c&&c.data===today()?{data:c.data,r:Array.isArray(c.r)?c.r:[],agua:+c.agua||0,calor:!!c.calor}:{data:today(),r:[],agua:0,calor:false}}
let ckT=0;function saveCheckin(c){S.perfil.ajustes=Object.assign(ajustes(),{checkin:c});LSset(AJKEY(),S.perfil.ajustes);clearTimeout(ckT);ckT=setTimeout(()=>{saveAjustes({checkin:c}).catch(()=>{})},900)}
/* meta de água (só bebidas; a comida traz ~20% a mais):
   base = maior valor entre a ingestão adequada por sexo e idade (NASEM/IOM 2004: 3,0 L homens e 2,2 L mulheres a partir de 19 anos; 2,6 e 1,8 L de 14 a 18)
   e 35 ml por kg de peso; + ~0,5 L por hora de treino no dia (ACSM 2007: suor de 0,4 a 1,8 L/h);
   + 0,5 L pra quem quer emagrecer (500 ml antes das refeições: Dennis 2010, Parretti 2015); + 0,5 L em dia quente */
function aguaInfo(){const p=S.perfil,mt=metas(),peso=mt.peso||+p.peso_kg||70,f=p.sexo==='f',idade=+p.idade||25,aj=ajustes(),c=checkin();
const ai=idade<19?(f?1.8:2.6):(f?2.2:3.0),porKg=peso*.035,base=Math.max(ai,porKg);
const tw=(new Date().getDay()+6)%7,d=S.plan[tw],treino=d&&!d.rest?Math.round((aj.tempo||60)/60*.5*4)/4+(d.ex.some(x=>x.id==='cardio')?.25:0):0;
const emag=p.objetivo==='perder'?.5:0,calor=c.calor?.5:0,L=Math.min(6,base+treino+emag+calor),cups=Math.round(L/.25);
const parts=[`${fmtL(base)} de base (${porKg>ai?`35 ml por kg, ${fmtInt(peso)} kg`:`${f?'mulher':'homem'}${idade<19?' de 14 a 18 anos':' adulto'}`})`];
if(treino)parts.push(`${fmtL(treino)} do treino de hoje`);if(emag)parts.push(`${fmtL(emag)} pra emagrecer (500 ml antes das refeições)`);if(calor)parts.push(`${fmtL(calor)} do dia quente`);
return{L:cups*.25,cups,parts,treino}}
const fmtL=v=>String(Math.round(v*100)/100).replace('.',',')+' L';
const aguaMeta=()=>aguaInfo().cups;
function addAgua(n){const c=checkin(),meta=aguaMeta(),antes=c.agua;c.agua=Math.max(0,Math.min(40,c.agua+n));saveCheckin(c);renderAgua();renderHojeAgua();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}if(antes<meta&&c.agua>=meta){toast('<b>Meta de água batida hoje!</b> Seu corpo agradece.','pr');confetti()}}
function aguaEsperado(){const h=new Date(),hr=h.getHours()+h.getMinutes()/60;return Math.max(0,Math.min(1,(hr-7)/(21-7)))}
function renderAgua(){const c=checkin(),inf=aguaInfo(),n=inf.cups,box=$('agua');if(!box)return;
box.innerHTML=`<div class="agh"><b>Água hoje</b><span>${c.agua} de ${n} copos (250 ml) · ${fmtL(c.agua*.25)} de ${fmtL(inf.L)}</span></div><div class="cups">${Array.from({length:Math.max(n,c.agua)},(_,i)=>`<button type="button" class="cup${i<c.agua?' on':''}" data-cup="${i+1}" aria-label="${i+1} ${i?'copos':'copo'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12l-1.6 15.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8z"/><path class="w" d="M7.2 10h9.6l-1 9.2a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8z"/></svg></button>`).join('')}</div>
<div class="obrow agact"><button type="button" class="btn sm" data-agua="2">+ Garrafinha (500 ml)</button><button type="button" class="chip sm${c.calor?'':''}" data-calor="1" aria-pressed="${c.calor}">Dia quente (+0,5 L)</button></div>
<details class="agwhy"><summary>Como a meta é calculada</summary><p>${esc(inf.parts.join(' + '))} = <b>${fmtL(inf.L)}</b> de bebidas. A comida traz uns 20% a mais de água.</p><ul><li>Ficar 2% desidratado (1 kg pra quem pesa 56 kg) já tira força e repetições no treino.</li><li>Creatina não desidrata nem dá câimbra; basta manter a meta do dia.</li><li>Pra emagrecer, 500 ml de água 30 min antes das refeições ajuda a comer um pouco menos.</li><li>Urina clara ou amarelo-claro é o melhor sinal de que está bem hidratado.</li><li>Não precisa passar muito da meta: água demais de uma vez também faz mal.</li></ul></details>`}
// água na tela Hoje, com aviso se estiver atrasado pro horário
function renderHojeAgua(){const box=$('hjAgua');if(!box)return;const c=checkin(),inf=aguaInfo(),n=inf.cups,esp=Math.floor(n*aguaEsperado()),falta=esp-c.agua,pct=Math.min(100,c.agua/n*100);
box.innerHTML=`<div class="hjct"><b>Água hoje</b><span>${c.agua} de ${n} copos · ${fmtL(c.agua*.25)} de ${fmtL(inf.L)}${c.agua>=n?' · meta batida!':''}</span><div class="hjbar"><i style="width:${pct}%"></i></div>${falta>=2&&c.agua<n?`<span class="agwarn">Você se lembrou de beber água? Pelo horário, o ideal era ter uns ${esp} copos. Bebe ${falta>=4?'2 copos':'1 copo'} agora.</span>`:''}</div><div class="obrow"><button class="btn pri" type="button" data-agua="1">+1 copo</button><button class="btn" type="button" data-agua="2">+500 ml</button></div>`}
document.addEventListener('click',e=>{const cp=e.target.closest('[data-cup]');if(cp){const c=checkin(),v=+cp.dataset.cup;addAgua((c.agua===v?v-1:v)-c.agua);return}
const ag=e.target.closest('[data-agua]');if(ag){addAgua(+ag.dataset.agua);return}
const cl=e.target.closest('[data-calor]');if(cl){const c=checkin();c.calor=!c.calor;saveCheckin(c);renderAgua();renderHojeAgua();return}
const mk=e.target.closest('[data-mchk]');if(mk){const c=checkin(),i=+mk.dataset.mchk;c.r=c.r.includes(i)?c.r.filter(x=>x!==i):[...c.r,i];saveCheckin(c);try{navigator.vibrate&&navigator.vibrate(12)}catch(err){}renderMealChecks()}});
// lembretes de água: 2 por dia, no calendário (funciona com o app fechado) e por notificação com o app aberto
const AGMSG=['Você se lembrou de tomar água hoje?','Já bebeu sua água da tarde? Bora pra meta!','Hora de um copo d\'água.','Músculo é 75% água: já bebeu hoje?'];
const aguaHoras=()=>{const h=ajustes().aguaHoras;return Array.isArray(h)&&h.length===2?h:['10:00','16:00']};
function icsAgua(hs){const now=new Date(),stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',url=location.origin+location.pathname,ymd=iso(now).replace(/-/g,'');const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Overload//PT-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
hs.forEach((h,i)=>{const[hh,mm]=h.split(':').map(Number),t=pad(hh)+pad(mm)+'00',e=pad(hh)+pad(Math.min(59,mm+10))+'00';
L.push('BEGIN:VEVENT','UID:agua-'+i+'-'+stamp+'@overload-treino','DTSTAMP:'+stamp,'DTSTART:'+ymd+'T'+t,'DTEND:'+ymd+'T'+e,'RRULE:FREQ=DAILY','SUMMARY:'+AGMSG[i].replace(/[,;]/g,' '),'DESCRIPTION:Marque os copos no Overload: '+url,'URL:'+url,'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+AGMSG[i].replace(/[,;]/g,' '),'TRIGGER:PT0M','END:VALARM','END:VEVENT')});
L.push('END:VCALENDAR');return L.join('\r\n')}
let agT=[];function scheduleAgua(){agT.forEach(clearTimeout);agT=[];const now=new Date();aguaHoras().forEach((h,i)=>{const[hh,mm]=h.split(':').map(Number),t=new Date();t.setHours(hh,mm,0,0);const ms=t-now;
if(ms>0&&ms<864e5)agT.push(setTimeout(()=>{const c=checkin(),n=aguaMeta();if(c.agua<n){const msg=AGMSG[i]+` (${c.agua} de ${n} copos até agora)`;if(document.hidden)notify('Água',msg,'agua');else toast('<b>Água:</b> '+esc(msg))}renderHojeAgua()},ms))})}
function initOptCarousels(){document.querySelectorAll('#meals .meal').forEach(m=>{const box=m.querySelector('.opts'),mi=+m.dataset.mi;if(!box)return;const sel=+box.dataset.sel||0;const o=box.children[sel];if(o)box.scrollLeft=o.offsetLeft-box.offsetLeft;
let t=0;box.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const x=box.scrollLeft+box.clientWidth*.3;let i=0;[...box.children].forEach((c,k)=>{if(c.offsetLeft-box.offsetLeft<=x)i=k});setOpt(mi,i,false)},90)},{passive:true})})}
function setOpt(mi,i,scroll){const m=document.querySelector(`#meals .meal[data-mi="${mi}"]`);if(!m)return;const box=m.querySelector('.opts');m.querySelectorAll('.otab').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',String(k===i))});
const tb=m.querySelector('.otab.on');if(tb&&tb.parentElement)tb.parentElement.scrollTo({left:tb.offsetLeft-tb.parentElement.offsetLeft-12,behavior:RM()?'auto':'smooth'});
if(scroll&&box.children[i])box.scrollTo({left:box.children[i].offsetLeft-box.offsetLeft,behavior:RM()?'auto':'smooth'});const s=LSget('ficha-optsel',{})||{};if(s[mi]!==i){s[mi]=i;LSset('ficha-optsel',s);renderEaten()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-otab]');if(!b)return;const[mi,i]=b.dataset.otab.split(':').map(Number);setOpt(mi,i,true)});
// quanto já comeu hoje (estimado pelas refeições marcadas e pela opção escolhida)
function renderEaten(){const box=$('eaten');if(!box)return;const mt=metas();if(!mt.ok){box.hidden=true;return}const c=checkin(),sel=LSget('ficha-optsel',{})||{};let kc=0,pr=0;
c.r.forEach(mi=>{const os=(S.mealOpts||{})[mi];if(os&&os.length){const o=os[Math.min(+sel[mi]||0,os.length-1)];kc+=o.kcal;pr+=o.prot}});
const ring=(v,max,col,lbl,unit)=>{const R=30,C=2*Math.PI*R,f=Math.min(1,max?v/max:0);return `<div class="ering"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="${R}" fill="none" stroke="var(--mute)" stroke-width="8"/><circle class="ringv" cx="38" cy="38" r="${R}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C*f} ${C}" transform="rotate(-90 38 38)"/></svg><div><b>${fmtInt(Math.round(v))}<small> de ${fmtInt(max)}${unit}</small></b><span>${lbl}</span></div></div>`};
box.hidden=false;box.innerHTML=`<div class="eh"><b>Hoje até agora</b><span>${c.r.length?'pelas refeições marcadas como feitas':'marque "Feita" nas refeições pra acompanhar'}</span></div><div class="erings">${ring(kc,mt.kcal,'#e8590c','calorias',' kcal')}${ring(pr,mt.prot,'#2a9d4b','proteína',' g')}</div>`}
function renderMealChecks(){renderEaten();const c=checkin(),all=document.querySelectorAll('[data-mchk]');all.forEach(b=>{const on=c.r.includes(+b.dataset.mchk);b.setAttribute('aria-pressed',String(on));b.closest('.meal').classList.toggle('eaten',on)});
const t=$('mealProg');if(t)t.textContent=all.length?`${c.r.length} de ${all.length} refeições feitas hoje`:''}

/* ---------- cor da barra do celular ---------- */
const metaTheme=document.querySelector('meta[name=theme-color]');
function setThemeColor(){const v=(location.hash.slice(1)||'hoje'),dark=matchMedia('(prefers-color-scheme: dark)').matches;let c=dark?'#121314':'#ffffff';
if(v==='treino'&&!document.body.classList.contains('authing')){const d=S.plan&&S.plan[S.day];if(d&&!d.rest)c=PL[d.p][0]}if(metaTheme)metaTheme.setAttribute('content',c)}

/* ---------- sem zoom (pinça, duplo toque, Ctrl + roda e Ctrl +/-) ---------- */
['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
window.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0','Add','Subtract'].includes(e.key))e.preventDefault()});
/* ---------- instalar o app ---------- */
let INST=null;const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ua=navigator.userAgent,isAndroid=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua),inApp=/GSA\/|FBAN|FBAV|Instagram|Line\/|; wv\)|WhatsApp/i.test(ua);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST=e;renderInstall()});
window.addEventListener('appinstalled',()=>{INST=null;LSset('ficha-instalado',true);renderInstall();toast('<b>Overload instalado!</b> Agora abra pelo ícone na tela inicial.','pr')});
function installHelp(){if(inApp)return'Você abriu dentro de outro app (Google, Instagram ou WhatsApp), e por aí não dá pra instalar. Toque nos 3 pontinhos e escolha "Abrir no Chrome" (ou copie o link e cole no Chrome).';
if(isIOS)return'No iPhone: abra no Safari, toque em Compartilhar (quadrado com seta) e escolha "Adicionar à Tela de Início".';
if(isAndroid)return'No Chrome: toque nos 3 pontinhos e escolha "Instalar app". Se aparecer a opção "Criar atalho", escolha "Instalar", porque o atalho abre no navegador.';
return'No Chrome ou no Edge: clique no ícone de instalar na barra de endereço, ou nos 3 pontinhos → "Instalar Overload".'}
function renderInstall(){const box=$('hjInstall'),pf=$('pfInstall');const show=!isStandalone();
if(box){const hide=!show||LSget('ficha-inst-fechado','')>=today();box.hidden=hide;if(!hide)box.innerHTML=`<div><b>Instale o Overload</b><span>${INST?'Fica na tela inicial, abre em tela cheia e funciona offline, igual a um app.':esc(installHelp())}</span></div><div class="obrow">${INST?'<button class="btn pri" type="button" data-install="1">Instalar app</button>':''}<button class="btn" type="button" data-install="later">Agora não</button></div>`}
if(pf){pf.hidden=!show;$('pfInstTxt').textContent=INST?'Instale pra ter o ícone na tela inicial e abrir em tela cheia.':installHelp();$('pfInstBtn').hidden=!INST}}
async function doInstall(){if(!INST){toast(esc(installHelp()));return}INST.prompt();try{const r=await INST.userChoice;if(r.outcome==='accepted')INST=null}catch(e){}renderInstall()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-install]');if(!b)return;if(b.dataset.install==='later'){const d=new Date();d.setDate(d.getDate()+7);LSset('ficha-inst-fechado',iso(d));renderInstall();return}doInstall()});
$('pfInstBtn').addEventListener('click',doInstall);
/* ---------- painel rápido do modo treino: série atual com botões grandes ---------- */
const KGSTEP=[-5,-2.5,2.5,5],CARDSTEP=[10,15,20,25,30,45];
function qpState(i){const d=S.plan[S.day],it=d.ex[i];if(!it||!$('sets-'+i))return null;const info=exInfo(it),cur=readSets(i),k=cur.findIndex(s=>!s.ok);
return{it,info,cur,k,n:cur.length,r:rangeOf(it.s),low:+((String(it.s).match(/x\s*(\d+)/)||[0,0])[1])}}
function qpReps(i,k){const el=$('srp-'+i+'-'+k);if(!el)return null;const v=parseInt(el.value);return v>0?v:(parseInt(el.placeholder)||null)}
function renderDots(i,st){const el=$('fd-'+i);if(!el||!st)return;el.innerHTML=st.cur.map((s,j)=>`<i class="${s.ok?'ok':j===st.k?'now':''}${S.dotPop===i+':'+j?' pop':''}"></i>`).join('')+`<span>${st.k<0?'todas as séries feitas':`série ${st.k+1} de ${st.n}`}</span>`;S.dotPop=null}
function renderQP(i){const box=$('qp-'+i);if(!box)return;const st=qpState(i);if(!st){box.innerHTML='';return}renderDots(i,st);
const{info,cur,k,n,r,low}=st,cardio=info.id==='cardio';const card=box.closest('.exr');if(card)card.classList.toggle('started',k!==0);
if(k<0){box.innerHTML=`<div class="qpdone"><b>${cardio?'Cardio feito':'Todas as séries feitas'}</b><span>${todayRegs(info.id).length?'Exercício salvo.':'Toque em Salvar exercício.'}</span></div>`;return}
const kgEl=$('skg-'+i+'-'+k),kg=num(kgEl?kgEl.value:''),reps=qpReps(i,k),rir=cur[k].rir;
if(cardio){box.innerHTML=`<div class="qph"><b>Cardio</b><span>minutos</span></div>
<div class="qprow"><button type="button" class="qb" data-q="${i}:r:-5" aria-label="Menos 5 minutos">−5</button><output class="qv">${reps||'—'}<small>min</small></output><button type="button" class="qb" data-q="${i}:r:5" aria-label="Mais 5 minutos">+5</button></div>
<div class="qchips">${CARDSTEP.map(v=>`<button type="button" class="qc${v===reps?' on':''}" data-q="${i}:rs:${v}">${v}</button>`).join('')}</div>
<button type="button" class="btn pri qgo" data-qdone="${i}:${k}">Concluir cardio</button>`;return}
const top=r.top||Math.max(low,10),from=Math.max(1,(low||top)-1),to=Math.min(from+5,top+1),chips=[];for(let v=from;v<=to;v++)chips.push(v);
box.innerHTML=`<div class="qph"><b>Série ${k+1} de ${n}</b><span>meta: ${esc(String(it_s(st)))}</span></div>
<div class="qlbl">Carga (kg)</div>
<div class="qprow"><button type="button" class="qb sm" data-q="${i}:k:-5" aria-label="Menos 5 kg">−5</button><button type="button" class="qb sm" data-q="${i}:k:-2.5" aria-label="Menos 2,5 kg">−2,5</button><label class="qv qin"><input inputmode="decimal" data-qkg="${i}:${k}" value="${isFinite(kg)?esc(String(kg).replace('.',',')):''}" placeholder="0" aria-label="Carga da série ${k+1} em kg"></label><button type="button" class="qb sm" data-q="${i}:k:2.5" aria-label="Mais 2,5 kg">+2,5</button><button type="button" class="qb sm" data-q="${i}:k:5" aria-label="Mais 5 kg">+5</button></div>
<div class="qlbl">Repetições</div>
<div class="qprow"><button type="button" class="qb" data-q="${i}:r:-1" aria-label="Menos 1 repetição">−</button><output class="qv">${reps||'—'}</output><button type="button" class="qb" data-q="${i}:r:1" aria-label="Mais 1 repetição">+</button></div>
<div class="qchips">${chips.map(v=>`<button type="button" class="qc${v===reps?' on':''}${v>=low&&v<=top?' in':''}" data-q="${i}:rs:${v}">${v}</button>`).join('')}</div>
<div class="qlbl">Quantas ainda dava pra fazer? <span>(opcional)</span></div>
<div class="qrir">${[0,1,2,3].map(v=>`<button type="button" class="qr${rir===v?' on':''}" data-q="${i}:s:${v}" aria-pressed="${rir===v}">${v===3?'3+':v}</button>`).join('')}</div>
<button type="button" class="btn pri qgo" data-qdone="${i}:${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>Concluir série ${k+1}</button>`}
const it_s=st=>st.it.s;
function qpWrite(i,k,field,val){const sv=ses(),st=qpState(i);if(!st)return;const cur=st.cur;
if(field==='kg'){const el=$('skg-'+i+'-'+k);if(el)el.value=String(val).replace('.',',');cur[k].kg=val;for(let j=k+1;j<cur.length;j++)if(!cur[j].ok){cur[j].kg=val;const e2=$('skg-'+i+'-'+j);if(e2)e2.value=String(val).replace('.',',')}}
if(field==='reps'){const el=$('srp-'+i+'-'+k);if(el)el.value=val;cur[k].reps=val}
if(field==='rir')cur[k].rir=cur[k].rir===val?null:val;
sv.ex[st.info.id]=cur;sesSave(sv)}
rows.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(q){const[i,f,v]=q.dataset.q.split(':'),I=+i,st=qpState(I);if(!st||st.k<0)return;const k=st.k;
if(f==='k'){const el=$('skg-'+I+'-'+k),cur=num(el?el.value:''),nv=Math.max(0,Math.round(((isFinite(cur)?cur:0)+(+v))*100)/100);qpWrite(I,k,'kg',nv)}
else if(f==='r'){const cur=qpReps(I,k)||0;qpWrite(I,k,'reps',Math.max(1,Math.min(199,cur+(+v))))}
else if(f==='rs')qpWrite(I,k,'reps',+v);
else if(f==='s')qpWrite(I,k,'rir',+v);
try{navigator.vibrate&&navigator.vibrate(8)}catch(err){}refreshSets(I,S.plan[S.day].ex[I]);if(!RM()){const box=$('qp-'+I),tg=f==='k'?box.querySelector('.qin'):f==='s'?null:box.querySelector('output.qv');if(tg){tg.classList.remove('bump');void tg.offsetWidth;tg.classList.add('bump')}}return}
const dn=e.target.closest('[data-qdone]');if(dn){const[i,k]=dn.dataset.qdone.split(':').map(Number);S.dotPop=i+':'+k;const el=$('srp-'+i+'-'+k);if(el&&!el.value&&el.placeholder)el.value=el.placeholder;const b=document.querySelector(`[data-set="${i}:${k}"]`);if(b)b.click();setTimeout(()=>{const qp=$('qp-'+i);if(qp&&S.focus!=null&&document.body.classList.contains('focusing')){const y=qp.getBoundingClientRect().top+scrollY-((($('focusTop')||{}).offsetHeight)||0)-8;window.scrollTo({top:y,behavior:RM()?'auto':'smooth'})}},60);return}
const tg=e.target.closest('[data-info]');if(tg){const card=tg.closest('.exr'),on=!card.classList.contains('showinfo');card.classList.toggle('showinfo',on);tg.setAttribute('aria-expanded',String(on));tg.textContent=on?'Esconder dicas':'Ver dicas e vídeo do exercício'}});
rows.addEventListener('change',e=>{const q=e.target.closest('[data-qkg]');if(!q)return;const[i,k]=q.dataset.qkg.split(':').map(Number),v=num(q.value);if(isFinite(v)&&v>=0&&v<1000){qpWrite(i,k,'kg',Math.round(v*100)/100);refreshSets(i,S.plan[S.day].ex[i])}});

/* ---------- animações ---------- */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// barra colorida embaixo da anilha escolhida: escorrega até o dia novo, esticando e trocando de cor
let BAR=null;
function placeBar(){const bar=week.querySelector('.weekbar'),pl=week.querySelector(`.plate[data-wd="${S.day}"]`);if(!bar||!pl)return;
const disc=pl.querySelector('.disc'),W=30,x=pl.offsetLeft+(pl.offsetWidth-W)/2,y=pl.offsetTop+pl.offsetHeight-4,c=getComputedStyle(pl).getPropertyValue('--pc').trim(),col=!c||c==='transparent'?'var(--mute2)':c;
bar.style.transform=`translate(${x}px,${y}px)`;bar.style.background=col;
if(BAR&&BAR.day!==S.day&&!RM()&&bar.animate&&Math.abs(BAR.y-y)<4){const x0=BAR.x,lo=Math.min(x0,x),dist=Math.abs(x-x0);
bar.animate([{transform:`translate(${x0}px,${y}px)`,width:W+'px',background:BAR.col},{transform:`translate(${lo}px,${y}px)`,width:(dist+W)+'px',offset:.5},{transform:`translate(${x}px,${y}px)`,width:W+'px',background:col}],{duration:480,easing:'cubic-bezier(.65,0,.35,1)'})}
BAR={day:S.day,x,y,col}}
window.addEventListener('resize',()=>{BAR=null;placeBar();movePill()});
// pílula do menu que desliza até a tela escolhida
function movePill(){const nav=$('nav'),pill=nav&&nav.querySelector('.navpill'),a=nav&&nav.querySelector('a[aria-current=page]');if(!pill)return;if(!a||!a.offsetWidth){pill.style.opacity='0';return}
pill.style.opacity='1';pill.style.width=a.offsetWidth+'px';pill.style.height=a.offsetHeight+'px';pill.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
if(!pill._ready)requestAnimationFrame(()=>{pill._ready=1;pill.classList.add('ready')})}
// números que contam até o valor ao abrir a tela
function countUp(root){if(RM())return;root.querySelectorAll('.fg strong, .rsg b').forEach(el=>{if(el.children.length>1)return;const t=el.textContent,m=t.match(/^([+−-]?)(\d{1,3}(?:\.\d{3})*|\d+)(,\d+)?/);if(!m)return;
const dec=m[3]?m[3].length-1:0,val=parseFloat(m[2].replace(/\./g,'')+(m[3]?'.'+m[3].slice(1):'')),rest=t.slice(m[0].length);if(!(val>0))return;
const t0=performance.now(),D=650;let last=null;const f=now=>{if(!el.isConnected||(last!==null&&el.textContent!==last))return;const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);
last=m[1]+(val*e).toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec})+rest;el.textContent=last;if(k<1)requestAnimationFrame(f);else el.textContent=t};requestAnimationFrame(f)})}

/* ---------- navegação ---------- */
const VIEWS=['hoje','treino','progresso','dieta','dicas','perfil','grupos'];
const NAVORD=['hoje','treino','progresso','dieta','grupos','dicas','perfil'];
let lastView=null;function go(){const h=location.hash.slice(1);const v=VIEWS.includes(h)?h:'hoje';const dir=lastView&&NAVORD.indexOf(v)<NAVORD.indexOf(lastView)?'l':'r';for(const el of document.querySelectorAll('.view')){el.hidden=el.dataset.view!==v;if(!el.hidden&&lastView!==v){el.classList.remove('enter','from-l','from-r');void el.offsetWidth;el.classList.add('enter','from-'+dir);if(lastView&&(v==='hoje'||v==='progresso'))countUp(el);if(!RM()){let n=0;el.querySelectorAll('.meal,.hjbox,.hjpeso:not([hidden]),.card,.hjcard,.exr').forEach(c=>{if(c.offsetParent&&n<14)c.style.setProperty('--d',(n++*45)+'ms')})}}}lastView=v;setThemeColor();requestAnimationFrame(movePill);
for(const a of document.querySelectorAll('#nav a')){if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
window.addEventListener('hashchange',()=>{if(S.focus!=null&&location.hash!=='#treino'){S.focus=null;document.body.classList.remove('focusing');wakeOff()}go();window.scrollTo(0,0)});
function setHello(){const n=S.perfil.nome||(S.user&&S.user.user_metadata&&S.user.user_metadata.nome)||'';
$('hello').textContent=n?`Olá, ${n.split(' ')[0]}.`:'';$('avatar').innerHTML=avatarHTML(S.perfil.foto,n||(S.user&&S.user.email)||'');$('who').textContent=S.store&&S.store.kind==='remote'?S.user.email:'sem conta · salvo neste aparelho'}

/* ---------- carregar ---------- */
function renderAll(){S.plan=planOf();if(S.day==null||S.plan[S.day].rest)S.day=pickDay();renderTreino();renderProg();renderDieta();renderPerfil();renderHoje();setHello();go()}
async function reload(){const d=await S.store.load();S.regs=d.regs;S.peso=d.peso;S.perfil=d.perfil||{};renderAll()}
function setLoading(t){$('boot').hidden=!t;if(t)$('bootTxt').textContent=t}
async function startLocal(){S.store=LocalStore();S.user=null;document.body.classList.remove('authing');await reload();setLoading('');maybeOnboard();G.loaded=true;renderGrupos()}
function maybeOnboard(){scheduleAgua();renderInstall();if(obNeeded()&&!LSget('ficha-ob-pulou',false))startOnboarding();else afterReady();syncDevicePrefs()}
// preferências que antes ficavam só no aparelho passam a ir pra conta (e voltam ao entrar em outro aparelho)
function syncDevicePrefs(){if(!S.store)return;const aj=ajustes(),r=S.perfil.ajustes&&typeof S.perfil.ajustes==='object'?S.perfil.ajustes:{},patch={};
const ob=LSget('ficha-ob-respostas',null);if(ob&&!r.local){patch.local=ob.local||'academia';patch.limites=ob.limites||[]}
if(!r.ob&&(LSget('ficha-ob-pulou',false)||ob||(S.perfil.sexo&&+S.perfil.idade)))patch.ob=ob?'feito':'pulou';
const ic=LSget('ficha-icones',null);if(ic&&!r.icones)patch.icones=ic;const hr=LSget('ficha-hora',null);if(hr&&!r.hora)patch.hora=hr;
if(Object.keys(patch).length)saveAjustes(patch).catch(()=>{});void aj}
function afterReady(){checkShared();if($('shareModal').hidden)checkInvite()}
async function startRemote(user){if(S.user&&S.user.id===user.id&&S.store)return;S.user=user;LSset('ficha-sem-rir',false);LSset('ficha-sem-ajustes',false);S.store=RemoteStore(user.id);document.body.classList.remove('authing');setLoading('Carregando seus dados…');
const tm=setTimeout(()=>setLoading('A conexão está lenta… continue esperando ou confira a internet.'),10000);
try{await S.store.flush();await reload();
const pend=LSget('ficha-nome-pendente',null);if(pend&&!S.perfil.nome){try{await S.store.savePerfil({nome:pend});S.perfil.nome=pend;setHello();renderPerfil()}catch(e){}}LSset('ficha-nome-pendente',null);
clearTimeout(tm);setLoading('');maybeOnboard();loadGroups()}catch(err){clearTimeout(tm);setLoading('');$('netMsg').hidden=false;$('netMsg').textContent='Não deu pra carregar seus dados agora. Confira a internet e recarregue a página.'}}
window.addEventListener('online',async()=>{if(S.store&&S.store.kind==='remote'&&S.store.pending()){const n=await S.store.flush();if(n)await reload()}});
// app instalado antigo abre em #treino: ao abrir o app do zero, começa sempre na tela Hoje
{const nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(standalone&&(!nav||nav.type==='navigate')&&location.hash==='#treino')history.replaceState(null,'',location.pathname+location.search+'#hoje')}
S.day=LSget('ficha-dia',null);S.focus=null;
(async function boot(){
if(!HAS_SB){await startLocal();return}
setLoading('Abrindo…');
sb.auth.onAuthStateChange((ev,session)=>{
if(ev==='PASSWORD_RECOVERY'){S.recovering=true;setLoading('');showAuth('nova');return}
if(S.recovering)return;
if(session&&(ev==='SIGNED_IN'||ev==='INITIAL_SESSION'))setTimeout(()=>startRemote(session.user),0);
if(ev==='SIGNED_OUT'){S.user=null;S.store=null}});
const{data}=await sb.auth.getSession();
if(S.recovering){setLoading('');return}
if(data.session){await startRemote(data.session.user);return}
setLoading('');
if(LSget('ficha-modo',null)==='local'){await startLocal();return}
showAuth('entrar');
})();

/* ---------- app instalável ---------- */
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;let rl=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||rl)return;rl=true;if(S.focus==null&&!document.querySelector('.set.ok'))location.reload();else toast('Versão nova do app pronta: ela entra quando você abrir de novo.')});
window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})})}).catch(()=>{}))}
}
