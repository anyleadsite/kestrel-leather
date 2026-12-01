(() => {
"use strict";
const BRAND = "Kestrel";
/* ---------- Leather colours ---------- */
const C = {
  black:   {n:"Black",    b:"#1f1f21", l:"#4a4a4f", d:"#0a0a0b", s:"#7d7d83", i:"#2c2c30"},
  tan:     {n:"Tan",      b:"#a8713f", l:"#d29c64", d:"#744620", s:"#f3dcb8", i:"#8c5a2e"},
  chestnut:{n:"Chestnut", b:"#6b3820", l:"#97583a", d:"#40200f", s:"#dba57f", i:"#55291a"},
  navy:    {n:"Navy",     b:"#1e2a44", l:"#3e5280", d:"#0f1627", s:"#9fb2da", i:"#18213a"},
  olive:   {n:"Olive",    b:"#4b512c", l:"#737b45", d:"#2b2f17", s:"#c8cb92", i:"#3b4022"},
  oxblood: {n:"Oxblood",  b:"#5b1a20", l:"#8a343c", d:"#330b0f", s:"#dc979c", i:"#471318"},
  cognac:  {n:"Cognac",   b:"#8e4a1f", l:"#bf6f3d", d:"#5a2b0c", s:"#f2c59c", i:"#73391a"}
};

/* ---------- Catalogue ---------- */
const CATS = {
  magnetic:   {n:"Magnetic Wallets", short:"Magnetic", blurb:"Magnet-closure wallets and MagSafe-compatible carry that snap shut and stay shut.", bg:["#c9c6c0","#9d9890"]},
  slim:       {n:"Ultra Slim", short:"Ultra Slim", blurb:"Front-pocket wallets under 8mm thick. Fewer cards, nothing wasted.", bg:["#b9c1c9","#7f8a96"]},
  long:       {n:"Long Wallets", short:"Long Wallets", blurb:"Full-length wallets with room for a phone, notes and a boarding pass.", bg:["#cdbfae","#8d7660"]},
  travel:     {n:"Travel", short:"Travel", blurb:"Passport holders and organisers built for airport queues.", bg:["#b8bfae","#7b8569"]},
  accessories:{n:"Accessories", short:"Accessories", blurb:"Key organisers, tracker loops and the kit to keep leather looking right.", bg:["#d2c6bd","#9b8579"]}
};
const P = [
  {id:"vela-magsafe", name:"Vela™ MagSafe Wallet", cat:"magnetic", type:"magsafe", tag:"MagSafe", sub:"Snaps on. Stays on.", price:69, compare:85, colors:["black","tan","navy","chestnut"], rating:4.9, reviews:812, badge:"Best seller",
   desc:"A three-card leather wallet with an N52 magnet ring that locks to the back of any MagSafe iPhone. Pull it off with your thumb, flick a card out and snap it back on.",
   features:["Holds 3–5 cards plus folded notes","N52 magnet ring rated at 900g pull","Thumb slot for one-handed access","Edges burnished and hand-painted"], dims:"95 × 65 × 6 mm", weight:"38 g", cap:"3–5 cards"},
  {id:"vela-modular", name:"Vela™ Modular Wallet", cat:"magnetic", type:"bifold", tag:"Modular", sub:"Two wallets in one.", price:79, colors:["black","chestnut","olive"], rating:4.8, reviews:436, badge:"New",
   desc:"A full bifold with a detachable magnetic card sleeve. Take the whole thing to work, or just the sleeve to the gym.",
   features:["Detachable sleeve holds 4 cards","Bifold holds 8 cards plus notes","Concealed magnets, no clasps","Full-grain leather, vegetable tanned"], dims:"112 × 90 × 12 mm", weight:"72 g", cap:"8–12 cards"},
  {id:"orbit-clip", name:"Orbit Money Clip", cat:"magnetic", type:"clip", tag:"Money clip", sub:"Cash, sorted.", price:49, colors:["black","tan","cognac"], rating:4.7, reviews:298,
   desc:"A slim bifold with a sprung stainless-steel clip on the outside. Notes go under the clip, cards go inside.",
   features:["Spring-steel clip holds up to 20 notes","4 card slots inside","Brushed stainless hardware","Rounded corners for pocket wear"], dims:"108 × 78 × 9 mm", weight:"58 g", cap:"4–6 cards"},
  {id:"orbit-trifold", name:"Orbit Trifold", cat:"magnetic", type:"trifold", tag:"Trifold", sub:"For trifold loyalists.", price:59, compare:72, colors:["black","chestnut","navy"], rating:4.8, reviews:221,
   desc:"A classic trifold slimmed down with skived leather and a magnetic closure so it never springs open in your pocket.",
   features:["9 card slots and an ID window","Magnetic closure","Skived leather keeps it under 15mm","Full-length note compartment"], dims:"115 × 90 × 14 mm", weight:"80 g", cap:"9–12 cards"},
  {id:"edge-sleeve", name:"Edge Card Sleeve", cat:"slim", type:"sleeve", tag:"Card sleeve", sub:"The thinnest thing we make.", price:35, colors:["black","tan","oxblood","navy","olive"], rating:4.9, reviews:964, badge:"Best seller",
   desc:"One piece of leather, folded and hand-stitched. A thumb notch pushes your most-used card up first.",
   features:["Holds 2–6 cards","Thumb notch for quick access","Saddle-stitched with waxed thread","Gets softer and darker with use"], dims:"100 × 70 × 4 mm", weight:"18 g", cap:"2–6 cards"},
  {id:"edge-bifold", name:"Edge Slim Bifold", cat:"slim", type:"slimbifold", tag:"Slim", sub:"Bifold, minus the bulk.", price:45, colors:["black","chestnut","tan"], rating:4.8, reviews:540,
   desc:"Four card slots and a full note section in a bifold that sits flat in a front pocket.",
   features:["4 card slots plus 2 hidden pockets","Full-length note compartment","Skived to 0.8mm at the folds","Fits front or back pocket"], dims:"110 × 85 × 8 mm", weight:"46 g", cap:"4–8 cards"},
  {id:"fold-minimal", name:"Fold Minimalist", cat:"slim", type:"minimal", tag:"Minimal", sub:"Folded from one hide.", price:39, colors:["tan","black","olive"], rating:4.6, reviews:187,
   desc:"An origami-style wallet folded from a single panel of leather with no internal seams.",
   features:["Holds 6 cards and folded cash","Single-panel construction","No internal stitching to fail","Fits a front jeans pocket"], dims:"100 × 72 × 7 mm", weight:"30 g", cap:"4–6 cards"},
  {id:"atlas-long", name:"Atlas Long Wallet", cat:"long", type:"long", tag:"Long", sub:"Everything, in one place.", price:89, colors:["black","chestnut","oxblood"], rating:4.9, reviews:358, badge:"Best seller",
   desc:"A full-length wallet that keeps notes flat and holds a phone, a passport and twelve cards.",
   features:["12 card slots","Two full-length note compartments","Fits phones up to 6.7\"","Embossed check pattern"], dims:"190 × 95 × 16 mm", weight:"140 g", cap:"12+ cards", pattern:"check"},
  {id:"atlas-zip", name:"Atlas Zip Phone Wallet", cat:"long", type:"long", tag:"Phone", sub:"Zip it, forget it.", price:99, compare:119, colors:["black","navy","cognac"], rating:4.7, reviews:203,
   desc:"A zip-around long wallet with a coin pocket and a padded phone compartment.",
   features:["YKK metal zip on three sides","Padded phone compartment","Coin pocket with its own zip","10 card slots"], dims:"195 × 100 × 22 mm", weight:"168 g", cap:"10 cards + phone", zip:true},
  {id:"folio-chevron", name:"Folio Chevron Long", cat:"long", type:"long", tag:"Long", sub:"Quilted, full-length.", price:95, colors:["black","oxblood","olive"], rating:4.8, reviews:149, badge:"New",
   desc:"Our long wallet with a hand-pressed chevron quilting on the cover and a slim profile inside.",
   features:["Chevron quilting, pressed by hand","10 card slots","Two note compartments","Burnished and painted edges"], dims:"188 × 94 × 14 mm", weight:"132 g", cap:"10 cards", pattern:"chevron"},
  {id:"voyager-passport", name:"Voyager Passport Wallet", cat:"travel", type:"passport", tag:"Travel", sub:"For travel without limits.", price:79, colors:["tan","black","navy","olive"], rating:4.9, reviews:477, badge:"Best seller",
   desc:"Passport, boarding pass, cards and a pen in one cover that slides into a jacket pocket.",
   features:["Fits all passport sizes","Boarding-pass sleeve","4 card slots and a SIM slot","Pen loop"], dims:"140 × 100 × 12 mm", weight:"94 g", cap:"Passport + 4 cards"},
  {id:"voyager-organizer", name:"Voyager Travel Organizer", cat:"travel", type:"organizer", tag:"Travel", sub:"The whole trip, zipped.", price:119, compare:139, colors:["black","chestnut","navy"], rating:4.8, reviews:132,
   desc:"A zip-around organiser for two passports, tickets, currency, cards and a pen.",
   features:["Holds 2 passports","8 card slots","Currency pocket with zip","Metal YKK zip"], dims:"230 × 120 × 25 mm", weight:"210 g", cap:"2 passports + 8 cards", zip:true},
  {id:"key-folio", name:"Keyring Folio", cat:"accessories", type:"keyfolio", tag:"Keys", sub:"Keys, sorted.", price:39, colors:["tan","black","chestnut","navy"], rating:4.8, reviews:612, badge:"Best seller",
   desc:"Stacks up to eight keys inside a leather cover so they stop scratching your phone.",
   features:["Holds 2–8 keys","Stainless screw posts","Snap closure","Detachable car-key loop"], dims:"85 × 45 × 18 mm", weight:"34 g", cap:"2–8 keys"},
  {id:"key-pouch", name:"Key Pouch Mini", cat:"accessories", type:"keypouch", tag:"Keys", sub:"A pouch for the small stuff.", price:29, colors:["black","oxblood","tan"], rating:4.6, reviews:88,
   desc:"A small zipped pouch with a key ring, for keys, earbuds and loose coins.",
   features:["Metal zip","Split ring and lobster clasp","Fits most earbud cases","Lined interior"], dims:"100 × 70 × 20 mm", weight:"26 g", cap:"Keys + earbuds"},
  {id:"tag-loop", name:"Tracker Loop", cat:"accessories", type:"tagloop", tag:"Tracker", sub:"Find your bag, not your keys.", price:25, colors:["black","tan","navy","olive"], rating:4.7, reviews:256,
   desc:"A leather loop that holds a coin-sized Bluetooth tracker and clips to keys or bags.",
   features:["Fits common coin-sized trackers","Press-stud closure","Brass split ring","Tracker not included"], dims:"80 × 40 × 10 mm", weight:"12 g", cap:"1 tracker"},
  {id:"care-kit", name:"Leather Care Kit", cat:"accessories", type:"carekit", tag:"Care", sub:"Keep it supple.", price:22, colors:["tan"], rating:4.9, reviews:174,
   desc:"Beeswax conditioner, a horsehair brush and a cotton cloth. One application every three months is enough.",
   features:["60ml beeswax conditioner","Horsehair brush","Lint-free cotton cloth","Works on all our leathers"], dims:"90 mm tin", weight:"140 g", cap:"About 40 uses"}
];
const byId = id => P.find(p => p.id === id);

/* ---------- SVG artwork ---------- */
let uidN = 0;
const uid = () => "k" + (++uidN);
const rect = (w,h,r,attrs="") => `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}" ${attrs}/>`;
function leatherDefs(u,c){
  return `<defs>
  <linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.l}"/><stop offset=".45" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></linearGradient>
  <linearGradient id="i${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.i}"/><stop offset="1" stop-color="${c.d}"/></linearGradient>
  <linearGradient id="m${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset=".5" stop-color="#a9aaa8"/><stop offset="1" stop-color="#e2e2df"/></linearGradient>
  <filter id="n${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.4 1.1"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="s${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>`;
}
// A leather panel: body + grain + sheen + stitch
function panel(u,c,w,h,r,{stitch=true,inset=11,fill}={}){
  return `${rect(w,h,r,`fill="${fill||`url(#g${u})`}"`)}
  ${rect(w,h,r,`fill="#000" opacity=".22" filter="url(#n${u})"`)}
  ${rect(w-3,h-3,r,`fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="1.5"`)}
  ${stitch?rect(w-inset*2,h-inset*2,Math.max(r-inset/2,3),`fill="none" stroke="${c.s}" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="6 5"`):""}`;
}
const shadow = (u,w,h,dy) => `<ellipse cx="0" cy="${dy}" rx="${w*0.52}" ry="${h}" fill="#000" opacity=".35" filter="url(#s${u})"/>`;
const mono = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".55"><circle r="13" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.4"/><text y="5" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="14" fill="#000" fill-opacity=".38">K</text></g>`;
const plate = (u,x,y) => `<g transform="translate(${x} ${y})"><rect x="-17" y="-9" width="34" height="18" rx="4" fill="url(#m${u})"/><text y="4.5" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="11" fill="#555">K</text></g>`;
function pattern(kind,w,h,c){
  let out="";
  if(kind==="check"){
    for(let x=-w/2+20;x<w/2-10;x+=34) out+=`<line x1="${x}" y1="${-h/2+14}" x2="${x}" y2="${h/2-14}" stroke="${c.d}" stroke-opacity=".55" stroke-width="2"/><line x1="${x+3}" y1="${-h/2+14}" x2="${x+3}" y2="${h/2-14}" stroke="${c.l}" stroke-opacity=".35" stroke-width="1"/>`;
    for(let y=-h/2+24;y<h/2-10;y+=34) out+=`<line x1="${-w/2+14}" y1="${y}" x2="${w/2-14}" y2="${y}" stroke="${c.d}" stroke-opacity=".55" stroke-width="2"/><line x1="${-w/2+14}" y1="${y+3}" x2="${w/2-14}" y2="${y+3}" stroke="${c.l}" stroke-opacity=".35" stroke-width="1"/>`;
  } else if(kind==="chevron"){
    for(let y=-h/2+34;y<h/2-20;y+=30) out+=`<polyline points="${-w/2+16},${y-18} 0,${y+10} ${w/2-16},${y-18}" fill="none" stroke="${c.d}" stroke-opacity=".6" stroke-width="2.4"/><polyline points="${-w/2+16},${y-15} 0,${y+13} ${w/2-16},${y-15}" fill="none" stroke="${c.l}" stroke-opacity=".35" stroke-width="1.2"/>`;
  }
  return `<g>${out}</g>`;
}
const zip = (w,h,r) => `${rect(w-6,h-6,r,`fill="none" stroke="#c9c9c5" stroke-width="3.5" stroke-dasharray="2 2.2"`)}<rect x="${w/2-18}" y="${-h/2+14}" width="10" height="26" rx="3" fill="#d5d5d2" stroke="#888" stroke-width=".8"/>`;

function front(p,ck,u){
  const c=C[ck]; let w,h,r=16,extra="",inner="";
  switch(p.type){
    case "magsafe": w=250;h=320;r=22; extra=`<circle r="72" fill="none" stroke="${c.d}" stroke-opacity=".6" stroke-width="5"/><circle r="72" fill="none" stroke="${c.l}" stroke-opacity=".35" stroke-width="1.5" transform="translate(1.5 1.5)"/>${mono(0,0,1.6)}<path d="M-40 ${-h/2} q40 46 80 0" fill="${c.d}" opacity=".55"/>`; break;
    case "bifold": w=340;h=270; extra=`<rect x="${-w/2}" y="${-h/2}" width="22" height="${h}" fill="#000" opacity=".22" rx="10"/>${plate(u,w/2-46,h/2-34)}`; break;
    case "clip": w=330;h=250; extra=`<rect x="${-w/2}" y="${-h/2}" width="22" height="${h}" fill="#000" opacity=".22" rx="10"/><g><rect x="20" y="${-h/2-14}" width="70" height="${h+28}" rx="14" fill="url(#m${u})" stroke="#8a8a88" stroke-width="1"/><rect x="32" y="${-h/2-6}" width="46" height="${h+12}" rx="9" fill="none" stroke="#fff" stroke-opacity=".6"/></g>`; break;
    case "trifold": w=330;h=250; extra=`<line x1="${-w/6}" y1="${-h/2+4}" x2="${-w/6}" y2="${h/2-4}" stroke="#000" stroke-opacity=".3" stroke-width="2"/><line x1="${w/6}" y1="${-h/2+4}" x2="${w/6}" y2="${h/2-4}" stroke="#000" stroke-opacity=".3" stroke-width="2"/>${plate(u,w/3,h/2-34)}`; break;
    case "sleeve": w=250;h=190;r=14; inner=`<rect x="-105" y="${-h/2-30}" width="210" height="80" rx="10" fill="#e9e6df" stroke="#cfcac0"/><rect x="-105" y="${-h/2-30}" width="210" height="18" fill="#2c4a7a" rx="4"/>`; extra=`<path d="M-38 ${-h/2} a38 38 0 0 0 76 0 z" fill="#e9e6df" stroke="#cfcac0"/>${mono(0,30,1.2)}`; break;
    case "slimbifold": w=300;h=230; extra=`<rect x="${-w/2}" y="${-h/2}" width="18" height="${h}" fill="#000" opacity=".22" rx="9"/>${mono(w/2-40,h/2-40)}`; break;
    case "minimal": w=280;h=200; extra=`<path d="M${-w/2} ${-h/2+60} L${w/2} ${-h/2+60}" stroke="#000" stroke-opacity=".28" stroke-width="2.5"/><path d="M${-w/2+10} ${-h/2+58} q${w/2-10} 20 ${w-20} 0" fill="#000" opacity=".12"/>${mono(0,30,1.2)}`; break;
    case "long": w=220;h=430; extra=(p.pattern?pattern(p.pattern,w,h,c):"")+(p.zip?zip(w,h,r):"")+plate(u,w/2-40,h/2-30); break;
    case "passport": w=270;h=360; extra=`<g opacity=".55"><circle cy="-30" r="44" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="2"/><path d="M-44 -30 h88 M0 -74 v88 M-30 -62 q30 32 0 64 M30 -62 q-30 32 0 64" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.6"/><text y="60" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="5" fill="#000" fill-opacity=".38">PASSPORT</text></g><rect x="-12" y="${h/2-18}" width="24" height="40" rx="8" fill="${c.d}" opacity=".8"/>`; break;
    case "organizer": w=390;h=260; extra=zip(w,h,r)+`<rect x="${-w/2}" y="${-h/2}" width="22" height="${h}" fill="#000" opacity=".2" rx="10"/>${plate(u,w/2-60,h/2-36)}`; break;
    case "keyfolio": w=170;h=290;r=60; inner=`<g transform="translate(0 ${-h/2-8})"><circle r="24" fill="none" stroke="url(#m${u})" stroke-width="7"/><path d="M-10 -10 l-18 -46 h14 l6 14 h8 l-4 -14 h12z" fill="url(#m${u})" stroke="#888" stroke-width=".8" transform="rotate(-18)"/></g>`; extra=`<circle cy="${h/2-60}" r="13" fill="url(#m${u})" stroke="#777" stroke-width="1"/>${mono(0,-20,1.3)}`; break;
    case "keypouch": w=260;h=180;r=40; extra=zip(w,h,r)+mono(-10,10,1.4); inner=`<g transform="translate(${-w/2-14} -40)"><circle r="20" fill="none" stroke="url(#m${u})" stroke-width="6"/></g>`; break;
    case "tagloop": w=150;h=260;r=75; extra=`<circle cy="-28" r="50" fill="#efefed" stroke="#d8d8d4" stroke-width="2"/><circle cy="-28" r="40" fill="#fafaf9"/><circle cy="-28" r="12" fill="#e6e6e3"/><circle cy="${h/2-48}" r="10" fill="url(#m${u})" stroke="#777"/>`; inner=`<g transform="translate(0 ${-h/2-10})"><circle r="22" fill="none" stroke="#c9a85a" stroke-width="6"/></g>`; break;
    case "carekit": return `<g>${shadow(u,300,26,140)}<g><ellipse cx="0" cy="96" rx="150" ry="38" fill="#7d7d7a"/><rect x="-150" y="-10" width="300" height="106" fill="url(#m${u})"/><ellipse cx="0" cy="-10" rx="150" ry="38" fill="#dcdcd9" stroke="#a9a9a6"/><ellipse cx="0" cy="-10" rx="118" ry="28" fill="${c.b}"/><text y="-4" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="18" fill="#f5e7d0" letter-spacing="3" transform="scale(1 .75)">KESTREL</text><text y="50" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="700" font-size="13" fill="#555" letter-spacing="4">LEATHER BALM</text></g><g transform="translate(150 -40) rotate(30)"><rect x="-26" y="-110" width="52" height="150" rx="10" fill="${C.chestnut.b}"/><rect x="-30" y="40" width="60" height="44" rx="6" fill="#d9c7a2"/>${[...Array(9)].map((_,i)=>`<line x1="${-24+i*6}" y1="84" x2="${-26+i*6.5}" y2="110" stroke="#3a2a1c" stroke-width="3"/>`).join("")}</g></g>`;
    default: w=300;h=220;
  }
  return `<g>${shadow(u,w,22,h/2+18)}${inner}<g>${panel(u,c,w,h,r)}${extra}</g></g>`;
}
function open(p,ck,u){
  const c=C[ck];
  const slot=(x,y,w,n,gap=34)=>[...Array(n)].map((_,k)=>`<g transform="translate(${x} ${y+k*gap})"><rect x="${-w/2}" y="0" width="${w}" height="60" rx="6" fill="${c.d}" opacity=".55"/><path d="M${-w/2} 2 h${w}" stroke="${c.l}" stroke-opacity=".6" stroke-width="2"/><path d="M${-w/2+12} 3 h${w-24}" stroke="${c.s}" stroke-opacity=".6" stroke-width="1.3" stroke-dasharray="5 4"/></g>`).join("");
  let W,H,body="";
  if(["long","passport","organizer"].includes(p.type)){
    W = p.type==="long"?200:p.type==="passport"?250:370; H = p.type==="long"?420:p.type==="passport"?340:250;
    const tw=W*2;
    body = `${panel(u,c,tw,H,16,{fill:`url(#i${u})`})}<line x1="0" y1="${-H/2+6}" x2="0" y2="${H/2-6}" stroke="#000" stroke-opacity=".45" stroke-width="3"/>
      ${p.type==="passport"?`<rect x="${-W+30}" y="${-H/2+40}" width="${W-60}" height="${H-80}" rx="8" fill="#3b4e7a"/><text x="${-W/2}" y="0" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-size="12" font-weight="700" fill="#d9c27a" letter-spacing="3">PASSPORT</text>`:slot(-W/2,-H/2+30,W-50,p.type==="long"?6:4,p.type==="long"?52:44)}
      ${slot(W/2,-H/2+30,W-50,p.type==="long"?6:4,p.type==="long"?52:44)}`;
    return `<g>${shadow(u,tw,24,H/2+16)}${body}</g>`;
  }
  if(["keyfolio","keypouch","tagloop"].includes(p.type)){
    // back view with emboss
    return `<g transform="scale(-1 1)">${front(p,ck,u)}</g>`;
  }
  if(p.type==="carekit"){
    return `<g>${shadow(u,340,24,120)}<g transform="translate(-70 10)"><ellipse cx="0" cy="40" rx="120" ry="34" fill="#9a9a97"/><ellipse cx="0" cy="10" rx="120" ry="34" fill="#dcdcd9" stroke="#a9a9a6"/><ellipse cx="0" cy="10" rx="96" ry="24" fill="#e8c98a"/><ellipse cx="-20" cy="6" rx="40" ry="10" fill="#fff" opacity=".35"/></g><g transform="translate(110 30) rotate(-12)"><rect x="-80" y="-50" width="160" height="100" rx="8" fill="#efe9dd"/><path d="M-80 -20 h160 M-80 10 h160" stroke="#ddd3c0" stroke-width="2"/></g></g>`;
  }
  W = p.type==="magsafe"?250:p.type==="sleeve"?250:p.type==="minimal"?280:p.type==="slimbifold"?300:330;
  H = p.type==="magsafe"?320:p.type==="sleeve"?190:p.type==="minimal"?200:250;
  if(p.type==="magsafe"||p.type==="sleeve"){
    return `<g>${shadow(u,W,22,H/2+18)}${panel(u,c,W,H,18,{fill:`url(#i${u})`})}${slot(0,-H/2+26,W-40,p.type==="magsafe"?3:2,52)}<rect x="-90" y="${-H/2-40}" width="180" height="70" rx="9" fill="#e9e6df" transform="rotate(-6)"/></g>`;
  }
  const tw=W*2;
  return `<g>${shadow(u,tw,24,H/2+16)}${panel(u,c,tw,H,16,{fill:`url(#i${u})`})}<line x1="0" y1="${-H/2+6}" x2="0" y2="${H/2-6}" stroke="#000" stroke-opacity=".45" stroke-width="3"/>
   <rect x="${-W+30}" y="${-H/2+34}" width="${W-60}" height="${H-80}" rx="8" fill="#fff" opacity=".14" stroke="${c.s}" stroke-opacity=".5"/>
   ${slot(W/2,-H/2+26,W-50,4,40)}
   ${p.type==="trifold"?`<line x1="${-W/2}" y1="${-H/2+6}" x2="${-W/2}" y2="${H/2-6}" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`:""}</g>`;
}
function piece(p,ck,view,u){
  return view==="open"?open(p,ck,u):front(p,ck,u);
}
/* Full image: square product shot */
function shot(p,ck,view=0,bg){
  const u=uid(); const c=C[ck];
  const tone = bg || ["#efeeeb","#d9d6d0"];
  const isOpen = view===1;
  const wide = isOpen && !["keyfolio","keypouch","tagloop","carekit","magsafe","sleeve"].includes(p.type);
  const s = view===2 ? 1.25 : wide ? (p.type==="organizer"?0.62:p.type==="long"?0.95:0.72) : (p.type==="long"?0.95:p.type==="organizer"?1.05:1.15);
  const rot = view===2?-14: isOpen?0: -4;
  return `<svg viewBox="0 0 600 600" role="img" aria-label="${p.name} in ${c.n}${isOpen?", open":""}" preserveAspectRatio="xMidYMid slice">${leatherDefs(u,c)}
  <defs><radialGradient id="b${u}" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="${tone[0]}"/><stop offset="1" stop-color="${tone[1]}"/></radialGradient></defs>
  <rect width="600" height="600" fill="url(#b${u})"/>
  <g transform="translate(300 ${view===2?310:290}) rotate(${rot}) scale(${s})">${piece(p,ck,isOpen?"open":"front",u)}</g></svg>`;
}
/* Scene: many pieces on a backdrop */
function scene({w=1600,h=900,bg=["#cfcac2","#8d877e"],items=[],overlay=0,deco="",align="xMidYMid slice",label="Product photo"}){
  const u=uid();
  let defs=`<defs><radialGradient id="b${u}" cx=".6" cy=".35" r=".9"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient><linearGradient id="o${u}" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${overlay}"/></linearGradient></defs>`;
  const parts = items.map(it=>{const iu=uid(); const p=byId(it.id); const ck=it.c||p.colors[0];
    return `${leatherDefs(iu,C[ck])}<g transform="translate(${it.x} ${it.y}) rotate(${it.r||0}) scale(${it.s||1})">${piece(p,ck,it.v||"front",iu)}</g>`;}).join("");
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="${align}" role="img" aria-label="${label}">${defs}<rect width="${w}" height="${h}" fill="url(#b${u})"/>${deco}${parts}${overlay?`<rect width="${w}" height="${h}" fill="url(#o${u})"/>`:""}</svg>`;
}
const woodDeco=(w,h,col="#000")=>[...Array(14)].map((_,i)=>`<path d="M0 ${i*h/13} C ${w*.3} ${i*h/13+18}, ${w*.6} ${i*h/13-14}, ${w} ${i*h/13+8}" stroke="${col}" stroke-opacity=".08" stroke-width="3" fill="none"/>`).join("");

/* ---------- Icons ---------- */
const I = {
  search:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  user:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>`,
  bag:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  menu:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  close:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  left:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 5-7 7 7 7"/></svg>`,
  right:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg>`,
  arrow:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`,
  star:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.1 5.5 22l1.7-7.4-5.7-5 7.5-.7z"/></svg>`,
  truck:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
  shield:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>`,
  ret:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 9h12a4 4 0 0 1 0 8H8"/><path d="m8 5-4 4 4 4"/></svg>`,
  ig:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
  fb:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.7-.6Z"/></svg>`,
  tt:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.4 2.4 1.9 4 4.5 4.2v3.3c-1.6 0-3.1-.5-4.4-1.4v6.4A6 6 0 1 1 10 9.5v3.4a2.6 2.6 0 1 0 2.6 2.6V3Z"/></svg>`
};
const logoMark = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="11" fill="#000"/><path d="M13 10v20M13 21l12-11M17 18l9 12" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/></svg>`;
const stars = (n=5) => `<span class="stars" aria-label="${n} out of 5 stars">${I.star.repeat(5)}</span>`;
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

/* ---------- Storage ---------- */
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
let cart = store.get("kestrel-cart", []);
const saveCart = () => { store.set("kestrel-cart", cart); renderCart(); };
const cartCount = () => cart.reduce((a,l)=>a+l.q,0);
const cartTotal = () => cart.reduce((a,l)=>a+byId(l.id).price*l.q,0);
function addToCart(id,c,q=1){
  const line = cart.find(l=>l.id===id&&l.c===c);
  if(line) line.q+=q; else cart.push({id,c,q});
  saveCart(); openDrawer("cart"); toast(`Added to cart`);
}

/* ---------- Shell ---------- */
const NAV = [
  {k:"magnetic"},{k:"slim"},{k:"long"},{k:"travel"},{k:"accessories"},
  {label:"Shop All", href:"#shop"},{label:"Track Your Order", href:"#track"}
];
function header(){
  const items = NAV.map(n=>{
    if(!n.k) return `<div class="nav-item"><a class="top" data-nav="${n.href.slice(1)}" href="${n.href}">${n.label}</a></div>`;
    const cat=CATS[n.k], prods=P.filter(p=>p.cat===n.k), hero=prods[0];
    return `<div class="nav-item"><a class="top" data-nav="${n.k}" href="#${n.k}">${cat.n}</a>
      <div class="mega"><div class="mega-img">${shot(hero,hero.colors[0],0,cat.bg)}</div><div><h4>${cat.n}</h4><ul>${prods.map(p=>`<li><a href="#p-${p.id}">${p.name}</a></li>`).join("")}</ul><a class="shop-all" href="#${n.k}">Shop all ${cat.short.toLowerCase()}</a></div></div></div>`;
  }).join("");
  return `<div class="promo"><div class="inner wrap"><strong>Winter Sale</strong><span class="msg">Up to 25% off selected wallets. Ends in</span><div class="timer" id="timer"></div></div></div>
  <header class="header"><div class="inner wrap">
    <button class="icon-btn burger" data-open="menu" aria-label="Open menu">${I.menu}</button>
    <a class="logo" href="#home" aria-label="${BRAND} Leather Co. home">${logoMark}<span>${BRAND}<small>Leather Co.</small></span></a>
    <nav class="nav" aria-label="Main">${items}</nav>
    <div class="icons"><button class="icon-btn" data-open="search" aria-label="Search">${I.search}</button><a class="icon-btn" href="#login" aria-label="Log in">${I.user}</a><button class="icon-btn" data-open="cart" aria-label="Cart">${I.bag}<span class="cart-count" id="cartCount" hidden>0</span></button></div>
  </div></header>`;
}
function drawers(){
  const mitems = NAV.map(n=> n.k ? `<li><details><summary>${CATS[n.k].n}<span>+</span></summary><ul>${P.filter(p=>p.cat===n.k).map(p=>`<li><a href="#p-${p.id}">${p.name}</a></li>`).join("")}<li><a href="#${n.k}"><b>Shop all</b></a></li></ul></details></li>` : `<li><a href="${n.href}">${n.label}</a></li>`).join("");
  return `<div class="scrim" id="scrim"></div>
  <aside class="drawer drawer--left" id="menu" aria-label="Menu"><div class="drawer-head"><a class="logo" href="#home">${logoMark}<span>${BRAND}<small>Leather Co.</small></span></a><button class="icon-btn" data-close aria-label="Close menu">${I.close}</button></div>
    <div class="drawer-body"><ul class="mnav">${mitems}<li><a href="#login">Log in</a></li></ul>${socials()}</div></aside>
  <aside class="drawer drawer--right" id="cart" aria-label="Cart"><div class="drawer-head"><h3>Your Cart</h3><button class="icon-btn" data-close aria-label="Close cart">${I.close}</button></div>
    <div class="drawer-body" id="cartBody"></div><div class="drawer-foot" id="cartFoot"></div></aside>
  <div class="search-pop" id="search" role="dialog" aria-label="Search"><div class="inner wrap"><div class="search-row"><input id="q" type="search" placeholder="Search our store" autocomplete="off"><button class="icon-btn" data-close aria-label="Close search">${I.close}</button></div><div class="search-results" id="results"></div></div></div>
  <div class="toast" id="toast" role="status"></div>`;
}
const socials = () => `<div class="socials"><a href="https://instagram.com" aria-label="Instagram">${I.ig}</a><a href="https://facebook.com" aria-label="Facebook">${I.fb}</a><a href="https://tiktok.com" aria-label="TikTok">${I.tt}</a></div>`;
function footer(){
  return `<footer class="footer"><div class="inner wrap"><div class="footer-grid">
    <div><a class="logo" href="#home">${logoMark.replace('fill="#000"','fill="#fff"').replace('stroke="#fff"','stroke="#000"')}<span>${BRAND}<small>Leather Co.</small></span></a><p style="margin-top:16px">Full-grain leather wallets and everyday carry, cut and stitched in small batches since 2019.</p>${socials()}</div>
    <div><h5>Support</h5><ul><li><a href="#contact">Contact Us</a></li><li><a href="#faq">FAQ</a></li><li><a href="#returns">Refunds &amp; Returns</a></li><li><a href="#shipping">Shipping</a></li><li><a href="#terms">Terms of Service</a></li><li><a href="#privacy">Privacy Policy</a></li></ul></div>
    <div><h5>Explore</h5><ul><li><a href="#best-sellers">Our best-sellers</a></li><li><a href="#long">Long wallets</a></li><li><a href="#travel">Travel</a></li><li><a href="#accessories">Accessories</a></li><li><a href="#about">About Us</a></li><li><a href="#environment">The Environment</a></li></ul></div>
    <div><h5>Sales</h5><ul><li><a href="#wholesale">Wholesale</a></li><li><a href="#gifting">Corporate Gifting</a></li><li><a href="#sale">On Sale</a></li></ul></div>
    <div><h5>Order Tracking</h5><ul><li><a href="#track">Track Your Order</a></li><li><a href="#login">My Account</a></li><li><a href="#cart">View Cart</a></li></ul></div>
  </div><div class="footer-bottom"><span>© 2026 ${BRAND} Leather Co. All rights reserved. Demo storefront.</span><div class="pay"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>PAYPAL</span><span>APPLE PAY</span></div></div></div></footer>`;
}

/* ---------- Cards ---------- */
function card(p){
  const ck=p.colors[0], cat=CATS[p.cat];
  const sale = p.compare ? `<span class="lbl sale">Save ${Math.round((1-p.price/p.compare)*100)}%</span>` : "";
  const badge = p.badge ? `<span class="lbl ${p.badge==="New"?"new":""}">${p.badge}</span>` : "";
  return `<article class="card"><a class="media" href="#p-${p.id}" aria-label="${esc(p.name)}"><div class="labels">${badge}${sale}</div>${shot(p,ck,0)}<div class="a2">${shot(p,ck,1)}</div></a>
    <button class="btn btn--light quick" data-add="${p.id}" data-c="${ck}">Quick add</button>
    <a href="#p-${p.id}"><h3>${esc(p.name)}</h3></a>
    <div class="rating">${stars()}<span>${p.rating} (${p.reviews})</span></div>
    <div class="row"><span class="price">${p.compare?`<span class="red">${money(p.price)}</span><s>${money(p.compare)}</s>`:money(p.price)}</span><span class="dots">${p.colors.map(k=>`<i style="background:${C[k].b}" title="${C[k].n}"></i>`).join("")}</span></div></article>`;
}
function gearCard(p){
  return `<a class="gear-card" href="#p-${p.id}"><div class="art">${shot(p,p.colors[0],0,["#f4f3f1","#e3e0db"])}</div><div class="body"><span class="tag">${p.tag}</span><h3>${esc(p.name)}</h3><p>${p.sub}</p></div></a>`;
}
function slider(id, inner){
  return `<div class="slider-shell"><button class="arrow prev" data-slide="${id}" data-dir="-1" aria-label="Previous">${I.left}</button><div class="slider" id="${id}" tabindex="0">${inner}</div><button class="arrow next" data-slide="${id}" data-dir="1" aria-label="Next">${I.right}</button></div>`;
}

/* ---------- Views ---------- */
function home(){
  const gear = ["vela-magsafe","vela-modular","voyager-passport","atlas-zip","orbit-trifold","orbit-clip","edge-sleeve","key-folio"].map(byId);
  const heroScene = scene({w:1600,h:1000,bg:["#c7cac8","#8e9290"],overlay:.55,label:"Voyager Passport Wallet in tan, open, next to an Atlas Long Wallet",
    items:[{id:"atlas-long",c:"black",x:470,y:440,r:-16,s:1.15},{id:"voyager-passport",c:"tan",x:1000,y:420,r:6,s:1.15,v:"open"},{id:"edge-sleeve",c:"navy",x:1300,y:760,r:14,s:.9}]});
  const reviewScene = scene({w:1600,h:600,bg:["#3b3631","#121110"],overlay:.35,label:"A row of wallets on a dark desk",
    deco:woodDeco(1600,600,"#fff"),
    items:[{id:"orbit-clip",c:"tan",x:260,y:330,r:-10,s:.9},{id:"edge-bifold",c:"chestnut",x:620,y:300,r:6,s:.95},{id:"vela-magsafe",c:"black",x:960,y:320,r:-4,s:.9},{id:"edge-sleeve",c:"oxblood",x:1290,y:330,r:10,s:1}]});
  const catTile = k => { const p=P.find(x=>x.cat===k); const ck = {magnetic:"black",travel:"tan",long:"chestnut",accessories:"navy",slim:"olive"}[k];
    return `<a class="cat-card" href="#${k}"><div class="art">${scene({w:600,h:800,bg:CATS[k].bg,items:[{id:p.id,c:ck,x:300,y:380,r:-8,s:p.type==="long"?1.05:1.25}],label:CATS[k].n})}</div><span>${CATS[k].short} ${I.arrow}</span></a>`;};
  const giftScene = scene({w:900,h:700,bg:["#e8e2d8","#bfb3a2"],label:"Vela MagSafe Wallet in tan with a gift box",
    deco:`<g transform="translate(600 430) rotate(8)"><rect x="-170" y="-130" width="340" height="260" rx="10" fill="#1c1c1c"/><rect x="-18" y="-130" width="36" height="260" fill="#c8102e"/><rect x="-170" y="-18" width="340" height="36" fill="#c8102e"/><path d="M0 -130 c-40 -70 -110 -40 -70 0 M0 -130 c40 -70 110 -40 70 0" fill="none" stroke="#c8102e" stroke-width="16"/></g>`,
    items:[{id:"vela-magsafe",c:"tan",x:330,y:340,r:-12,s:1.15}]});
  const keyScene = scene({w:900,h:700,bg:["#dfe3e4","#9aa3a6"],label:"Keyring Folio in tan and chestnut",items:[{id:"key-folio",c:"tan",x:360,y:370,r:-14,s:1.25},{id:"key-folio",c:"chestnut",x:600,y:380,r:12,s:1.25}]});
  const comm = [
    {h:"@marco.carries",id:"orbit-trifold",c:"chestnut",bg:["#3c4f72","#1c2638"],deco:""},
    {h:"@thedailyedc",id:"vela-magsafe",c:"black",bg:["#a8703f","#5d3518"],deco:woodDeco(600,750)},
    {h:"@nadia.travels",id:"voyager-passport",c:"olive",bg:["#f1f0ec","#c9c6bf"],deco:`<path d="M0 300 C200 260 300 420 600 340" stroke="#000" stroke-opacity=".08" stroke-width="5" fill="none"/>`},
    {h:"@sam_builds",id:"key-folio",c:"navy",bg:["#4a4a4a","#121212"],deco:""}
  ].map(x=>{const p=byId(x.id);return `<a class="comm-card" href="#p-${p.id}"><div class="art">${scene({w:600,h:750,bg:x.bg,deco:x.deco,items:[{id:x.id,c:x.c,x:300,y:360,r:-10,s:p.type==="keyfolio"?1.3:1.05}],label:`Customer photo of ${p.name}`})}</div><span class="handle">${x.h}</span><span class="pname"><span>${p.name}</span><span>${money(p.price)}</span></span></a>`;}).join("");
  const grainScene = scene({w:800,h:900,bg:["#8e4a1f","#4a220b"],overlay:.6,label:"Close-up of cognac full-grain leather",items:[{id:"edge-bifold",c:"cognac",x:420,y:420,r:-20,s:2.6}]});
  const ageScene = scene({w:800,h:900,bg:["#d8d2c8","#9d958a"],overlay:.6,label:"A new tan wallet beside one aged for two years",items:[{id:"edge-sleeve",c:"tan",x:250,y:380,r:-8,s:1.2},{id:"edge-sleeve",c:"cognac",x:560,y:420,r:8,s:1.2}]});
  const aboutScene = scene({w:900,h:560,bg:["#7a5b45","#2e2017"],overlay:.6,label:"Leather offcuts on a workbench",deco:woodDeco(900,560,"#fff"),items:[{id:"atlas-long",c:"chestnut",x:300,y:260,r:70,s:.9},{id:"edge-bifold",c:"tan",x:640,y:250,r:-12,s:1}]});
  const envScene = scene({w:900,h:560,bg:["#7b8a62","#2f3a22"],overlay:.6,label:"Olive leather wallet among leaves",
    deco:[...Array(9)].map((_,i)=>`<path transform="translate(${80+i*95} ${80+(i%3)*150}) rotate(${i*40})" d="M0 0 C30 -40 80 -40 110 0 C80 40 30 40 0 0Z" fill="#a6b884" opacity=".35"/>`).join(""),
    items:[{id:"fold-minimal",c:"olive",x:450,y:270,r:-8,s:1.2}]});

  return `
  <section class="hero"><div class="hero-art">${heroScene}</div>
    <div class="hero-content"><span class="badge">Restocked</span><h1>Voyager™ Passport Wallet</h1><p>Passport, boarding pass and cards in one jacket-pocket cover.</p><a class="btn btn--light" href="#p-voyager-passport">Shop Now</a></div></section>

  <section class="section-grey slider-sec"><div class="slider-head wrap"><h2 class="h-xl">Gear You'll Love</h2></div>${slider("gear", gear.map(gearCard).join(""))}</section>

  <section class="section-grey banner-sec wrap"><div class="inner"><div class="banner"><div class="bg">${reviewScene}</div>
    <div class="banner-content">${stars()}<p class="big">4,000+ 5-Star<br>Reviews</p><p style="margin:0;font-weight:500">Carried daily by people who notice the details.</p><a class="btn btn--light" href="#best-sellers">Shop Best Sellers</a></div></div></div></section>

  <section class="section-grey cat-sec wrap"><div class="inner"><h2 class="h-xl center">Shop by Category</h2><div class="cat-grid">${["magnetic","travel","long","accessories"].map(catTile).join("")}</div></div></section>

  <section class="section-grey feature-sec wrap"><div class="inner"><div class="feature"><div class="feature-media">${giftScene}</div>
    <div class="feature-text"><span class="eyebrow">Gift-worthy best-seller</span><h2 class="h-lg">Vela™ MagSafe Wallet</h2><p>Three cards, a magnet ring that holds 900g, and a gift box with every order through December.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#p-vela-magsafe">Shop Now</a><a class="btn btn--ghost" href="#gifting">Gifting options</a></div></div></div></div></section>

  <section class="section-grey feature-sec wrap"><div class="inner"><div class="feature rev"><div class="feature-media">${keyScene}</div>
    <div class="feature-text"><span class="eyebrow">Key management made easier</span><h2 class="h-lg">Keyring Folio™</h2><p>Up to eight keys stacked in a leather cover. No more jangling, no more scratched phone screens.</p><a class="btn" href="#p-key-folio">Shop Now</a></div></div></div></section>

  <section class="section-grey quote-sec wrap"><blockquote class="quote">"We started with one sleeve, cut on a kitchen table. Every order since then has paid for better leather and better tools. Thank you for carrying our work."<cite>Daniel Reyes, Founder &amp; Head of Workshop</cite></blockquote></section>

  <section class="section-grey wrap" style="padding-block:10px 40px"><div class="inner"><h2 class="h-xl center">Customer Favourites</h2><div class="community">${comm}</div></div></section>

  <section class="section-grey split-sec wrap"><div class="inner"><div class="center"><p class="h-md" style="margin-bottom:6px">Real. Durable. Handsome.</p><p style="margin:0;color:var(--ink-2)">Full-grain leather from LWG Gold-rated tanneries.</p></div>
    <div class="split"><div class="split-card"><div class="art">${grainScene}</div><h3>Leather that gets<br>better with age</h3><a class="btn btn--light" style="justify-self:start" href="#shop">Shop Now</a></div>
      <div class="split-card"><div class="art">${ageScene}</div><h3>Day one vs. year two</h3><div class="stat"><div><b>1.2mm</b><span>Full-grain hide</span></div><div><b>8 SPI</b><span>Stitch density</span></div><div><b>3 yr</b><span>Warranty</span></div></div></div></div></div></section>

  <section class="section-grey explore-sec wrap"><div class="inner"><h2 class="h-xl center">Explore More</h2><div class="explore">
    <a class="ex-card" href="#about"><div class="art">${aboutScene}</div><small>7 years of quality leather goods</small><h3>About Us</h3><span class="link">Learn More</span></a>
    <a class="ex-card" href="#environment"><div class="art">${envScene}</div><small>Our commitment to</small><h3>The Environment</h3><span class="link">Learn More</span></a></div></div></section>
  ${newsletter()}`;
}
function newsletter(){
  return `<section class="news wrap"><div class="inner"><h2 class="h-lg">Explore with us!</h2><p>Sign up for early access to product drops, restocks and workshop news.</p>
  <form data-form="news"><label class="sr" for="nemail" hidden>Email</label><input id="nemail" type="email" required placeholder="Email address"><button class="btn" type="submit">Submit</button></form><div class="form-msg" aria-live="polite"></div></div></section>`;
}
function pageHero(title, text, crumbs){
  return `<section class="page-hero wrap"><div class="crumbs"><a href="#home">Home</a>${crumbs?` / ${crumbs}`:""} / ${title}</div><h1 class="h-xl">${title}</h1>${text?`<p>${text}</p>`:""}</section>`;
}

let collState = {};
function collection(key){
  let title, text, list;
  if(CATS[key]){ title=CATS[key].n; text=CATS[key].blurb; list=P.filter(p=>p.cat===key); }
  else if(key==="best-sellers"){ title="Best Sellers"; text="The wallets our customers reorder most."; list=P.filter(p=>p.badge==="Best seller"); }
  else if(key==="sale"){ title="On Sale"; text="Winter Sale prices, while stock lasts."; list=P.filter(p=>p.compare); }
  else { title="Shop All"; text="Every wallet and accessory we make, in one place."; list=P.slice(); }
  collState = {base:list, cats:new Set(), colors:new Set(), price:"all", sort:"featured", key};
  const colorsAvail=[...new Set(list.flatMap(p=>p.colors))];
  const catsAvail=[...new Set(list.map(p=>p.cat))];
  return `${pageHero(title,text,`<a href="#shop">Collections</a>`)}
  <div class="wrap"><div class="inner coll">
    <aside class="filters" id="filters">
      ${catsAvail.length>1?`<div><h6>Category</h6>${catsAvail.map(k=>`<label><input type="checkbox" id="f-cat-${k}" data-fcat="${k}"> ${CATS[k].n}</label>`).join("")}</div>`:""}
      <div><h6>Colour</h6><div class="swatches">${colorsAvail.map(k=>`<button class="swatch" data-fcol="${k}" title="${C[k].n}" aria-label="${C[k].n}" style="background:${C[k].b}"></button>`).join("")}</div></div>
      <div><h6>Price</h6>${[["all","All prices"],["0-40","Under $40"],["40-80","$40 – $80"],["80-999","$80 and up"]].map(([v,l])=>`<label><input type="radio" name="price" id="f-price-${v}" value="${v}" ${v==="all"?"checked":""}> ${l}</label>`).join("")}</div>
      <button class="btn btn--ghost" id="clearFilters">Clear filters</button>
    </aside>
    <div><div class="toolbar"><button class="btn btn--ghost filter-toggle" id="filterToggle">Filter</button><span id="count"></span>
      <label>Sort by <select id="sort"><option value="featured">Featured</option><option value="best">Best selling</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="az">Alphabetically, A–Z</option></select></label></div>
      <div class="grid" id="grid"></div></div>
  </div></div>`;
}
function renderGrid(){
  const s=collState; let list=s.base.filter(p=>(!s.cats.size||s.cats.has(p.cat))&&(!s.colors.size||p.colors.some(c=>s.colors.has(c))));
  if(s.price!=="all"){const [a,b]=s.price.split("-").map(Number); list=list.filter(p=>p.price>=a&&p.price<b);}
  const sorts={best:(a,b)=>b.reviews-a.reviews,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,az:(a,b)=>a.name.localeCompare(b.name)};
  if(sorts[s.sort]) list.sort(sorts[s.sort]);
  document.getElementById("count").textContent = `${list.length} product${list.length===1?"":"s"}`;
  document.getElementById("grid").innerHTML = list.length ? list.map(card).join("") : `<p class="no-results">No products match these filters. <a href="#${s.key}" style="text-decoration:underline" id="clear2">Clear filters</a></p>`;
}

let pdpState={};
function product(id){
  const p=byId(id); if(!p) return notFound();
  pdpState={p, c:p.colors[0], q:1, view:0};
  const related=P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat&&x.badge==="Best seller")).slice(0,4);
  const reviews=[["Better than I expected","The leather has already started to darken where my thumb hits it. Stitching is tight and even.","James T., verified buyer"],["Slim and solid","Replaced a bulky bifold. Holds everything I actually use and nothing I don't.","Priya K., verified buyer"],["Bought a second one","Got one for myself, then one for my dad. The box it arrives in makes it an easy gift.","Leon M., verified buyer"]];
  return `<div class="wrap"><div class="inner"><div class="crumbs" style="padding-top:22px"><a href="#home">Home</a> / <a href="#${p.cat}">${CATS[p.cat].n}</a> / ${esc(p.name)}</div>
  <div class="pdp">
    <div class="gallery"><div class="thumbs" id="thumbs"></div><div class="main-img" id="mainImg"></div></div>
    <div class="info">
      <div>${p.badge?`<span class="lbl ${p.badge==="New"?"new":""}" style="display:inline-block;margin-bottom:12px">${p.badge}</span>`:""}<h1>${esc(p.name)}</h1></div>
      <div class="rating">${stars()}<span><b>${p.rating}</b> · ${p.reviews} reviews</span></div>
      <div class="price">${p.compare?`<span class="red">${money(p.price)}</span><s>${money(p.compare)}</s> <span class="lbl sale" style="font-size:11px;vertical-align:middle">Save ${money(p.compare-p.price)}</span>`:money(p.price)}</div>
      <p class="lead">${p.desc}</p>
      <div><div class="opt-label">Colour: <span id="colName">${C[p.colors[0]].n}</span></div><div class="swatches">${p.colors.map((k,i)=>`<button class="swatch ${i?"":"on"}" data-pcol="${k}" title="${C[k].n}" aria-label="${C[k].n}" style="background:${C[k].b}"></button>`).join("")}</div></div>
      <div><div class="opt-label">Personalisation</div><div class="pills"><button class="pill on" data-pers="none">None</button><button class="pill" data-pers="mono">Initials, +$8</button></div></div>
      <div class="buy-row"><div class="qty"><button data-pq="-1" aria-label="Decrease quantity">−</button><span id="pq">1</span><button data-pq="1" aria-label="Increase quantity">+</button></div><button class="btn" id="addBtn">Add to cart · ${money(p.price)}</button></div>
      <button class="btn btn--ghost btn--block" id="buyNow">Buy it now</button>
      <div class="usps"><div>${I.truck}Free shipping over $75</div><div>${I.shield}3-year warranty</div><div>${I.ret}30-day returns</div></div>
      <div class="acc">
        <details open><summary>Features</summary><div class="ac-body"><ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul></div></details>
        <details><summary>Specifications</summary><div class="ac-body"><dl class="spec"><dt>Dimensions</dt><dd>${p.dims}</dd><dt>Weight</dt><dd>${p.weight}</dd><dt>Capacity</dt><dd>${p.cap}</dd><dt>Leather</dt><dd>Full-grain cowhide, 1.2mm</dd><dt>Thread</dt><dd>Waxed polyester, 8 stitches per inch</dd></dl></div></details>
        <details><summary>Shipping &amp; Returns</summary><div class="ac-body">Orders ship within 1–2 business days. Free standard shipping on orders over $75. Unused items can be returned within 30 days. <a href="#shipping" style="text-decoration:underline">Shipping policy</a></div></details>
        <details><summary>Leather care</summary><div class="ac-body">Wipe with a dry cloth. Condition every three months with our <a href="#p-care-kit" style="text-decoration:underline">Leather Care Kit</a>. Keep away from direct heat.</div></details>
      </div>
    </div>
  </div>
  <section style="padding-block:20px 50px"><h2 class="h-lg">Reviews</h2><div class="rating" style="margin-top:8px">${stars()}<span>${p.rating} out of 5, based on ${p.reviews} reviews</span></div>
    <div class="reviews">${reviews.map(r=>`<div class="review">${stars()}<b>${r[0]}</b><span>${r[1]}</span><span class="who">${r[2]}</span></div>`).join("")}</div></section>
  <section style="padding-block:10px 70px"><h2 class="h-lg" style="margin-bottom:24px">You may also like</h2><div class="grid grid--4">${related.map(card).join("")}</div></section>
  </div></div>`;
}
function renderPdpMedia(){
  const {p,c,view}=pdpState;
  const views=[0,1,2,3];
  const bgFor=v=>v===3?CATS[p.cat].bg:undefined;
  document.getElementById("mainImg").innerHTML = view===3 ? shot(p,c,0,CATS[p.cat].bg) : shot(p,c,view);
  document.getElementById("thumbs").innerHTML = views.map(v=>`<button class="${v===view?"on":""}" data-view="${v}" aria-label="View ${v+1}">${v===3?shot(p,c,0,bgFor(v)):shot(p,c,v)}</button>`).join("");
}

function cartPage(){
  return `${pageHero("Your Cart")}<div class="wrap"><div class="inner checkout" id="cartPage"></div></div>`;
}
function renderCartPage(){
  const el=document.getElementById("cartPage"); if(!el) return;
  if(!cart.length){ el.style.display="block"; el.innerHTML=`<div class="empty panel"><h4>Your cart is empty</h4><p>Have a look at our best sellers to get started.</p><a class="btn" href="#best-sellers">Shop Best Sellers</a></div>`; return; }
  el.style.display="";
  el.innerHTML=`<div class="panel">${lines()}</div>${summaryBox(true)}`;
}
function lines(){
  return cart.map((l,i)=>{const p=byId(l.id);return `<div class="line-item"><a class="thumb" href="#p-${p.id}">${shot(p,l.c,0)}</a><div><h4>${esc(p.name)}</h4><div class="meta">${C[l.c].n}</div><div class="qty"><button data-lq="${i}" data-d="-1" aria-label="Decrease">−</button><span>${l.q}</span><button data-lq="${i}" data-d="1" aria-label="Increase">+</button></div><button class="remove" data-rm="${i}">Remove</button></div><div class="price">${money(p.price*l.q)}</div></div>`;}).join("");
}
function shipInfo(){
  const t=cartTotal(), left=Math.max(0,75-t);
  return `<div class="free-ship">${left?`You're <b>${money(left)}</b> away from free shipping.`:`You've unlocked <b>free shipping</b>.`}<div class="bar"><i style="width:${Math.min(100,t/75*100)}%"></i></div></div>`;
}
function summaryBox(withBtn){
  const t=cartTotal(), ship=t>=75||!t?0:6.95;
  return `<aside class="summary"><h3 class="h-md" style="margin-bottom:14px">Order summary</h3>${shipInfo()}
    <div class="sum-row"><span>Subtotal</span><span>${money(t)}</span></div><div class="sum-row"><span>Shipping</span><span>${ship?money(ship):"Free"}</span></div><div class="sum-row total"><span>Total</span><span>${money(t+ship)}</span></div>
    ${withBtn?`<a class="btn btn--block" href="#checkout" style="margin-top:14px">Secure Checkout</a>`:""}<p class="trust-line">Easy replacements · 3-year warranty</p></aside>`;
}
function checkout(){
  if(!cart.length) return `${pageHero("Checkout")}<div class="wrap"><div class="content"><div class="empty panel"><h4>Your cart is empty</h4><a class="btn" href="#shop">Continue shopping</a></div></div></div>`;
  return `${pageHero("Checkout","This is a demo store. No payment is taken and no order is sent.",`<a href="#cart">Cart</a>`)}<div class="wrap"><div class="inner checkout">
    <form class="panel form" data-form="checkout">
      <h3 class="h-md">Contact</h3><label>Email<input id="co-email" type="email" required placeholder="you@example.com"></label>
      <h3 class="h-md" style="margin-top:10px">Delivery</h3>
      <div class="two"><label>First name<input id="co-first" required></label><label>Last name<input id="co-last" required></label></div>
      <label>Address<input id="co-addr" required></label>
      <div class="two"><label>City<input id="co-city" required></label><label>Postcode<input id="co-zip" required></label></div>
      <label>Country<select id="co-country"><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option><option>Germany</option></select></label>
      <h3 class="h-md" style="margin-top:10px">Payment</h3><p style="margin:0;color:var(--ink-2);font-size:14px">Payment is disabled in this demo. Placing the order shows a confirmation page only.</p>
      <button class="btn btn--block" type="submit">Place demo order</button>
    </form>${summaryBox(false)}</div></div>`;
}
function orderComplete(){
  const n = store.get("kestrel-last-order", "KS-10482");
  return `${pageHero("Thank you!","Your demo order has been recorded in this browser only.")}<div class="wrap"><div class="content"><div class="panel" style="text-align:center"><h2 class="h-md">Order ${esc(n)}</h2><p>You can try the tracking page with this number.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#track">Track order</a><a class="btn btn--ghost" href="#shop">Keep shopping</a></div></div></div></div>`;
}
function about(){
  const s1=scene({w:800,h:600,bg:["#7a5b45","#2e2017"],deco:woodDeco(800,600,"#fff"),items:[{id:"atlas-long",c:"chestnut",x:280,y:300,r:70,s:.9},{id:"edge-sleeve",c:"tan",x:560,y:300,r:-12,s:1.1}],label:"Leather pieces on a workbench"});
  const s2=scene({w:800,h:600,bg:["#d6d1c9","#9a9288"],items:[{id:"orbit-clip",c:"black",x:270,y:300,r:-8,s:.9},{id:"voyager-passport",c:"navy",x:570,y:300,r:10,s:.85}],label:"Finished wallets ready to ship"});
  return `${pageHero("About Us","Seven years of cutting, stitching and shipping leather goods from a small workshop.")}
  <div class="wrap"><div class="inner">
    <div class="about-grid"><div><h2 class="h-lg">Started on a kitchen table</h2><p style="color:var(--ink-2)">${BRAND} began in 2019 with one card sleeve and a borrowed stitching pony. We sold the first twenty to friends, then to strangers, then to people in 40 countries.</p><p style="color:var(--ink-2)">We still cut every pattern in-house, still burnish edges by hand and still check every wallet before it goes in the box.</p></div><div class="art">${s1}</div></div>
    <div class="about-grid"><div class="art">${s2}</div><div><h2 class="h-lg">What we care about</h2><p style="color:var(--ink-2)">Full-grain leather from LWG Gold-rated tanneries. Thread that outlasts the hide. Designs that carry only what you need. If something we make fails within three years, we replace it.</p><a class="btn" href="#shop">Shop the collection</a></div></div>
    <div class="stats"><div><b>2019</b><span>Founded</span></div><div><b>120k+</b><span>Wallets shipped</span></div><div><b>40</b><span>Countries</span></div><div><b>4.8★</b><span>Average rating</span></div></div>
  </div></div>`;
}
function environment(){
  return `${pageHero("The Environment","How we source, make and ship with less waste.")}<div class="wrap"><div class="content">
  <h2>Leather from rated tanneries</h2><p>All our hides come from tanneries rated Gold by the Leather Working Group, which audits water use, energy and chemical handling.</p>
  <h2>Offcuts become small goods</h2><p>Pieces too small for wallets become key folios and tracker loops. What is left after that goes to local schools and makers.</p>
  <h2>Plastic-free packaging</h2><p>Every order ships in recycled card with paper tape. The gift box is printed with soy ink.</p>
  <h2>Repair before replace</h2><p>Loose stitch or a scuffed edge? Send it back and we will repair it for free within warranty, and at cost after.</p>
  <a class="btn" href="#about" style="margin-top:20px">About us</a></div></div>`;
}
function contact(){
  return `${pageHero("Contact Us","We reply within one business day, Monday to Friday.")}<div class="wrap"><div class="content"><div class="panel">
  <form class="form" data-form="contact"><div class="two"><label>Name<input id="ct-name" required></label><label>Email<input id="ct-email" type="email" required></label></div>
  <label>Order number (optional)<input id="ct-order" placeholder="KS-10000"></label><label>Message<textarea id="ct-msg" required></textarea></label><button class="btn" type="submit">Send message</button><div class="form-msg" aria-live="polite"></div></form>
  <p style="margin-top:20px;font-size:14px">Email: <b style="user-select:all">hello@kestrel-leather.example</b></p></div></div></div>`;
}
function track(){
  return `${pageHero("Track Your Order","Enter your order number and email to see where your parcel is.")}<div class="wrap"><div class="content"><div class="panel">
  <form class="form" data-form="track"><div class="two"><label>Order number<input id="tr-order" required placeholder="KS-10482"></label><label>Email<input id="tr-email" type="email" required></label></div><button class="btn" type="submit">Track</button></form><div id="trackOut"></div></div></div></div>`;
}
function login(){
  return `${pageHero("Log in")}<div class="wrap"><div class="content" style="max-width:480px"><div class="panel"><form class="form" data-form="login"><label>Email<input id="lg-email" type="email" required></label><label>Password<input id="lg-pass" type="password" required></label><button class="btn btn--block" type="submit">Sign in</button><div class="form-msg" aria-live="polite"></div></form><p style="font-size:14px;text-align:center;margin-bottom:0">Accounts are not available in this demo store.</p></div></div></div>`;
}
const FAQ=[["How long does shipping take?","Orders ship in 1–2 business days. US delivery takes 3–5 business days; international takes 7–14."],["What does the warranty cover?","Stitching, hardware and magnets for three years from delivery. Normal wear and patina are not defects."],["Can I return a wallet?","Yes, within 30 days if it is unused and in its original box."],["Do MagSafe wallets damage cards?","No. Modern bank cards use chips that magnets do not affect. Hotel key cards with magnetic stripes can be affected."],["Do you offer personalisation?","Yes. Most wallets can be embossed with up to three initials for $8."],["Is the leather real?","Yes. We use full-grain cowhide, the top layer of the hide with the natural grain intact."]];
function faq(){
  return `${pageHero("FAQ","Answers to the questions we get asked most.")}<div class="wrap"><div class="content faq">${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}<p>Still stuck? <a href="#contact" style="text-decoration:underline">Contact us</a>.</p></div></div>`;
}
const POLICIES={
  shipping:["Shipping Policy","",[["Processing","Orders placed before 2pm ship the same business day. Otherwise they ship the next business day."],["Rates","Free standard shipping on orders over $75. Standard shipping under $75 is $6.95. Express is $14.95."],["International","We ship to 40 countries. Duties and taxes may be charged on delivery depending on your country."]]],
  returns:["Refunds & Returns","",[["30-day returns","Return unused items in their original packaging within 30 days of delivery for a full refund."],["Exchanges","Need a different colour? We will send the replacement as soon as your return is scanned."],["Warranty claims","For faults within three years, email us a photo and your order number. We repair or replace at no cost."]]],
  privacy:["Privacy Policy","",[["What we collect","Your name, address, email and order history, used to fulfil and support your orders."],["What we don't do","We do not sell your data. We share it only with payment and shipping partners as needed."],["Your choices","You can ask us to export or delete your data at any time by contacting support."]]],
  terms:["Terms of Service","",[["Use of this site","This is a demonstration storefront. Product names, prices and reviews are illustrative."],["Orders","No real orders are placed and no payment is taken on this demo site."],["Contact","Questions about these terms can be sent through the contact page."]]],
  wholesale:["Wholesale","Stock our wallets in your shop.",[["Who we work with","Independent menswear shops, gift stores and concept stores."],["Terms","Minimum first order of 24 units across any styles. Reorders have no minimum."],["Get in touch","Send us your store name and website through the contact page and we will reply with our line sheet."]]],
  gifting:["Corporate Gifting","Branded leather gifts for teams and clients.",[["Embossing","Blind or foil-emboss your logo on any wallet or key folio, from 25 units."],["Packaging","Every gift arrives boxed with a printed note card."],["Lead times","Allow 2–3 weeks for orders up to 500 units."]]]
};
function policy(k){
  const [t,sub,sections]=POLICIES[k];
  return `${pageHero(t,sub)}<div class="wrap"><div class="content">${sections.map(([h,b])=>`<h2>${h}</h2><p>${b}</p>`).join("")}${["wholesale","gifting"].includes(k)?`<a class="btn" href="#contact" style="margin-top:20px">Contact us</a>`:""}</div></div>`;
}
function notFound(){ return `${pageHero("Page not found","That page does not exist. Try the shop instead.")}<div class="wrap" style="text-align:center;padding-block:40px 80px"><a class="btn" href="#shop">Shop All</a></div>`; }

/* ---------- Router ---------- */
function route(){
  const h = (location.hash||"#home").slice(1) || "home";
  const main = document.getElementById("main");
  let html, after;
  if(h==="home") html=home();
  else if(CATS[h]||["shop","best-sellers","sale"].includes(h)){ html=collection(h); after=renderGrid; }
  else if(h.startsWith("p-")){ html=product(h.slice(2)); after=()=>{ if(pdpState.p) renderPdpMedia(); }; }
  else if(h==="cart"){ html=cartPage(); after=renderCartPage; }
  else if(h==="checkout") html=checkout();
  else if(h==="order-complete") html=orderComplete();
  else if(h==="about") html=about();
  else if(h==="environment") html=environment();
  else if(h==="contact") html=contact();
  else if(h==="track") html=track();
  else if(h==="login") html=login();
  else if(h==="faq") html=faq();
  else if(POLICIES[h]) html=policy(h);
  else html=notFound();
  main.innerHTML = html;
  after && after();
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active", a.dataset.nav===h));
  closeAll();
  window.scrollTo({top:0, behavior:"instant"});
  const t = {home:`${BRAND} Leather Co.`}[h];
  document.title = t || `${(main.querySelector("h1")?.textContent||"Shop")} | ${BRAND} Leather Co.`;
}

/* ---------- Drawers & UI ---------- */
function openDrawer(id){ closeAll(); document.getElementById(id).classList.add("on"); document.getElementById("scrim").classList.add("on"); if(id==="search"){ const q=document.getElementById("q"); q.value=""; renderSearch(""); setTimeout(()=>q.focus(),50);} }
function closeAll(){ document.querySelectorAll(".drawer.on,.search-pop.on,.scrim.on").forEach(e=>e.classList.remove("on")); }
function renderCart(){
  const n=cartCount(); const cc=document.getElementById("cartCount"); cc.textContent=n; cc.hidden=!n;
  const body=document.getElementById("cartBody"), foot=document.getElementById("cartFoot");
  if(!cart.length){ body.innerHTML=`<div class="empty"><h4>Your Cart is Empty</h4><a class="btn" href="#best-sellers">Shop Best Sellers</a></div>`; foot.innerHTML=`<p class="trust-line">Secure Checkout · Easy Replacements · 3 Year Warranty</p>`; }
  else { body.innerHTML=shipInfo()+lines(); foot.innerHTML=`<div class="subtotal"><span>Subtotal</span><span>${money(cartTotal())}</span></div><a class="btn btn--block" href="#checkout">Secure Checkout</a><a class="btn btn--ghost btn--block" href="#cart">View cart</a><p class="trust-line">Easy Replacements · 3 Year Warranty</p>`; }
  renderCartPage();
}
function renderSearch(q){
  q=q.trim().toLowerCase();
  const list = q ? P.filter(p=>(p.name+" "+p.tag+" "+CATS[p.cat].n+" "+p.colors.join(" ")).toLowerCase().includes(q)) : P.filter(p=>p.badge==="Best seller");
  document.getElementById("results").innerHTML = (q?"":`<p style="grid-column:1/-1;margin:0;font-weight:700">Popular right now</p>`) + (list.length? list.map(p=>`<a href="#p-${p.id}"><div class="art">${shot(p,p.colors[0],0)}</div>${esc(p.name)}<span class="price">${money(p.price)}</span></a>`).join("") : `<p style="grid-column:1/-1">No results for "${esc(q)}".</p>`);
}
let toastT; function toast(m){ const t=document.getElementById("toast"); t.textContent=m; t.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("on"),1800); }
function tick(){
  const end=new Date("2026-12-31T23:59:59"); let d=Math.max(0,end-new Date());
  const D=Math.floor(d/864e5); d%=864e5; const H=Math.floor(d/36e5); d%=36e5; const M=Math.floor(d/6e4); const S=Math.floor(d%6e4/1e3);
  const el=document.getElementById("timer"); if(!el) return;
  el.innerHTML = [[D,"Days"],[H,"Hrs"],[M,"Min"],[S,"Sec"]].map(([v,l])=>`<span>${String(v).padStart(2,"0")}<small>${l}</small></span>`).join("");
}

document.addEventListener("click", e=>{
  const t=e.target.closest("button,a"); if(!t) return;
  if(t.tagName==="A" && (t.getAttribute("href")||"").startsWith("#")) closeAll();
  if(t.dataset.open){ openDrawer(t.dataset.open); return; }
  if(t.hasAttribute("data-close")){ closeAll(); return; }
  if(t.dataset.add){ e.preventDefault(); addToCart(t.dataset.add, t.dataset.c); return; }
  if(t.dataset.slide){ const s=document.getElementById(t.dataset.slide); s.scrollBy({left:(+t.dataset.dir)*(s.firstElementChild.offsetWidth+24), behavior:"smooth"}); return; }
  if(t.dataset.lq!==undefined){ const l=cart[+t.dataset.lq]; l.q+= +t.dataset.d; if(l.q<1) cart.splice(+t.dataset.lq,1); saveCart(); return; }
  if(t.dataset.rm!==undefined){ cart.splice(+t.dataset.rm,1); saveCart(); return; }
  if(t.dataset.fcol){ const s=collState.colors; s.has(t.dataset.fcol)?s.delete(t.dataset.fcol):s.add(t.dataset.fcol); t.classList.toggle("on"); renderGrid(); return; }
  if(t.id==="clearFilters"||t.id==="clear2"){ e.preventDefault(); collState.cats.clear(); collState.colors.clear(); collState.price="all"; document.querySelectorAll("#filters input").forEach(i=>i.checked=i.value==="all"); document.querySelectorAll(".swatch.on[data-fcol]").forEach(s=>s.classList.remove("on")); renderGrid(); return; }
  if(t.id==="filterToggle"){ document.getElementById("filters").classList.toggle("on"); return; }
  if(t.dataset.pcol){ pdpState.c=t.dataset.pcol; document.querySelectorAll("[data-pcol]").forEach(b=>b.classList.toggle("on",b===t)); document.getElementById("colName").textContent=C[pdpState.c].n; renderPdpMedia(); return; }
  if(t.dataset.view!==undefined){ pdpState.view=+t.dataset.view; renderPdpMedia(); return; }
  if(t.dataset.pq){ pdpState.q=Math.max(1,pdpState.q+ +t.dataset.pq); document.getElementById("pq").textContent=pdpState.q; return; }
  if(t.dataset.pers){ document.querySelectorAll("[data-pers]").forEach(b=>b.classList.toggle("on",b===t)); return; }
  if(t.id==="addBtn"){ addToCart(pdpState.p.id,pdpState.c,pdpState.q); return; }
  if(t.id==="buyNow"){ const line=cart.find(l=>l.id===pdpState.p.id&&l.c===pdpState.c); if(line) line.q+=pdpState.q; else cart.push({id:pdpState.p.id,c:pdpState.c,q:pdpState.q}); saveCart(); location.hash="checkout"; return; }
});
document.addEventListener("change", e=>{
  const t=e.target;
  if(t.dataset.fcat){ t.checked?collState.cats.add(t.dataset.fcat):collState.cats.delete(t.dataset.fcat); renderGrid(); }
  else if(t.name==="price"){ collState.price=t.value; renderGrid(); }
  else if(t.id==="sort"){ collState.sort=t.value; renderGrid(); }
});
document.addEventListener("input", e=>{ if(e.target.id==="q") renderSearch(e.target.value); });
document.addEventListener("submit", e=>{
  const f=e.target; if(!f.dataset.form) return; e.preventDefault();
  const msg=f.querySelector(".form-msg") || f.parentElement.querySelector(".form-msg");
  const k=f.dataset.form;
  if(k==="news"){ msg.textContent="Thanks, you're on the list."; f.reset(); }
  else if(k==="contact"){ msg.textContent="Message saved. This demo store does not send email."; f.reset(); }
  else if(k==="login"){ msg.style.color="var(--sale)"; msg.textContent="Accounts are not available in this demo store."; }
  else if(k==="track"){
    const n=document.getElementById("tr-order").value.trim().toUpperCase()||"KS-10482";
    document.getElementById("trackOut").innerHTML=`<div style="margin-top:24px"><h3 class="h-md">Order ${esc(n)}</h3><p style="color:var(--ink-2);margin:6px 0 0">In transit. Estimated delivery in 2–3 business days. (Sample status, demo store.)</p><div class="track-steps"><div class="done">Ordered</div><div class="done">Packed</div><div class="done">In transit</div><div>Delivered</div></div></div>`;
  }
  else if(k==="checkout"){ const n="KS-"+(10000+Math.floor(Math.random()*90000)); store.set("kestrel-last-order",n); cart=[]; saveCart(); location.hash="order-complete"; }
});
document.addEventListener("keydown", e=>{
  if(e.key==="Escape") closeAll();
  const s=e.target.closest&&e.target.closest(".slider");
  if(s&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){ e.preventDefault(); s.scrollBy({left:(e.key==="ArrowRight"?1:-1)*(s.firstElementChild.offsetWidth+24),behavior:"smooth"}); }
});
document.addEventListener("click", e=>{ if(e.target.id==="scrim") closeAll(); });

/* ---------- Boot ---------- */
document.getElementById("shell-top").innerHTML = header();
document.getElementById("shell-bottom").innerHTML = footer() + drawers();
renderCart(); tick(); setInterval(tick,1000);
window.addEventListener("hashchange", route);
route();
})();
