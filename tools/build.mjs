// Builds the inner pages, sitemap.xml and robots.txt.  Run from the repo folder:  node tools/build.mjs
// New shop opened? Add it to tools/shops.json and run this again: its page, links and sitemap entry are made for you.
import fs from 'fs';
const SITE='https://freshomart.co.in/',TODAY=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
const shops=JSON.parse(fs.readFileSync('tools/shops.json','utf8')),home=fs.readFileSync('index.html','utf8');
const grab=n=>eval(home.match(new RegExp(`const ${n}=(\\[[\\s\\S]*?\\]\\]);`))[1]);
const photos=grab('items'),extra=grab('extra');
// id: [Tamil in English letters, how to pick a good one]
const TIPS={
tomato:['Thakkali','Pick firm, even red ones for cooking this week, and slightly orange ones to keep longer.'],
'small-onion':['Chinna vengayam','Choose dry, papery skin with no green shoots.'],
brinjal:['Kathirikkai','Look for shiny, tight skin and a green stem. A light one has fewer seeds.'],
okra:['Vendakkai','Snap the tip. If it breaks cleanly, it is tender.'],
carrot:['Carrot','Go for firm, bright ones without cracks.'],
drumstick:['Murungakkai','A tender one bends a little and is not too thick.'],
coriander:['Kothamalli','Leaves should be bright green and stand up, not droop.'],
'green-chilli':['Pachai milagai','Choose smooth, glossy ones with the stem still on.'],
potato:['Urulaikizhangu','Avoid green patches and sprouts.'],
'big-onion':['Periya vengayam','The neck should be dry and closed, and the bulb hard.'],
beetroot:['Beetroot','Medium ones with smooth skin cook evenly.'],
radish:['Mullangi','It should feel heavy and firm, not spongy.'],
cabbage:['Muttaikose','Pick a tight, heavy head with crisp outer leaves.'],
cauliflower:['Cauliflower','Look for a compact, creamy white head with fresh green leaves.'],
beans:['Beans','A fresh one snaps in two with a clean sound.'],
'broad-beans':['Avarakkai','Flat, bright pods are tender. Bulging ones are mature.'],
'cluster-beans':['Kothavarangai','Thin, soft green pods have less fibre.'],
'bitter-gourd':['Pavakkai','Choose firm green ones. Yellowing means it is overripe.'],
'snake-gourd':['Pudalangai','Slim, firm ones have softer seeds.'],
'ridge-gourd':['Peerkangai','A light, slim one with green ridges is tender.'],
'bottle-gourd':['Suraikkai','Your nail should mark the skin easily when it is tender.'],
pumpkin:['Manjal poosani','A cut piece should be deep yellow and dry, not slimy.'],
'ash-gourd':['Vellai poosani','A white, powdery coat outside shows it is mature and will store well.'],
cucumber:['Vellarikkai','Firm from end to end, with no soft or yellow spots.'],
capsicum:['Kudaimilagai','Glossy skin and a fresh green stem are good signs.'],
'raw-banana':['Vazhakkai','Keep to hard, fully green ones for cooking.'],
'chow-chow':['Chow chow','Small, firm, light green ones are softer inside.'],
'sweet-potato':['Sakkaravalli kizhangu','Pick firm ones without holes or dark soft spots.'],
yam:['Senai kizhangu','A cut piece should look moist and firm, not dry.'],
ginger:['Inji','Plump, hard pieces with thin smooth skin have more juice.'],
garlic:['Poondu','The bulb should be tight and heavy with dry skin.'],
lemon:['Elumichai','Thin-skinned lemons that give a little are juicier.'],
'curry-leaves':['Kariveppilai','Take dark green sprigs that smell strong when rubbed.'],
mint:['Pudina','Choose bright leaves with no black edges.'],
greens:['Keerai','Buy it the day you cook it, with crisp stems and whole leaves.'],
coconut:['Thengai','Shake it. You should hear water, and the eyes should be dry.'],
banana:['Vazhaipazham','Yellow with small brown spots is sweetest. Greenish ones last longer.'],
mango:['Mambazham','Smell near the stem. A ripe one is fragrant and gives slightly.'],
pomegranate:['Mathulai','A heavy fruit with slightly flat sides is full of seeds.'],
papaya:['Pappali','Mostly yellow skin that gives a little is ready to eat.'],
guava:['Koyya','Light green and just turning yellow, with a sweet smell.'],
watermelon:['Tharpoosani','Look for a creamy yellow patch where it lay on the ground.'],
grapes:['Thiratchai','Stems should be green and the fruit firmly attached.'],
orange:['Orange','Heavy for its size usually means juicy.'],
apple:['Apple','It should be hard, with no dents or wrinkles.'],
'sweet-lime':['Sathukudi','Smooth, yellowish green skin and a heavy feel are best for juice.'],
pineapple:['Annasi','Smell the base. Sweet means ripe, sour means too old.'],
sapota:['Sapotta','Soft with no green under the skin when scratched means ripe.'],
'custard-apple':['Seethapazham','Ready when the segments spread and it feels soft.'],
jackfruit:['Palapazham','Ripe pieces are golden, firm and strongly scented.'],
'black-grapes':['Karuppu thiratchai','A whitish bloom on the skin is natural and shows freshness.'],
muskmelon:['Mulampazham','A sweet smell at the stem end means it is ripe.'],
amla:['Nellikkai','Pick firm, pale green ones without brown marks.'],
fig:['Athipazham','Eat soft ones the same day, as figs spoil quickly.'],
'red-banana':['Sevvazhai','Wait until the skin is deep red and slightly soft.'],
'dragon-fruit':['Dragon pazham','Bright, even skin that gives slightly when pressed.'],
pear:['Perikkai','Press near the stem. If it gives a little, it is ready.'],
kiwi:['Kiwi','Slightly soft is sweet. Hard ones ripen at home in a few days.']};
const all=[...photos,...extra];for(const i of all)if(!TIPS[i[0]])throw Error('Add a tip for '+i[0]);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;'),wa=t=>'https://wa.me/919444555721?text='+encodeURIComponent(t);
const ld=o=>`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...o})}</script>`;
const maps=s=>'https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(`${s.street}, ${s.locality}, Tamil Nadu ${s.pin}`);
export const store=s=>({'@type':'GroceryStore','@id':`${SITE}shops/${s.slug}/#shop`,name:`Fresho Mart ${s.name}`,url:`${SITE}shops/${s.slug}/`,telephone:'+91 94445 55721',image:SITE+'img/og.jpg',parentOrganization:{'@id':SITE+'#org'},address:{'@type':'PostalAddress',...(s.street&&{streetAddress:s.street}),addressLocality:s.locality,addressRegion:'Tamil Nadu',...(s.pin&&{postalCode:s.pin}),addressCountry:'IN'}});
const urls=[['',1]];
function page({path,title,desc,h1,ta,lead,acts,photo,alt,body,crumbs,data=[],end=''}){
  if(title.length>65||desc.length>165)console.warn('long',path,title.length,desc.length);
  const up='../'.repeat(path.split('/').length-1),url=SITE+path,cur=p=>path.startsWith(p)?' aria-current="page"':'';urls.push([path]);
  const trail=[['Home',''],...crumbs];
  fs.mkdirSync(path,{recursive:true});
  fs.writeFileSync(path+'index.html',`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#073219">
<meta property="og:type" content="website"><meta property="og:site_name" content="Fresho Mart"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.ico" sizes="48x48"><link rel="icon" type="image/svg+xml" href="${up}img/favicon.svg"><link rel="icon" type="image/png" sizes="96x96" href="${up}img/favicon-96.png"><link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Thambi+2:wght@600;700;800&family=Mukta+Malar:wght@400;600;700&display=swap">
<link rel="stylesheet" href="${up}css/page.css">
${[...data,{'@type':'BreadcrumbList',itemListElement:trail.map(([n,p],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+p}))}].map(ld).join('\n')}
</head>
<body>
<!-- Made by tools/build.mjs: edit there, not here -->
<header class="top dark"><div class="wrap"><a href="${up}"><img src="${up}img/logo-header.svg" width="231" height="50" alt="Fresho Mart home"></a>
<nav aria-label="Main"><a href="${up}vegetables/"${cur('vegetables')}>Vegetables</a><a href="${up}fruits/"${cur('fruits')}>Fruits</a><a href="${up}shops/"${cur('shops')}>Our shops</a></nav>
<a class="btn call" href="tel:+919444555721">Call 94445 55721</a></div></header>
<main>
<div class="head dark"><div class="wrap"><nav class="crumb" aria-label="You are here">${trail.map(([n,p],i)=>i<trail.length-1?`<a href="${up}${p}">${n}</a><span aria-hidden="true">/</span>`:`<span aria-current="page">${n}</span>`).join('')}</nav>
<div><h1>${h1}</h1><p class="ta" lang="ta">${ta}</p><p class="lead">${lead}</p><div class="acts">${acts(up)}</div></div>
<img class="pic" src="${up}img/${photo}" width="800" height="600" alt="${alt}" fetchpriority="high"></div></div>
${body(up)}
</main>
<footer class="dark"><div class="wrap"><nav aria-label="More pages"><a href="${up}">Home</a><a href="${up}vegetables/">Vegetable names</a><a href="${up}fruits/">Fruit names</a>${shops.map(s=>`<a href="${up}shops/${s.slug}/">${s.name} shop</a>`).join('')}</nav>
<p>© 2026 Fresho Mart</p><p class="credit">Developed by <a target="_blank" rel="noopener" href="https://thinkthroughtechnology.in/">Think Through Technology</a></p></div></footer>
<div class="float"><a target="_blank" rel="noopener" href="${wa('Hello Fresho Mart, I have a question.')}" aria-label="WhatsApp Fresho Mart"><svg viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg></a><a href="tel:+919444555721" aria-label="Call Fresho Mart"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></a></div>
${end}</body>
</html>
`)}
const list=up=>`<a class="btn" href="${up}#produce">Make a shopping list</a>`,where=shops.map(s=>s.name).join(' and ');
const words=([id,,ta])=>`<p class="nm"><span lang="ta">${ta}</span> (${TIPS[id][0]})</p><p class="tip">${TIPS[id][1]}</p>`;
for(const [k,path,one,many,tamil,photo,alt] of [['v','vegetables/','Vegetable','vegetables','காய்கறிகளின் பெயர்கள்','farm-basket.jpg','Basket of brinjal, okra, chillies, tomatoes and drumstick'],['f','fruits/','Fruit','fruits','பழங்களின் பெயர்கள்','hero.webp','Bananas, mangoes, papaya and pomegranate']]){
  const a=photos.filter(i=>i[3]===k),b=extra.filter(i=>i[3]===k),n=a.length+b.length;
  page({path,title:`${one} Names in Tamil and English | Fresho Mart`,desc:`${n} ${many} with their Tamil and English names, and a simple tip to pick a fresh one at the shop. From Fresho Mart, Tamil Nadu.`,
    h1:`${one} names in Tamil and English`,ta:tamil,lead:`${n} common ${many} with their Tamil names, how to say them, and how to pick a fresh one.`,acts:list,photo,alt,crumbs:[[one+' names',path]],
    body:up=>`<section><div class="wrap"><h2>Everyday ${many}</h2><ul class="goods">${a.map(i=>`<li><img src="${up}img/${i[0]}.jpg" width="420" height="420" alt="${i[1]} (${i[2]})" loading="lazy"><h3>${i[1]}</h3>${words(i)}</li>`).join('\n')}</ul></div></section>
<section><div class="wrap"><h2>More ${many}</h2><ul class="rows">${b.map(i=>`<li><h3>${i[1]}</h3>${words(i)}</li>`).join('\n')}</ul></div></section>
<div class="dark end"><div class="wrap"><h2>Buy fresh ${many} from Fresho Mart</h2><p>Our shops are open in ${where}. Send your list on WhatsApp and we’ll reply with today’s price and what’s in the shop.</p><div class="acts">${list(up)}<a class="btn line" href="${up}shops/">Find a shop</a></div></div></div>`});
}
const D='Ariyalur,Chengalpattu,Chennai,Coimbatore,Cuddalore,Dharmapuri,Dindigul,Erode,Kallakurichi,Kancheepuram,Kanniyakumari,Karur,Krishnagiri,Madurai,Mayiladuthurai,Nagapattinam,Namakkal,Nilgiris,Perambalur,Pudukkottai,Ramanathapuram,Ranipet,Salem,Sivaganga,Tenkasi,Thanjavur,Theni,Thoothukudi,Tiruchirappalli,Tirunelveli,Tirupathur,Tiruppur,Tiruvallur,Tiruvannamalai,Tiruvarur,Vellore,Viluppuram,Virudhunagar'.split(',');
page({path:'shops/',title:'Vegetable and Fruit Shops in Tamil Nadu | Fresho Mart',desc:`Fresho Mart vegetable and fruit shops are open in ${where}, with 200 shops planned across Tamil Nadu. Find a shop or ask for one in your town.`,
  h1:'Fresho Mart shops in Tamil Nadu',ta:'தமிழ்நாட்டில் எங்கள் காய்கறி, பழக் கடைகள்',lead:`Open now in ${where}. We plan 200 shops across Tamil Nadu.`,acts:()=>`<a class="btn" href="#ask">Ask for a shop in your town</a>`,photo:'farm-field.jpg',alt:'Rows of vegetable plants on a farm at sunrise',crumbs:[['Our shops','shops/']],data:[{'@graph':shops.map(store)}],
  body:up=>`<section><div class="wrap"><h2>Open now</h2><div class="two">${shops.map(s=>`<div class="card"><h3>${s.name}</h3><p lang="ta">${s.ta}</p><p>${s.street?`${s.street}, ${s.locality} ${s.pin}, `:''}${s.district}</p><a class="btn deep" href="${s.slug}/">See the ${s.name} shop</a></div>`).join('')}</div></div></section>
<section id="ask"><div class="wrap"><div class="card"><h2>Want Fresho Mart in your town?</h2><p>Choose your district and send us your request on WhatsApp.</p><form class="ask" id="f"><select id="d" aria-label="Your district" required><option value="">Choose your district</option>${D.map(d=>`<option>${d}</option>`).join('')}</select><button class="btn deep">Ask on WhatsApp</button></form></div></div></section>`,
  end:`<script>
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const a=document.createElement('a');a.href='https://wa.me/919444555721?text='+encodeURIComponent('Hello Fresho Mart, please open a shop in '+document.getElementById('d').value+' district. My town is: ');a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()});
</script>
`});
for(const s of shops)page({path:`shops/${s.slug}/`,title:`Vegetable and Fruit Shop in ${s.locality} | Fresho Mart`,desc:`Fresh vegetables and fruits in ${s.name} (${s.also}). Send your list to Fresho Mart on WhatsApp and get today’s price. Call 94445 55721.`,
  h1:`Fresh vegetables and fruits in ${s.name}`,ta:`${s.ta} காய்கறி, பழக் கடை`,lead:`Fresho Mart is open in ${s.name}, ${s.district}. Naturally grown vegetables and fruits, with no chemicals added.`,acts:list,photo:s.photo+'.jpg',alt:s.photo==='tomato'?'Fresh tomatoes':'Ripe mangoes',crumbs:[['Our shops','shops/'],[s.name,`shops/${s.slug}/`]],data:[store(s)],
  body:up=>`<section><div class="wrap"><div class="two"><div class="card"><h2>Visit the shop</h2><p>${s.street?`${s.street},<br>${s.locality}, Tamil Nadu ${s.pin}`:`${s.name}, ${s.district}, Tamil Nadu`}</p><p>The town is also spelt ${s.also}.</p>${s.street?`<a class="btn deep" target="_blank" rel="noopener" href="${maps(s)}">Open in Google Maps</a>`:`<a class="btn deep" target="_blank" rel="noopener" href="${wa(`Hello Fresho Mart, please share directions to your ${s.name} shop.`)}">Ask for directions</a>`}</div>
<div class="card"><h2>Check before you come</h2><p>Stock and prices change every day. Call or WhatsApp us for today’s price, timings and what has come in.</p><a class="btn deep" href="tel:+919444555721">Call 94445 55721</a></div></div></div></section>
<section><div class="wrap"><h2>What you can ask for</h2><p class="sub">These are some of the vegetables and fruits on our list. See all the <a href="${up}vegetables/">vegetables</a> and <a href="${up}fruits/">fruits</a>.</p><ul class="goods">${photos.slice(0,8).map(i=>`<li><img src="${up}img/${i[0]}.jpg" width="420" height="420" alt="${i[1]}" loading="lazy"><h3>${i[1]}</h3><p class="nm" lang="ta">${i[2]}</p></li>`).join('\n')}</ul></div></section>
<section><div class="wrap"><h2>Common questions</h2><dl class="qa"><div><dt>How do I order?</dt><dd>Add items to a list on this website and send it on WhatsApp. We reply with today’s price and what’s in the shop.</dd></div><div><dt>Can I buy in bulk?</dt><dd>Yes, ask us about bulk orders. Tell us the items, quantity and date on WhatsApp or by phone.</dd></div></dl></div></section>`});
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u])=>`<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${SITE}sitemap.xml\n`);
// Home page data for Google
const org={'@type':'Organization','@id':SITE+'#org',name:'Fresho Mart',url:SITE,logo:SITE+'img/icon-512.png',telephone:'+91 94445 55721',description:`Vegetable and fruit shops in ${where}, Tamil Nadu.`};
const g=ld({'@graph':[org,{'@type':'WebSite','@id':SITE+'#site',name:'Fresho Mart',url:SITE,publisher:{'@id':SITE+'#org'}},...shops.map(store)]});
fs.writeFileSync('index.html',home.replace(/<script type="application\/ld\+json">.*?<\/script>/s,()=>g));
console.log(urls.length,'pages');
