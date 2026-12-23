const letras={
M:'M1 49V1L11 30L22 1V49',
f:'M14 5C12 -1 6 1 6 10V49M1 21H12',
g:'M17 14V49Q17 66 2 58M17 21C0 -4 -6 58 17 39',
N:'M2 1V49M2 1L21 49V1',
F:'M2 49V2Q10 1 19 2M2 24H15',
A:'M1 49L10 3Q12 -2 13 4L22 49M5 32H18',
E:'M18 2H2V48H19M2 24H15',
P:'M2 49V2C26 -3 27 29 2 28',
O:'M11 1C-2 1 0 19 0 27S-1 50 11 50S22 35 22 26S24 1 11 1Z',
C:'M20 11Q20 1 11 1C0 1 1 16 1 26S0 49 11 49Q20 49 20 39',
V:'M1 1Q4 24 11 48Q14 53 22 1',
S:'M19 10C19 -5 0 -1 2 13C3 23 21 27 20 39C20 53 1 53 1 39',
G:'M20 11Q20 1 11 1C0 1 1 16 1 26S0 49 11 49Q20 49 20 38V28H13',
J:'M16 1V38C16 53 1 53 1 39',
a:'M17 22C16 8 1 10 1 28S4 55 17 43M17 15Q16 29 18 49',
b:'M1 1V48M1 20C18 0 22 34 15 45Q10 53 1 44',
c:'M16 22C16 8 0 9 1 32S16 52 16 40',
d:'M17 1Q16 25 18 49M17 20C0 0 -3 39 5 47Q11 52 17 43',
e:'M2 34Q21 32 16 18C12 7 0 11 1 32Q2 58 17 44',
i:'M2 15V49M2 2V3',í:'M2 15V49M1 6L7 0',
l:'M2 1Q1 27 3 49',j:'M7 14V49Q7 62 -1 60M7 2V3',
m:'M1 14V49M1 22Q13 3 14 23V48M14 22Q27 2 28 24V49',
n:'M1 14V49M1 22Q17 2 17 24V49',
ñ:'M1 14V49M1 22Q17 2 17 24V49M2 5C6 -5 12 11 17 1',
o:'M9 13C-2 13 -2 49 9 49S21 13 9 13Z',
p:'M1 14V61M1 21C17 -1 22 32 15 44Q10 51 1 44',
r:'M1 14V49M1 24Q6 9 14 15',
s:'M15 19C13 7 -3 15 3 24C6 29 17 32 16 41S2 53 1 42',
t:'M6 4V40Q6 53 14 47M0 16H13',
u:'M1 14V38Q1 58 17 41M17 14V49',
v:'M1 14Q3 32 9 49Q13 38 18 14',
z:'M1 15H17L1 48H18'}
letras.é=letras.e+'M8 6L14 0'
letras.ó=letras.o+'M8 6L14 0';letras.ú=letras.u+'M8 6L14 0'
function rotulo(el){
const label=el.textContent.trim()
el.setAttribute('aria-label',label)
el.innerHTML=label.split(' ').map(word=>{
let x=5
const body=Array.from(word).map((ch,i)=>{
const w=({i:4,í:6,l:4,f:13,j:8,m:29,t:15,r:14,J:17})[ch]||(/[A-Z]/.test(ch)?23:18)
const path=letras[ch]
if(!path)throw Error(ch)
let pos=x;x+=w+9
let decor=''
if(!'ocósSzOC'.includes(ch)){
let y=/[A-Zlbf]/.test(ch)?6:19,dx=ch==='d'?17:(ch==='t'||ch==='f')?6:ch==='j'?7:ch==='a'?17:ch==='J'?16:2
if(/^[a-zA-Z]$/.test(ch)&&!"AVevI".includes(ch))decor='<path d="M'+dx+' '+y+' q-2 3 0 6t0 6t0 6t0 6" stroke-width=".72" stroke="#ffebc5" opacity=".85"/><circle cx="'+dx+'" cy="'+(y+26)+'" r=".72" fill="#ffebc5"/>'
}
return '<g transform="translate('+pos+' '+(i%3-1)+') rotate('+(i%2?1:-1)+')"><path d="'+path+'" stroke="currentColor" stroke-width="6.5"/>'+decor+'</g>'
}).join('')
return '<svg aria-hidden="true" viewBox="0 -5 '+x+' 70" style="width:'+x/70+'em" fill="none" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
}).join(' ')
}
Object.assign(letras,{
D:'M2 1V49C31 51 30 0 2 1Z',
I:'M1 2H15M8 2V48M1 48H15',
h:'M2 1V49M2 22Q17 2 17 24V49',
'0':letras.O,'1':'M2 12L12 2V49M4 49H20',
'2':'M1 12C1 -4 23 -2 19 14Q18 21 1 48H20',
'3':'M1 8C11 -7 30 6 10 24C28 23 21 61 1 45',
'4':'M16 49V1L1 33H22',
'5':'M19 2H3L2 23C25 12 26 59 2 46',
'6':'M18 3Q0 11 1 36C1 53 21 53 20 35Q19 17 2 27',
'7':'M1 2H21Q9 24 6 49',
'8':'M11 24C-18 54 41 60 11 24C-14 -6 36 -6 11 24Z',
'9':'M3 48Q21 40 20 15C20 -3 0 -3 1 16Q2 34 19 24',
'.':'M2 48V49'})
function vestir(){
 for(const b of document.querySelectorAll('footer button,.intro button,.tiles button,header button:nth-child(2),dialog button')){
 if(b.closest(".fechaDia")||b.querySelector('.trazo'))continue
 const mini=b.querySelector('small'),icono=b.querySelector('svg')
 const name=Array.from(b.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join('').replace(/[←×]/g,'').trim()
 const texto=document.createElement('span')
 texto.className='trazo'
 texto.textContent=name
 b.setAttribute('aria-label',name+(mini?' '+mini.textContent:''))
 rotulo(texto)
 b.replaceChildren(texto)
 if(icono)b.prepend(icono)
 if(mini){mini.className='trazo fecha';rotulo(mini);b.append(mini)}
 }
}
Object.assign(letras,{
B:'M2 1V49C29 51 25 24 3 24C24 23 23 -2 2 1Z',
R:'M2 49V2C27 -3 26 28 3 26M7 26L21 49',
T:'M0 2H22M11 2V49',
y:'M1 14V35Q1 54 17 39M17 14V49Q17 66 1 58'})
letras.L='M2 1V48H20'
