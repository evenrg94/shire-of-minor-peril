
{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const face='<path d="M44 24l4 2M56 24l-4 2"/><circle cx="46" cy="29" r="1" fill="currentColor"/><circle cx="54" cy="29" r="1" fill="currentColor"/>';
const body='<circle cx="50" cy="28" r="10"/><path d="M50 38V66M50 46L34 58M50 46L66 56M50 66L38 90M50 66L62 90"/>';
const SP={
 spoon:body+'<path d="M39 21h22v-4a11 11 0 0 0-22 0z"/><path d="M66 56L80 28"/><ellipse cx="82" cy="23" rx="5" ry="7"/>',
 acct:body+'<path d="M38 20L50 -2L62 20z"/><rect x="62" y="48" width="14" height="18" rx="2"/><path d="M65 53h8M65 58h8"/>',
 bard:body+'<path d="M40 18q10-12 20 0"/><path d="M60 20l8-10"/><ellipse cx="72" cy="62" rx="9" ry="7"/><path d="M66 56L84 40"/>',
 plant:'<path d="M50 95V50M50 75q-14-4-18-14M50 70q14-4 16-16"/><path d="M50 50l-8-6-10 2 2-10-6-8 10-2 2-10 8 6 8-6 2 10 10 2-6 8 2 10-10-2z"/><path d="M45 28l4 3M55 28l-4 3"/><path d="M45 38q5-3 10 0"/>',
 bird:'<path d="M30 80q-10-30 20-30h10q10 0 10 10t-20 20z"/><path d="M60 52q-4-20 6-34"/><circle cx="70" cy="16" r="7"/><path d="M77 16h10l-10 4"/><path d="M68 13l4 2"/><path d="M40 80v14M52 80v14"/><path d="M80 4l4-4M86 8l6-2"/>',
 blob:'<path d="M20 90q-6-40 30-50q36 10 30 50z"/><path d="M40 60l5 2M60 60l-5 2"/><path d="M42 74q8 4 16 0"/><rect x="58" y="70" width="20" height="14" rx="2"/><circle cx="68" cy="77" r="4"/><path d="M30 45l-6-14h52l-6 14"/>',
 ghost:'<path d="M35 15h25v45q20 0 20 18t-22 18q-8 0-8-6v-6q-8 8-14 2t2-12z"/><path d="M35 25h25"/><path d="M42 38l4 2M54 38l-4 2"/><path d="M44 48q4-3 8 0"/>',
 sheet:'<path d="M25 20q12-6 25 0t25 0v60q-12 6-25 0t-25 0z"/><path d="M38 40l5 3M62 40l-5 3"/><path d="M40 58q10 6 20 0"/><path d="M15 30q-6 10 0 20M85 30q6 10 0 20"/>',
 golem:'<circle cx="50" cy="26" r="13"/><circle cx="50" cy="58" r="20"/><circle cx="24" cy="54" r="9"/><circle cx="76" cy="54" r="9"/><circle cx="40" cy="88" r="8"/><circle cx="60" cy="88" r="8"/><path d="M44 24l4 2M56 24l-4 2M45 32h10"/><path d="M42 54l2 4M56 62l3-2M48 68l2 2"/>',
 goblin:body+'<path d="M40 26l-14-8 10 12M60 26l14-8-10 12"/><circle cx="46" cy="28" r="3.5"/><circle cx="54" cy="28" r="3.5"/><path d="M49.5 28h1"/><rect x="66" y="50" width="16" height="12"/><path d="M45 34q5 2 10 0"/>',
 paper:'<path d="M28 12h34l12 12v66H28z"/><path d="M62 12v12h12"/><path d="M36 36h28M36 44h28M36 52h20"/><path d="M40 64l5 3M60 64l-5 3"/><path d="M42 76q8-5 16 0"/>',
 imp:'<circle cx="50" cy="40" r="10"/><path d="M42 32l-4-10 8 6M58 32l4-10-8 6"/><path d="M50 50V72M50 56L38 64M50 56L62 64M50 72L42 90M50 72L58 90"/><path d="M50 50l-3 4 3 12 3-12z"/><path d="M45 37l3 2M55 37l-3 2M46 45q4-2 8 0"/><path d="M50 72q14 4 16 16l-4-2"/>',
 dragon:'<path d="M14 88q2-30 26-36q-4-20 10-30q20-4 26 8l10-2-6 10q-4 10-18 10q8 18-4 40z"/><path d="M60 26l3 2"/><path d="M40 52q-20-24-30-16q14 2 18 14"/><path d="M74 30l6 4-4 2"/><path d="M24 88v6M44 88v6"/><path d="M50 4l4 8M60 4l0 8M70 8l-4 6"/><path d="M30 70h14"/>'
};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const SCN={
 meadow:`<rect class="k-sky" width="400" height="160" stroke="none"/><circle class="k-sun" cx="340" cy="36" r="20"/>${rep(8,i=>{const a=i*Math.PI/4;return`<path d="M${340+Math.cos(a)*27} ${36+Math.sin(a)*27}L${340+Math.cos(a)*36} ${36+Math.sin(a)*36}"/>`})}
  <path class="k-hill" d="M-10 110Q80 40 190 100T410 85V170H-10z"/><path class="k-grass" d="M-10 125Q120 95 250 120T410 115V170H-10z"/>
  ${rep(7,i=>{const x=30+i*55,y=132+(i%2)*10;return`<path d="M${x-8} ${y}l3-10 5 8 4-12 4 12 5-8 3 10"/><circle cx="${x-2}" cy="${y-3}" r="1.3" fill="currentColor"/><circle cx="${x+4}" cy="${y-3}" r="1.3" fill="currentColor"/>`})}
  <path d="M20 112v-22M60 104v-22M100 98v-22M10 96l100-10M10 106l100-10" stroke-width="3"/>
  ${rep(4,i=>`<circle class="k-sun" cx="${150+i*60}" cy="${108+(i%2)*6}" r="4"/>`)}<path d="M70 30q10-8 20 0q10-8 20 0" fill="none"/><path d="M200 50q8-6 16 0q8-6 16 0" fill="none"/>`,
 laundry:`<rect class="k-wall" width="400" height="160" stroke="none"/><rect class="k-floor" y="122" width="400" height="40"/><path d="M0 122H400" />
  ${rep(4,i=>{const x=18+i*96;return`<rect class="k-metal" x="${x}" y="48" width="74" height="76" rx="6"/><path d="M${x} 64h74"/><circle cx="${x+10}" cy="56" r="2.5"/><circle cx="${x+20}" cy="56" r="2.5"/><circle class="k-glass" cx="${x+37}" cy="94" r="21"/><path d="M${x+28} 88q9-8 18 0" fill="none"/>`})}
  <rect class="k-paper" x="150" y="10" width="100" height="26" rx="3"/><text x="200" y="29" text-anchor="middle" font-size="16">OPEN 24 HRS</text>
  <path class="k-ghost" d="M300 30q10-14 20 0v24l-5-5-5 5-5-5-5 5z"/><circle cx="306" cy="34" r="1.5" fill="currentColor"/><circle cx="314" cy="34" r="1.5" fill="currentColor"/>
  <path class="k-red" d="M60 140h12v10q0 6 8 6h6v-6h-6q-2 0-2-2v-8z"/><path class="k-lint" d="M220 146q6-8 14-2t14-2 4 8-14 4-18-8z"/>`,
 tax:`<rect class="k-office" width="400" height="160" stroke="none"/><rect class="k-wood" y="128" width="400" height="34"/><path d="M0 128H400"/>
  <rect class="k-glass" x="22" y="16" width="90" height="62"/>${rep(5,i=>`<path d="M22 ${26+i*11}h90"/>`)}
  <rect class="k-paper" x="150" y="14" width="110" height="34" rx="3"/><text x="205" y="30" text-anchor="middle" font-size="12">NOW SERVING</text><text x="205" y="44" text-anchor="middle" font-size="13">No. 3</text>
  <circle class="k-paper" cx="320" cy="34" r="18"/><path d="M320 34v-11M320 34l8 5"/>
  <rect class="k-metal" x="290" y="62" width="44" height="66"/>${rep(3,i=>`<path d="M290 ${84+i*22-22}h44M306 ${71+i*22}h12"/>`)}<rect class="k-metal" x="340" y="62" width="44" height="66"/>${rep(3,i=>`<path d="M340 ${84+i*22-22}h44M356 ${71+i*22}h12"/>`)}
  <rect class="k-wood" x="120" y="96" width="150" height="14"/><path d="M130 110v18M260 110v18"/>
  ${rep(5,i=>`<rect class="k-paper" x="${150+(i%2)*3}" y="${86-i*7}" width="36" height="7"/>`)}${rep(3,i=>`<rect class="k-paper" x="${210-(i%2)*2}" y="${86-i*7}" width="36" height="7"/>`)}`,
 dungeon:`<rect class="k-cave" width="400" height="160" stroke="none"/>${rep(5,r=>rep(10,c=>`<rect class="k-cavein" x="${c*44-(r%2)*22}" y="${r*30}" width="42" height="28" rx="3" opacity=".5"/>`))}
  <path class="k-cave" d="M165 160V78q35-38 70 0v82z"/><path d="M200 58v102M172 96h56M172 126h56"/>
  ${[70,330].map(x=>`<rect class="k-wood" x="${x-4}" y="72" width="8" height="30"/><path class="k-fire" d="M${x} 44q-12 14-4 28h8q8-14-4-28z"/>`).join('')}<rect class="k-cavein" y="142" width="400" height="20"/>`,
 lair:`<rect class="k-cave" width="400" height="160" stroke="none"/><path class="k-cavein" d="M30 162Q20 40 200 30T370 162z"/>
  ${rep(9,i=>{const x=50+i*36;return`<path class="k-cave" d="M${x-8} 0L${x} ${22+(i%3)*12}L${x+8} 0z"/>`})}
  <path class="k-fire" d="M300 140q-14-14-4-34q4 12 10 8q-2-16 10-24q-2 18 10 26q8 12-6 24z"/><path d="M280 142h50" stroke-width="3"/>
  <rect class="k-wood" x="60" y="128" width="34" height="22" rx="7"/><path d="M68 120q4-8 0-14M80 118q4-8 0-14"/>
  <path class="k-paper" d="M140 146h40M136 142a4 4 0 1 0 4 4M184 142a4 4 0 1 1-4 4M136 150a4 4 0 1 1 4-4M184 150a4 4 0 1 0-4-4" fill="none"/>
  <circle class="k-sun" cx="200" cy="100" r="1.8"/><circle class="k-sun" cx="212" cy="100" r="1.8"/>`
};
const scene=(k,cls='scn')=>`<svg class="${cls}" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN[k]}</svg>`;
const ICO={
 soup:'<path d="M14 9q-3 3 0 6M20 7q-3 3 0 6M26 9q-3 3 0 6" fill="none"/><path class="k-fire" d="M5 19h30q0 14-15 14T5 19z"/><path d="M12 33h16"/>',
 grog:'<rect class="k-wood" x="16" y="3" width="8" height="5"/><path class="k-grog" d="M16 8v6q-6 3-6 10v10q0 3 3 3h14q3 0 3-3V24q0-7-6-10V8z"/><path d="M14 24h12" fill="none"/>',
 ladle:'<path d="M30 4L18 24" stroke-width="3" fill="none"/><path class="k-metal" d="M6 24q0 10 9 10t9-10z"/>',
 umbr:'<path class="k-red" d="M4 20Q4 6 20 6t16 14q-4-3-8 0-4-3-8 0-4-3-8 0-4-3-8 0z"/><path d="M20 20v12q0 3-3 3t-3-3" fill="none"/>',
 stapler:'<path class="k-red" d="M4 22l26-8q6 0 6 5l-32 6z"/><rect class="k-metal" x="4" y="25" width="32" height="6" rx="2"/>',
 lint:'<path class="k-lint" d="M8 24q-2-10 8-10q2-6 10-4q8 0 6 10q4 8-6 10q-6 4-12 0q-8 0-6-6z"/><path d="M14 22q4-4 8 0t8-2" fill="none"/>',
 key:'<circle class="k-sun" cx="12" cy="14" r="8"/><circle class="k-cave" cx="12" cy="14" r="3"/><path class="k-sun" d="M18 18l14 14-3 3-3-3-2 2-3-3 2-2-7-7z"/>'
};
Object.assign(ICO,{weapon:ICO.ladle,stew:'<path d="M14 9q-3 3 0 6M20 7q-3 3 0 6M26 9q-3 3 0 6" fill="none"/><path class="k-wood" d="M4 18h32q0 15-16 15T4 18z"/><circle class="k-fire" cx="14" cy="22" r="2"/><circle class="k-hill" cx="24" cy="23" r="2"/>',
 head:'<path class="k-metal" d="M6 26q0-18 14-18t14 18z"/><path d="M3 26h34"/><circle cx="14" cy="18" r="1.2" fill="currentColor"/><circle cx="20" cy="15" r="1.2" fill="currentColor"/><circle cx="26" cy="18" r="1.2" fill="currentColor"/>',
 body:'<path class="k-glass" d="M13 5l-9 6 4 7 4-2v19h16V16l4 2 4-7-9-6q-3 4-7 4t-7-4z"/>',
 trinket:'<path class="k-grog" d="M20 6l12 12-12 16L8 18z"/><path d="M8 18h24M20 6l-5 12 5 16 5-16z" fill="none"/>',
 broth:'<path class="k-ghost" d="M6 16h28q0 17-14 17T6 16z" style="opacity:1"/><path d="M12 12q4-6 8 0t8 0" fill="none"/><path d="M15 22h2M23 22h2"/>'});
const ico=k=>`<svg class="ico scn" viewBox="0 0 40 40" aria-hidden="true">${ICO[k]||''}</svg>`;
const svg=(k,cls='sp',vb='-5 -8 110 110')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${SP[k]}</svg>`;

const STATS={brawn:'Brawn',weird:'Weird',sass:'Sass',gum:'Gumption'};
const STD={brawn:'Melee damage: +0.6 per point.',weird:'Max MP (+2 each), spell damage, MP regen.',sass:'Crit, dodge, hit chance and verbal damage.',gum:'Max HP (+2 each) and armor.'};
const CLS={
 spoon:{n:'Spoon Knight',st:'brawn',kind:'melee',base:{brawn:8,weird:3,sass:4,gum:7},d:'Sworn to the Order of the Ladle. Has never lost a fight to soup. Skills hit with your weapon.',v:['bonk','ladle-whack','vigorously stir','serve a hot spoonful to','aggressively garnish']},
 acct:{n:'Wizard of Accounts',st:'weird',kind:'spell',base:{brawn:3,weird:9,sass:5,gum:5},d:'Studied the forbidden arts of double-entry bookkeeping. Spells never miss, like the IRS.',v:['jab a pencil at','invoice','audit','charge late fees to','calculate violently at']},
 bard:{n:'Bard of Complaints',st:'sass',kind:'verbal',base:{brawn:4,weird:4,sass:9,gum:5},d:'Knows four chords and forty insults. Wins fights through sheer passive aggression. Crits a lot.',v:['strum aggressively at','lute-bonk','sigh loudly at','roast','tell a long story to']}
};
const R1=r=>Math.max(r,1);
const SK={
 spoon:[
  {id:'stir',n:'Aggressive Stirring',lv:1,t:'a',mp:3,d:r=>`Weapon hit for ${140+20*R1(r)}% damage.`,e:r=>({hit:1.4+.2*r})},
  {id:'ladle',n:'Ladle Mastery',lv:1,t:'p',d:r=>`+${8*R1(r)}% damage, +${2*R1(r)}% crit.`,mod:r=>({dmgP:8*r,crit:2*r})},
  {id:'hearty',n:'Hearty Constitution',lv:3,t:'p',d:r=>`+${7*R1(r)}% max HP.`,mod:r=>({hpP:7*r})},
  {id:'shield',n:'Soup Shield',lv:6,req:'stir',t:'a',mp:5,d:r=>`Halve damage taken for ${2+R1(r)} rounds.`,e:r=>({shield:2+r})},
  {id:'bowl',n:'Bottomless Bowl',lv:6,req:'hearty',t:'p',d:r=>`Regenerate ${R1(r)} HP each round.`,mod:r=>({hpr:r})},
  {id:'slam',n:'Cauldron Slam',lv:12,req:'shield',t:'a',mp:10,d:r=>`Weapon hit for ${250+30*R1(r)}% damage and stun for 1 round.`,e:r=>({hit:2.5+.3*r,stun:1})}],
 acct:[
  {id:'bolt',n:'Audit Bolt',lv:1,t:'a',mp:3,d:r=>`Spell for ${100+25*R1(r)}% spell damage.`,e:r=>({hit:1+.25*r})},
  {id:'interest',n:'Compound Interest',lv:1,t:'p',d:r=>`+${8*R1(r)}% spell damage, +${5*R1(r)}% buttons found.`,mod:r=>({spellP:8*r,gf:5*r})},
  {id:'shelter',n:'Tax Shelter',lv:3,t:'a',mp:5,d:r=>`Absorb shield worth ${Math.round(150*(1+.3*R1(r)))}% of your Weird.`,e:r=>({absorb:1.5*(1+.3*r)})},
  {id:'deprec',n:'Depreciation Curse',lv:6,req:'bolt',t:'a',mp:6,d:r=>`Enemy loses ${Math.round(40+12*R1(r))}% of your Weird as HP each round for 4 rounds, and hits 25% softer.`,e:r=>({dot:.4+.12*r,weak:4})},
  {id:'liquid',n:'Liquid Assets',lv:6,req:'interest',t:'p',d:r=>`+${R1(r)} MP regenerated each round.`,mod:r=>({mpr:r})},
  {id:'takeover',n:'Hostile Takeover',lv:12,req:'deprec',t:'a',mp:14,d:r=>`Spell for ${300+40*R1(r)}% spell damage.`,e:r=>({hit:3+.4*r})}],
 bard:[
  {id:'remark',n:'Withering Remark',lv:1,t:'a',mp:2,d:r=>`Verbal hit for ${120+20*R1(r)}% damage.`,e:r=>({hit:1.2+.2*r})},
  {id:'conf',n:'Unearned Confidence',lv:1,t:'p',d:r=>`+${3*R1(r)}% crit, +${2*R1(r)} Sass.`,mod:r=>({crit:3*r,sass:2*r})},
  {id:'pa',n:'Passive Aggression',lv:3,t:'p',d:r=>`Reflect ${8*R1(r)}% of damage taken.`,mod:r=>({refl:8*r})},
  {id:'sigh',n:'Long Sigh',lv:6,req:'remark',t:'a',mp:5,d:r=>`Small verbal hit with ${40+10*R1(r)}% chance to stun for 2 rounds.`,e:r=>({hit:.5,stunCh:40+10*r})},
  {id:'encore',n:'Encore',lv:6,req:'conf',t:'p',d:r=>`${6*R1(r)}% chance to attack again for free.`,mod:r=>({dbl:6*r})},
  {id:'review',n:'Scathing Review',lv:12,req:'sigh',t:'a',mp:12,d:r=>`Verbal hit for ${250+30*R1(r)}% damage. Always crits.`,e:r=>({hit:2.5+.3*r,crit:1})}]
};
Object.assign(CLS,{
 chef:{n:'Necro-Chef',st:'weird',kind:'spell',base:{brawn:4,weird:8,sass:4,gum:6},d:'Cooks with ingredients that are technically still alive. Spells drain life and rot enemies.',v:['julienne','flambé','tenderize','season aggressively']},
 goose:{n:'Goose Whisperer',st:'sass',kind:'verbal',base:{brawn:4,weird:5,sass:8,gum:5},d:'Speaks fluent Goose. Commands a flock of very motivated birds. Stuns and multi-hits.',v:['honk at','sic a goose on','flap menacingly at']},
 dance:{n:'Interpretive Dancer',st:'brawn',kind:'melee',base:{brawn:7,weird:3,sass:8,gum:4},d:'Expresses violence through movement. Dodges almost everything. Hits with whatever is nearby.',v:['pirouette into','jazz-hand','moonwalk into','interpretively kick']}});
Object.assign(SK,{
 chef:[
  {id:'broth',n:'Haunted Broth',lv:1,t:'a',mp:3,d:r=>`Spell for ${110+25*R1(r)}% spell damage.`,e:r=>({hit:1.1+.25*r})},
  {id:'season',n:'Undead Seasoning',lv:1,t:'p',d:r=>`+${3*R1(r)}% life steal, +${5*R1(r)}% spell damage.`,mod:r=>({ls:3*r,spellP:5*r})},
  {id:'bone',n:'Bone Broth Barrier',lv:3,t:'a',mp:5,d:r=>`Absorb shield worth ${Math.round(130*(1+.3*R1(r)))}% of your Weird.`,e:r=>({absorb:1.3*(1+.3*r)})},
  {id:'rot',n:'Rotten Leftovers',lv:6,req:'broth',t:'a',mp:6,d:r=>`Enemy rots for ${Math.round(45+12*R1(r))}% of your Weird each round for 4 rounds, and hits 25% softer.`,e:r=>({dot:.45+.12*r,weak:4})},
  {id:'sous',n:'Sous-Vide Soul',lv:6,req:'season',t:'p',d:r=>`Regenerate ${R1(r)} HP each round, +${4*R1(r)}% max HP.`,mod:r=>({hpr:r,hpP:4*r})},
  {id:'nightmare',n:'Kitchen Nightmare',lv:12,req:'rot',t:'a',mp:14,d:r=>`Spell for ${280+40*R1(r)}% spell damage and stun for 1 round.`,e:r=>({hit:2.8+.4*r,stun:1})}],
 goose:[
  {id:'sic',n:"Sic 'Em",lv:1,t:'a',mp:2,d:r=>`A goose attacks for ${130+20*R1(r)}% verbal damage.`,e:r=>({hit:1.3+.2*r})},
  {id:'flock',n:'Flock Mentality',lv:1,t:'p',d:r=>`${5*R1(r)}% chance to act twice, +${2*R1(r)}% crit.`,mod:r=>({dbl:5*r,crit:2*r})},
  {id:'honk',n:'Honk of Dread',lv:3,t:'a',mp:4,d:r=>`Small hit with ${45+10*R1(r)}% chance to stun for 2 rounds.`,e:r=>({hit:.6,stunCh:45+10*r})},
  {id:'feather',n:'Feather Fortress',lv:6,req:'sic',t:'a',mp:5,d:r=>`Geese surround you: halve damage taken for ${2+R1(r)} rounds.`,e:r=>({shield:2+r})},
  {id:'diplo',n:'Goose Diplomacy',lv:6,req:'flock',t:'p',d:r=>`+${3*R1(r)}% dodge, +${8*R1(r)}% magic find.`,mod:r=>({dodge:3*r,mf:8*r})},
  {id:'migrate',n:'The Great Migration',lv:12,req:'feather',t:'a',mp:12,d:r=>`The whole flock arrives: ${280+35*R1(r)}% verbal damage.`,e:r=>({hit:2.8+.35*r})}],
 dance:[
  {id:'jazz',n:'Jazz Hands',lv:1,t:'a',mp:3,d:r=>`Weapon hit for ${150+20*R1(r)}% damage.`,e:r=>({hit:1.5+.2*r})},
  {id:'grace',n:'Unsettling Grace',lv:1,t:'p',d:r=>`+${3*R1(r)}% dodge, +${5*R1(r)}% damage.`,mod:r=>({dodge:3*r,dmgP:5*r})},
  {id:'pause',n:'Dramatic Pause',lv:3,t:'a',mp:4,d:r=>`Weapon hit for ${70+10*R1(r)}% damage and stun for 1 round.`,e:r=>({hit:.7+.1*r,stun:1})},
  {id:'spin',n:'Spin Move',lv:6,req:'jazz',t:'p',d:r=>`${6*R1(r)}% chance to attack again for free.`,mod:r=>({dbl:6*r})},
  {id:'moon',n:'Moonwalk',lv:6,req:'grace',t:'a',mp:5,d:r=>`Glide away: halve damage taken for ${2+R1(r)} rounds.`,e:r=>({shield:2+r})},
  {id:'finale',n:'Grand Finale',lv:12,req:'spin',t:'a',mp:12,d:r=>`Weapon hit for ${300+35*R1(r)}% damage. Always crits.`,e:r=>({hit:3+.35*r,crit:1})}]});
const MAXRK=20;
const er=r=>r<=5?r:5+(r-5)/3;
const rnd=s=>String(s).replace(/\d+\.\d+/g,x=>String(Math.round(+x)));
const ML={bag:' bag slots',brawn:' Brawn',weird:' Weird',sass:' Sass',gum:' Gumption',all:' to all stats',armor:' armor',dmg:' damage',dmgP:'% damage',spellP:'% spell and verbal damage',hp:' max HP',hpP:'% max HP',mp:' max MP',crit:'% crit chance',dodge:'% dodge',mf:'% magic find',gf:'% buttons found',ls:'% life steal',hpr:' HP per round',mpr:' MP per round',refl:'% damage reflected',dbl:'% chance to act twice'};
const fm=(k,v)=>`${v>0?'+':''}${v}${ML[k]}`;
const SLOTN={weapon:'Weapon',offhand:'Off-hand',head:'Hat',body:'Body',legs:'Pants',neck:'Necklace',ear:'Earrings',ring:'Ring',ring1:'Ring',ring2:'Ring',trinket:'Trinket'};
const JEWEL=['trinket','neck','ear','ring'];
const RL={normal:'Common',magic:'Magic',rare:'Rare',set:'Set',unique:'Legendary',ultra:'Ultra Rare',raid:'Raid'};
const RORD={raid:-2,ultra:-1,unique:0,set:1,rare:2,magic:3,normal:4};
const BASES={
 weapon:[['Rusty Ladle',1,[2,5]],['Umbrella',3,[3,8]],['Rolling Pin',6,[5,11]],['Office Stapler',9,[7,14]],['War Baguette',12,[10,19]],['Enchanted Spatula',18,[16,28]],['Cleaver of Reckoning',25,[24,40]]],
 head:[['Colander',1,2],['Tinfoil Hat',3,4],['Traffic Cone',6,7],['Saucepan Helm',10,11],['Wok Helm',16,16],['Dutch Oven Helm',24,22]],
 body:[['Bathrobe',1,3],['Cardigan',4,6],['Chainmail Onesie',7,10],['Plate Apron',11,15],['Quilted Fortress',16,21],['Oven-Mitt Mail',24,30]],
 trinket:[['Lucky Pebble',1,0],['Rubber Duck',4,0],['Novelty Mug',8,0],['Golden Whisk Charm',15,0]],
 offhand:[['Pot Lid',1,2],['Grimoire of Grocery Lists',4,0,{spellP:8,mp:6}],['Barn Door Shield',7,7],['Lantern of Mild Dread',11,0,{spellP:14,mpr:1}],['Tower Shield (a Door)',16,14],['Tome of Forbidden Recipes',22,0,{spellP:25,mp:20}]],
 legs:[['Sweatpants',1,2],['Corduroys of Silence',4,4],['Chainmail Culottes',8,8],['Leather Lederhosen',12,11],['Plate Pantaloons',17,16],['Trousers of Tremendous Girth',24,22]],
 neck:[['Shoelace Necklace',1,0,{hp:5}],['Bottlecap Pendant',5,0,{hp:10}],['Locket of Somebody Else',10,0,{hp:18}],['Amulet of Mild Warding',18,0,{hp:28,armor:4}]],
 ear:[['Clip-on Earring',1,0,{crit:1}],['Fishhook Earring',6,0,{crit:2}],['Bone Stud',12,0,{crit:3,dodge:1}],['Hoop of Holding',20,0,{crit:4,dodge:2}]],
 ring:[['Curtain Ring',1,0,{dmg:1}],['Onion Ring (Stale)',5,0,{hp:8}],['Mood Ring',10,0,{mp:8}],['Signet of Minor Nobility',18,0,{dmg:4}]]
};
const c2=l=>Math.ceil(l/2),c3=l=>Math.ceil(l/3);
const AFX=[
 ['p','Sturdy','armor',l=>[1,2+l]],['p','Sharp','dmg',l=>[1,1+c2(l)]],['p','Cruel','dmgP',l=>[5,10+Math.min(40,l)]],['p','Lucky','mf',l=>[5,10+l*3]],
 ['p','Thirsty','ls',l=>[2,3+c3(l)]],['p','Pondering','mp',l=>[3,5+l]],['p','Greedy','gf',l=>[10,20+l*3]],['p','Arcane','spellP',l=>[5,10+Math.min(40,l)]],
 ['s','of Brawn','brawn',l=>[1,2+c2(l)]],['s','of Weirdness','weird',l=>[1,2+c2(l)]],['s','of Sass','sass',l=>[1,2+c2(l)]],['s','of Gumption','gum',l=>[1,2+c2(l)]],
 ['s','of Dodging','dodge',l=>[2,3+c3(l)]],['s','of Crits','crit',l=>[2,3+c3(l)]],['s','of the Nap','hp',l=>[5,8+l*3]],['s','of Regrowth','hpr',l=>[1,1+Math.ceil(l/4)]]
];
const RN1=['Grim','Soggy','Doom','Spite','Gravy','Brine','Moth','Crumb','Woe','Dread','Tepid','Grudge'];
const RN2={weapon:['Ladle','Whack','Bonk','Spoon'],head:['Lid','Crown','Dome','Hood'],body:['Wrap','Shell','Coat','Robe'],trinket:['Charm','Doodad','Bauble','Trinket'],offhand:['Lid','Tome','Shield','Lantern'],legs:['Britches','Trousers','Slacks','Pantaloons'],neck:['Choker','Locket','Noose','Pendant'],ear:['Stud','Hoop','Dangle','Earwig'],ring:['Loop','Band','Signet','Knuckle']};
const SETS={
 gerald:{n:"Gerald's Retail Regalia",items:[{slot:'head',base:'Visor',name:"Gerald's Visor",lv:2,armor:4,mods:{sass:3,gf:15}},{slot:'body',base:'Vest',name:"Gerald's Vest",lv:2,armor:6,mods:{gum:4}},{slot:'trinket',base:'Name Tag',name:"Gerald's Name Tag",lv:2,mods:{mf:15}}],bon:{2:{gf:30,mf:20},3:{all:4,dodge:8}}},
 laundry:{n:'Laundry Day',items:[{slot:'trinket',base:'Sock',name:'Mismatched Sock',lv:3,mods:{hpr:1,gum:3}},{slot:'body',base:'Bathrobe',name:'Damp Bathrobe',lv:3,armor:5,mods:{hp:20}}],bon:{2:{hp:40,hpr:3,refl:10}}},
 tax:{n:"The Tax Man's Ensemble",items:[{slot:'weapon',base:'Pen',name:'Red Pen of Judgment',lv:6,min:5,max:12,mods:{weird:4,crit:4}},{slot:'head',base:'Visor',name:"Auditor's Visor",lv:6,armor:6,mods:{weird:3}},{slot:'body',base:'Waistcoat',name:'Pinstripe Waistcoat',lv:6,armor:10,mods:{mp:15}}],bon:{2:{crit:8,spellP:15},3:{spellP:25,mpr:2,all:3}}}
};
const UNQ=[
 {slot:'weapon',base:'Ladle',name:'The Ladle of Destiny',lv:5,min:6,max:14,mods:{brawn:6,ls:6,crit:5}},
 {slot:'weapon',base:'Whisk',name:'Whisk of Whispers',lv:3,min:3,max:8,mods:{weird:6,spellP:30,mpr:2}},
 {slot:'trinket',base:'Spoon',name:'Spoon of Infinite Regret',lv:4,mods:{dmgP:25,hp:-10,dbl:10}},
 {slot:'trinket',base:'Megaphone',name:'Megaphone of Grievance',lv:6,mods:{sass:8,crit:10,spellP:15}},
 {slot:'body',base:'Cardigan',name:'The Cardigan of Unbearable Coziness',lv:7,armor:14,mods:{gum:8,hpP:15,hpr:2}},
 {slot:'head',base:'Crown',name:"Grumblesnatch's Crown",lv:9,armor:12,mods:{all:5,mf:40}},
 {dun:'socks',slot:'weapon',base:'Scepter',name:'The Unpaired Scepter',lv:10,min:14,max:26,mods:{brawn:10,ls:8,dbl:10}},
 {dun:'socks',slot:'head',base:'Crown',name:'Crown of Lost Socks',lv:10,armor:18,mods:{all:8,dodge:10}},
 {dun:'vault',slot:'trinket',base:'Ledger',name:'Ledger of Eternal Debt',lv:16,mods:{spellP:60,weird:15,mpr:4}},
 {dun:'vault',slot:'body',base:'Waistcoat',name:'Pinstripe Phylactery',lv:16,armor:25,mods:{hpP:25,refl:20,sass:12}},
 {dun:'pantry',slot:'weapon',base:'Ladle',name:'The Ladle Eternal',lv:22,min:25,max:45,mods:{brawn:20,dmgP:50,crit:10}},
 {dun:'pantry',slot:'trinket',base:'Bowl',name:'Bowl of Infinite Soup',lv:22,mods:{hpr:10,hpP:30,all:10}}
];
SETS.deep={dun:1,n:'Vestments of the Deep Pantry',items:[{slot:'weapon',base:'Fork',name:'Fork of the Deep',lv:12,min:15,max:27,mods:{dmgP:20,all:4}},{slot:'head',base:'Chef Hat',name:'Toque of the Deep',lv:12,armor:15,mods:{weird:8,crit:6}},{slot:'body',base:'Apron',name:'Apron of the Deep',lv:12,armor:22,mods:{gum:10,hp:40}},{slot:'trinket',base:'Timer',name:'Egg Timer of the Deep',lv:12,mods:{sass:8,mf:30}}],bon:{2:{dmgP:15,all:6},3:{crit:12,spellP:30,hpr:4},4:{dmgP:50,dbl:12,mf:80}}};
// dungeons: id, name, req level, monster level range, monsters, boss
const DUN=[
 {id:'socks',n:'The Sock Catacombs',lv:8,ml:[10,12],m:[['Crypt Sock','ghost'],['Lint Lich','golem'],['Bleached Wraith','sheet']],b:['The Sock Monarch','ghost',['fast','vamp']]},
 {id:'vault',n:'The Audit Vaults',lv:14,ml:[16,18],m:[['Vault Auditor','goblin'],['Ancient Receipt','paper'],['Compliance Imp','imp']],b:['The Chief Financial Lich','goblin',['curse','fire','stone']]},
 {id:'pantry',n:'The Bottomless Pantry',lv:20,ml:[22,25],m:[['Feral Casserole','blob'],['Expired Goose','bird'],['Pantry Weed','plant']],b:['The Soup Titan','dragon',['fast','fire','vamp']]}
];
const DIFF=[{n:'Normal',lv:0,mf:0,x:1},{n:'Nightmare',lv:8,mf:100,x:1.5},{n:'Hell',lv:16,mf:250,x:2}];
const AFN={fast:'Extra Fast',vamp:'Vampiric',curse:'Cursed',fire:'Fire Enchanted',stone:'Stone Skin'};
const AFD={fast:'often attacks twice',vamp:'heals from damage it deals',curse:'drains your MP',fire:'hits 30% harder',stone:'takes 30% less damage'};
const DROOMS=5;
const CONS={soup:{n:'Slightly Warm Soup',d:'Restores 25 HP or 15% of your max HP, whichever is more. Tepid. Something in it blinked.',p:12,hp:25,pct:.15},stew:{n:'Hearty Stew',d:'Restores 70 HP or 35% of your max HP, whichever is more. Contains at least one mystery chunk. The chunk had a name.',p:40,hp:70,pct:.35},grog:{n:'Fizzy Grog',d:'Restores 15 MP or 30% of your max MP, whichever is more. Tastes purple. Leaves your teeth glowing for a week.',p:18,mp:15,mpct:.3}};
// monsters: name, sprite, hp mult, atk mult, special
const ZN=[
 {id:'meadow',n:'The Suspicious Meadow',lv:1,ml:[1,2],d:'The grass is watching. The grass is hungry. Mind your ankles.',m:[['Angry Dandelion','plant',1,1],['Goose with Opinions','bird',1.1,1.1,'double'],['Lost Tourist Slime','blob',.9,.9,'steal']]},
 {id:'laundry',n:'The Haunted Laundromat',lv:3,ml:[3,5],d:'Open 24 hours. The stains never come out. Some of them are people.',m:[['Sock Wraith','ghost',1,1,'drain'],['Possessed Dryer Sheet','sheet',.9,1.2],['Lint Golem','golem',1.5,.8,'tank']]},
 {id:'tax',n:'The Goblin Tax Office',lv:6,ml:[6,8],d:'Now serving number 3. Numbers 4 through 8 were eaten. You are number 9,000.',m:[['Goblin Auditor','goblin',1,1,'steal'],['Form 27-B Elemental','paper',1,1.1,'drain'],['Middle-Management Imp','imp',1.1,1,'heal']]},
 {id:'lair',n:'The Lair of Grumblesnatch',lv:9,d:'Smells like burnt toast and unresolved grievances. Needs a Key Made of Spite.',boss:1},
 {id:'queue',n:'The Endless Queue',lv:9,d:'Monsters match your level. Forever. Your call is important to them.',post:1}
];
const SPC={double:'sometimes attacks twice',steal:'steals buttons',drain:'drains MP',tank:'takes 30% less damage',heal:'heals itself',boss:'attacks twice, heals once'};
const NC={
 meadow:[{t:'A Bench of Contemplation',d:'A bench sits alone in the meadow. Its plaque says "For Thinking".',o:[['Sit and think deeply',()=>{S.st.weird++;return'You think about soup for an hour. Your Weird goes up by 1.'}],['Lie down on it',()=>{heal(15,0);return'You nap. You feel 15 HP better and slightly judged.'}]]},
  {t:'A Button in the Mud',d:'Something shiny pokes out of the mud. It is a button. It is several buttons.',o:[['Dig them out',()=>{S.btn+=12;return'You gain 12 buttons. Your hands gain mud.'}],['Leave them for someone who needs them more',()=>{S.st.sass++;return'You feel smug. Your Sass goes up by 1.'}]]}],
 laundry:[{t:'The Change Machine',d:'An ancient change machine whirs. A sign reads: "Feed Me".',o:[['Feed it 20 buttons',()=>{if(S.btn<20)return"You don't have 20 buttons. The machine sighs.";S.btn-=20;if(Math.random()<.5){S.btn+=55;return'It coughs up 55 buttons! Profit!'}return'It eats your buttons and burps.'}],['Kick it',()=>{S.st.gum++;S.hp=Math.max(1,S.hp-5);return'Ow. You lose 5 HP. Your Gumption goes up by 1.'}]]},
  {t:'Lost and Found',d:'A bin of abandoned clothing. Something in there is glowing slightly.',o:[['Rummage',()=>{const it=genItem(5,60);return addItem(it)?`You find ${nm(it)}!`:'Your bag is full.'}],['Respect the dead socks',()=>{S.st.brawn++;return'You show restraint. Your Brawn goes up by 1, somehow.'}]]}],
 tax:[{t:'Form 1040-EZ-ish',d:'A goblin slides you a form. "Fill this out or eat it. Those are the rules."',o:[['Fill it out',()=>`<span class="good">Paperwork is its own kind of combat. You gain 40 XP.</span>`+gainXP(40)],['Eat it',()=>{heal(40,0);return'It tastes of bureaucracy. You regain 40 HP.'}]]}],
 queue:[{t:'A Very Long Wait',d:'The queue shuffles forward one step. Someone hands you a pamphlet.',o:[['Read the pamphlet',()=>{S.skp++;return'It is surprisingly educational. You gain 1 skill point!'}],['Fold it into a hat',()=>{S.sp+=2;return'Excellent hat. You gain 2 stat points.'}]]}]
};
const MAXADV=30,VER=2;
let S=null,L=[],isMod=false;
const bagMax=()=>isMod?500:100+perk('bag')*10+eqBag();
const eqBag=()=>{let n=0;if(S&&S.eq)for(const k in S.eq){const it=S.eq[k];if(it&&it.mods&&it.mods.bag)n+=it.mods.bag}return n};
const M=k=>k==='inf'||(isMod&&S.mod&&S.mod[k]); // adventures are unlimited for everyone
const canEq=it=>!(hc('naked')&&(it.slot==='head'||it.slot==='body'||it.slot==='legs'))&&(isMod||S.lv>=it.req);
const has=(f,x)=>f.spc===x||(f.aff||[]).includes(x);
const BAL={hp:15,q:14,atk:18,arm:8,xp:2.4};const MS=ml=>{ml=Math.max(0,ml);return 1+ml/BAL.hp+(ml/BAL.q)**2},MA=ml=>1+Math.max(0,ml)/BAL.atk,MSD=ml=>1+Math.max(0,ml)/22,MAD=ml=>1+Math.max(0,ml)/30;
const xpNeed=()=>Math.round(22*S.lv**BAL.xp+20);
const rk=id=>S.sk[id]||0;
const nm=it=>`<b class="r-${it.r}">${enm(it)}</b>`;
function fresh(name,cls){S={ver:VER,name,cls,lv:1,xp:0,st:{...CLS[cls].base},sp:0,skp:1,sk:{},hp:1,mp:1,btn:25,adv:MAXADV,day:1,cons:{soup:3},bag:[],eq:{weapon:null,offhand:null,head:null,body:null,legs:null,neck:null,ear:null,ring1:null,ring2:null,trinket:null},key:false,taxFights:0,clears:{},mod:{},dun:null,won:false,view:'map',fight:null,nc:null,log:[],stock:[]};
 S.tips={};S.eq.weapon=mk({slot:'weapon',base:'Rusty Ladle',name:STARTW[cls]||'Rusty Ladle',r:'normal',ilvl:1,req:1,min:2,max:5,mods:{}});restock();const d=D();S.hp=d.hp;S.mp=d.mp}
function mods(){const m={},add=o=>{for(const k in o)m[k]=(m[k]||0)+o[k]},cnt={};
 for(const s in S.eq){const it=S.eq[s];if(!it)continue;add(it.mods||{});if(it.gems&&it.gems.length)add(gemMods(it));if(it.armor)add({armor:it.armor});if(it.set)(cnt[it.set]=cnt[it.set]||new Set()).add(it.name)}
 for(const k in cnt)cnt[k]=cnt[k].size;
 for(const k in cnt){const b=SETS[k].bon;for(const n in b)if(cnt[k]>=+n)add(b[n])}
 for(const s of SK[S.cls])if(s.t==='p'&&rk(s.id)){const o=s.mod(er(rk(s.id)));for(const k in o)o[k]=Math.round(o[k]);add(o)};
 const pp=petPassive();if(pp)add(pp);ascMods(add);if(rested()&&home().mf)add({mf:home().mf});
 return{m,cnt}}
function D(){const{m,cnt}=mods(),g=k=>m[k]||0,st={};for(const k in STATS)st[k]=S.st[k]+g(k)+g('all');
 const w=S.eq.weapon,flat=g('dmg')+st.brawn*.6+S.lv*.5,mul=1+g('dmgP')/100,armor=g('armor')+Math.floor(st.gum/2);
 return{m,cnt,st,dmin:Math.round(((w?w.min:1)+flat)*mul),dmax:Math.round(((w?w.max:3)+flat)*mul),sp:1+g('spellP')/100,
  hp:Math.max(5,Math.round((15+st.gum*2+S.lv*3+g('hp'))*(1+g('hpP')/100))),mp:Math.round(5+st.weird*2+S.lv*3+g('mp')),armor,red:armor/(armor+40),
  crit:Math.min(60,Math.round(5+st.sass*.3+g('crit'))),dodge:Math.min(45,Math.round(3+st.sass*.3+g('dodge'))),
  hpr:g('hpr')+Math.floor(S.lv/6),mpr:g('mpr')+Math.floor(st.weird/10)+1+Math.floor(S.lv/8),ls:Math.min(20,g('ls')),mf:Math.min(300,g('mf')+(S.curator?15:0))+(M('mf')?1000:0),gf:Math.min(200,g('gf')+(S.curator?15:0)+perk('adv')*4+(rested()?home().adv*3:0)),refl:Math.min(50,g('refl')),dbl:Math.min(40,g('dbl'))}}
const hitCh=(d,ml)=>Math.max(.5,Math.min(.97,.82+d.st.sass*.006-(ml-S.lv)*.04));
function consHeal(k){const c=CONS[k],d=D();heal(Math.max(c.hp||0,Math.round(d.hp*(c.pct||0))),Math.max(c.mp||0,Math.round(d.mp*(c.mpct||0))))}
function heal(h,m){const d=D();S.hp=Math.min(d.hp,S.hp+h);S.mp=Math.min(d.mp,S.mp+m)}
function clamp(){const d=D();S.hp=Math.min(S.hp,d.hp);S.mp=Math.min(S.mp,d.mp)}
function gainXP(n){if(S.lv>=LVCAP){S.xp=0;return''}n=Math.round(n*(1+perk('xp')*.03+(rested()?home().xp/100:0)));S.xp+=n;let out='';while(S.lv<LVCAP&&S.xp>=xpNeed()){S.xp-=xpNeed();try{navigator.vibrate&&navigator.vibrate(20)}catch(e){};S.lv++;S.sp+=5;S.skp++;const d=D();S.hp=d.hp;S.mp=d.mp;out+=`<p class="good">Level up! You are now level ${S.lv}. ${pick(LVL)} You gain 5 stat points and 1 skill point.</p>`}if(S.lv>=LVCAP){S.xp=0;out+=`<p class="r-unique"><b>Level ${LVCAP}! That's the cap.</b> The Reincarnation Clerk would like a word (⋯ → Ascension).</p>`}return out}

// ---------- loot ----------
function mk(it){if(!it.id)it.id=Math.random().toString(36).slice(2,10);if(it.sock==null&&it.slot)it.sock=sockRoll(it.r);if(!it.gems)it.gems=[];it.v=Math.round((4+it.ilvl*2)*{normal:1,magic:2.5,rare:5,set:8,unique:12,ultra:40,raid:30}[it.r]);return it}
// live drop-rate settings: admin Combat Lab knobs (server), else these defaults
const KV=(k,d)=>{const v=typeof KN!=='undefined'?KN[k]:undefined,n=+v;return v!=null&&v!==''&&!isNaN(n)?n:d};
const DCH=(pct,k)=>Math.min(1,Math.max(0,pct/100*(k?KV(k,100)/100:1)*KV('d_all',100)/100));
function rollR(mf){const bu=KV('r_unique',1.5),bs=KV('r_set',3),br=KV('r_rare',9),bm=KV('r_magic',30),mm=mf/100,u=bu*(1+mm*KV('mf_unique',150)/100),s=bs*(1+mm*KV('mf_set',150)/100),r=br*(1+mm*KV('mf_rare',67)/100),m=bm*(1+mm*KV('mf_magic',100)/100);let x=Math.random()*(u+s+r+m+Math.max(0,98.5-bu-bs-br-bm));
 if((x-=u)<0)return'unique';if((x-=s)<0)return'set';if((x-=r)<0)return'rare';if((x-=m)<0)return'magic';return'normal'}
function genItem(il,mf=0,rar,slot,all){rar=rar||rollR(mf);
 if(rar==='unique'){let p=UNQ.filter(u=>(all||(!u.dun&&u.lv<=il+3))&&(!slot||u.slot===slot));const near=p.filter(u=>u.lv>=il-12);if(near.length&&!all)p=near;if(p.length){const u=pick(p);return mk(scaleU({...u,r:'unique',ilvl:il,req:u.lv,mods:{...u.mods}},il,u.lv))}rar='rare'}
 if(rar==='set'){const p=Object.entries(SETS).filter(([k,s])=>all||!s.dun).flatMap(([k,s])=>s.items.map(i=>({...i,set:k}))).filter(i=>(all||i.lv<=il+3)&&(!slot||i.slot===slot));if(p.length){const i=pick(p);return mk(scaleU({...i,set:i.set,r:'set',ilvl:il,req:i.lv,mods:{...i.mods}},il,i.lv))}rar='rare'}
 slot=slot||pick(['weapon','weapon','weapon','head','head','body','body','trinket','offhand','offhand','legs','legs','neck','ear','ring','ring']);if(JEWEL.includes(slot)&&rar==='normal')rar='magic';
 const bs=BASES[slot].filter(b=>b[1]<=il),b=bs[Math.max(0,bs.length-1-R(0,1))];
 const it={slot,base:b[0],r:rar,ilvl:il,req:b[1],mods:{}};
 if(slot==='weapon'){it.min=b[2][0];it.max=b[2][1]}else if(b[2])it.armor=b[2];
 if(b[3])for(const k in b[3])it.mods[k]=Math.round(b[3][k]*(1+(il-b[1])*.04));
 let n=rar==='magic'?R(1,2):rar==='rare'?R(3,5):0,pre=null,suf=null;const pool=AFX.slice();
 while(n>0&&pool.length){const a=pool.splice(R(0,pool.length-1),1)[0];if(rar==='magic'&&((a[0]==='p'&&pre)||(a[0]==='s'&&suf)))continue;
  const[lo,hi]=a[3](il);it.mods[a[2]]=(it.mods[a[2]]||0)+R(lo,hi);if(a[0]==='p')pre=pre||a[1];else suf=suf||a[1];n--}
 it.name=rar==='normal'?b[0]:rar==='magic'?[pre&&!b[0].includes(pre)?pre:null,b[0],suf].filter(Boolean).join(' '):pick(RN1)+' '+pick(RN2[slot]);
 if(rar==='rare')it.req=Math.min(LVCAP,Math.max(b[1],il-2));it.req=Math.min(LVCAP,it.req);
 return mk(it)}
function scaleU(it,il,lv){const k=Math.min(1.8,1+Math.max(0,il-lv-3)/30);if(k>1.01){for(const x in it.mods)if(it.mods[x]>0&&x!=='bag')it.mods[x]=Math.round(it.mods[x]*k);if(it.armor)it.armor=Math.round(it.armor*k);if(it.min){it.min=Math.round(it.min*k);it.max=Math.round(it.max*k)}}return it}
function addItem(it){if(S.bag.length<bagMax()){S.bag.push(it);return true}S.mail=S.mail||[];if(S.mail.length>=100)return false;S.mail.push(it);S.mailNew=(S.mailNew||0)+1;if(S.fight)L.push(`<p class="soft">Your bag is full, so ${it.name} went to your Lost &amp; Found (in the Bag).</p>`);return true}
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
const bossy=f=>!!(f&&(f.raid||f.boss||f.zboss||f.marge||f.dboss));
function restock(){S.stock=[0,1,2,3].map(i=>genItem(Math.max(1,S.lv),0,i<2?'normal':'magic'))}

// ---------- adventure & combat ----------
function adventure(id,sub){const z=ZN.find(x=>x.id===id);if(!z)return;let sz=subOf(id,sub);if(sz&&sz.req&&S.lv<sz.req&&!isMod)sz=(SUBZ[id]||[])[0]||null;if(sz&&!z.mob&&subLock(z,sz))sz=(SUBZ[id]||[]).find(q=>!q.boss&&!subLock(z,q))||null;S.lastSub=sz?sz.id:'';S.log=[];S.dun=null;if(!(sz&&sz.boss)&&!z.boss)noteRecent(id,sz&&sz.id);
 if(S.adv<=0&&!M('inf')){S.view='map';S.log=['<p>You are far too tired. Go to sleep.</p>'];return}
 if(S.hp<=0){S.view='map';S.log=['<p>You are Beaten Up. Eat some soup or sleep it off.</p>'];return}
 if(!M('inf'))S.adv--;
 if(sz&&sz.boss)return zoneBoss(z,sz);
 if(NC[id]&&Math.random()<.18){S.nc={z:id,i:R(0,NC[id].length-1),done:false};S.view='nc';return}
 if(!z.boss&&!(sz&&sz.id==='hall')&&ultraRoll())return ultraFight(id,sz);
 if(z.mob)return mobFight(z,sz);
 let f;
 if(z.boss){if(S.bossDay===today()&&!isMod){S.view='map';return}S.bossDay=today()}
 if(z.boss)f={n:'Grumblesnatch the Moderately Large',sp:'dragon',lv:10,hp:Math.round((700+(S.won?S.lv*15:0))*(S.won?MS(S.lv):1)),atk:Math.round((30+(S.won?Math.round(S.lv*.8):0))*(S.won?MA(S.lv):1)),xp:S.won?150:400,b:S.won?[40,80]:[200,300],spc:'boss',boss:1};
 else{const m=z.post?pick(ZN.filter(x=>x.m).flatMap(x=>x.m)):wpick(z.m,sz&&sz.w),ml=(z.post?R(S.lv,S.lv+2):R(...z.ml))+(sz?sz.lv:0),el=Math.random()<(sz&&sz.ch||.12);
  f={n:(el?'Champion ':'')+(z.post?'Queue-Hardened ':'')+m[0],sp:m[1],lv:ml,hp:Math.round((12+ml*8)*m[2]*(el?1.8:1)*MS(ml)),atk:Math.round((2+ml*1.4)*m[3]*(el?1.3:1)*MA(ml)),xp:Math.round((6+ml*4)*(el?2.5:1)),b:[ml*2,ml*4+3],spc:m[4],elite:el}
  if(z.post){f.hp=Math.round(f.hp*(1+S.lv*.1));f.atk=Math.round(f.atk*(1+S.lv*.05));f.xp=Math.round(f.xp*1.25);f.b=f.b.map(x=>Math.round(x*1.3))}
  if(id==='tax'){S.taxFights++;if(m[0]==='Goblin Auditor'&&!S.key)f.key=S.taxFights>=8?1:.25}}
 if(sz){f.sub=sz.id;if(sz.btn)f.b=f.b.map(x=>Math.round(x*sz.btn));if(sz.mf)f.mfb=sz.mf}
 Object.assign(f,{max:f.hp,z:id,over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});
 S.fight=f;S.view='fight';
 S.log=[`<p>A level ${f.lv} <b class="${f.boss?'r-unique':f.elite?'r-magic':''}">${f.n}</b> appears! ${pick(MQ[f.n.replace(/^(Champion |Queue-Hardened )+/,'')]||GQ)}${f.spc?` <span class="soft">(It ${SPC[f.spc]}.)</span>`:''}</p>`]}
const dunHPM=()=>{const r=gearPow()/(26*Math.max(1,S.lv)**2.05);return+(2*Math.min(1.5,Math.max(.75,r**.6))).toFixed(2)};
function enterDun(id,di){S.log=[];if(S.hp<=0){S.view='map';S.log=['<p>You are Beaten Up. Heal before delving.</p>'];return}S.dun={id,di,room:0,hpm:dunHPM()};nextRoom()}
function nextRoom(){const r=S.dun;if(!r||r.dead||r.done)return;const ab=r.id==='abyss',g=ab?abyssG(r):DUN.find(x=>x.id===r.id),df=ab?{lv:0,x:1+r.tier*.15,mf:200+r.tier*15,n:'Tier '+r.tier}:DIFF[r.di];S.log=[];
 if(!M('inf')){if(S.adv<1){S.view='map';S.log=['<p>You are too tired to go deeper. Sleep, and the dungeon resets.</p>'];return}S.adv--}
 r.room++;const boss=r.room===DROOMS,ml=R(...g.ml)+df.lv+(boss?2:0);let f;
 if(boss)f={n:g.b[0],sp:g.b[1],lv:ml,hp:Math.round((12+ml*8)*2.6*(ab?2.6:4)*MSD(ml)*(ab?1:r.hpm||2)),atk:Math.round((2+ml*1.4)*1.7*1.3*MAD(ml)),xp:Math.round((6+ml*4)*8*df.x),b:[ml*15*df.x,ml*30*df.x],aff:g.b[2],spc:'boss',boss:1,dboss:1};
 else{const m=pick(g.m),aff=[],pool=Object.keys(AFN);while(aff.length<(r.room>=4?2:1)){const a=pick(pool);if(!aff.includes(a))aff.push(a)}
  f={n:aff.map(a=>AFN[a]).join(' ')+' '+m[0],sp:m[1],lv:ml,hp:Math.round((12+ml*8)*2.6*MSD(ml)*(ab?1:r.hpm||2)),atk:Math.round((2+ml*1.4)*1.7*MAD(ml)),xp:Math.round((6+ml*4)*3*df.x),b:[ml*3*df.x,ml*6*df.x],aff,elite:1}}
 if(ab)abyssMod(f,r);
 Object.assign(f,{max:f.hp,z:'dun',dun:1,over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});S.fight=f;S.view='fight';
 S.log=[`<p>${boss?'<b>The dungeon boss awakens!</b> ':''}${/^The /.test(f.n)?'':`A level ${f.lv} `}<b class="${boss?'r-unique':'r-magic'}">${f.n}</b>${/^The /.test(f.n)?` (level ${f.lv})`:''} blocks the way. <span class="soft">(It ${[...new Set([...f.aff.map(a=>AFD[a]),...(boss?['attacks twice','heals once','enrages at half health']:[])])].join(', ')}.)</span></p>`]}
function dunLoot(f,d){if(S.dun.id==='abyss')return abyssLoot(f,d);const r=S.dun,df=DIFF[r.di],give=it=>L.push(addItem(it)?`<p>It drops ${nm(it)}! <span class="soft">${RL[it.r]} ${SLOTN[it.slot].toLowerCase()}</span>${upB(it)}</p>`:`<p class="soft">It drops ${nm(it)} but your bag is full.</p>`);
 if(f.boss){const n=Math.round(KV('d_dboss_n',3))+r.di;for(let i=0;i<n;i++)give(genItem(f.lv,d.mf+300+df.mf));
  const boost=1+r.di*.5;
  if(Math.random()<DCH(KV('d_dun_leg',25)*boost)||M('mf')){const u=pick(UNQ.filter(x=>x.dun===r.id));give(mk({...u,r:'unique',ilvl:f.lv,req:u.lv,mods:{...u.mods},id:null}))}
  if(Math.random()<DCH(KV('d_dun_set',15)*boost)||M('mf')){const i=pick(SETS.deep.items);give(mk({...i,set:'deep',r:'set',ilvl:f.lv,req:i.lv,mods:{...i.mods}}))}
  const k=r.id+':'+r.di;S.clears[k]=(S.clears[k]||0)+1;r.done=1;
  L.push(`<p class="r-unique"><b>Dungeon cleared on ${df.n}!</b> ${r.di<2&&S.clears[k]===1?`${DIFF[r.di+1].n} difficulty is now open.`:''}</p>`)}
 else if(Math.random()<DCH(KV('d_dun',60)))give(genItem(f.lv,d.mf+150+df.mf));
 if(Math.random()<DCH(KV('d_dun_stew',35))){S.cons.stew=(S.cons.stew||0)+1;L.push('<p>It drops a Hearty Stew.</p>')}}
function allItems(){const o=[];for(const sl in BASES)for(const b of BASES[sl])o.push(mk({slot:sl,base:b[0],name:b[0],r:'normal',ilvl:b[1],req:b[1],mods:{},...(sl==='weapon'?{min:b[2][0],max:b[2][1]}:b[2]?{armor:b[2]}:{})}));
 for(const k in SETS)for(const i of SETS[k].items)o.push(mk({...i,set:k,r:'set',ilvl:i.lv,req:i.lv,mods:{...i.mods}}));
 for(const u of UNQ)o.push(mk({...u,r:'unique',ilvl:u.lv,req:u.lv,mods:{...u.mods}}));return o}
const MQ={'Angry Dandelion':['It has been angry since it was a seed.','It is mostly fluff, spite and one tooth.','It has eaten a bee. Alive. On purpose.'],
 'Goose with Opinions':['It has opinions about your posture and your liver.','It honks in a minor key. Something wet is stuck in its beak.','It is wearing a tiny badge that says "Manager". The badge is bloody.'],
 'Lost Tourist Slime':['It asks you for directions, then tries to digest you.','It is wearing a fanny pack. The fanny pack has teeth.','You can see the last tourist inside it. He waves.'],
 'Sock Wraith':['It was lost in the dryer in 1987. It has been eating feet ever since.','It smells of regret, fabric softener and toes.'],
 'Possessed Dryer Sheet':['It crackles with static and malice. It has smothered six people. Gently.','It is mountain-fresh and deeply murderous.'],
 'Lint Golem':['It is made of every sock you ever lost, and at least one toenail collection.','It is surprisingly soft. It hugs to kill.'],
 'Goblin Auditor':['It has already found three errors in your face and plans to correct them with a knife.','It adjusts its tiny glasses. They are made from a previous adventurer\'s teeth.'],
 'Form 27-B Elemental':['It must be filled out in triplicate. In blood. Blue ink will not be accepted.','It gives paper cuts. Thousands of them. Slowly.'],
 'Middle-Management Imp':['It would like to circle back on your death. Your death has been moved to this afternoon.','It schedules a meeting about removing your organs. Attendance is mandatory.'],
 'Grumblesnatch the Moderately Large':['It is eating toast. The toast has a hand in it.','It is the size of a medium van and has digested at least two of them.']};
const GQ=['It looks like it has unfinished business with your kneecaps.','It looks like it eats adventurers, but only on weekends.','It looks emotionally unavailable and physically very pointy.','It is wearing someone else\'s boots. The someone is still in them.','It looks like it peaked in high school and has been biting people ever since.','It smells like a crime scene that got rained on.'];
const MISS=['You {v} it, but miss so badly a nearby crow starts laughing.','You try to {v} it. You hit a tree. The tree is now your enemy too.','You miss. Your weapon looks at you with disappointment.','You swing with total confidence and zero accuracy.','You miss and nearly remove your own ear. Nearly.'];
const CRIT=['<b>CRITICAL!</b> Bits of it are now in a different postcode.','<b>CRITICAL!</b> Its ancestors felt that one.','<b>CRITICAL!</b> Something squelched. You choose not to look.','<b>CRITICAL!</b> Its spleen files for divorce.','<b>CRITICAL!</b> A nearby bard faints, then starts writing.'];
const EVB=['bites','gnaws on','headbutts','chews thoughtfully on','emotionally and physically damages','licks, then bites,','jabs a sharpened spoon into','sneezes something wet on','files a complaint against your face and then punches','tries to wear your skin as a hat, briefly, and hurts'];
const DODGE=['{n} lunges, but you dodge. It hits the floor teeth-first.','{n} swings and misses. You do a little victory dance over nothing in particular.','{n} attacks your shadow. Your shadow will need therapy.','You dodge {n} by falling over at exactly the right moment.'];
const KILL=['{n} explodes into a fine, apologetic mist.','{n} falls apart in a way that will be hard to explain to its family.','{n} dies dramatically, then dies again for emphasis.','{n} is reduced to a small pile of regret and gristle.','{n} keels over. Its last words are "tell my mother... nothing".','{n} goes limp. A vulture takes notes.','{n} splits neatly in two. Both halves look surprised.'];
const DEATH=['You have been defeated. A crow steals one of your eyebrows.','You collapse. Several geese stand on you to feel tall.','You are defeated and briefly become a cautionary tale for small children.','You black out. Gerald charges your corpse for loitering.','You fall over. Something nibbles your toes while you\'re out. It was rude, but thorough.'];
const LVL=['You feel stronger, taller, and slightly more stabby.','Your bones grow. Loudly.','Somewhere, a monster shudders and doesn\'t know why.','A trumpet plays. It is made of bone. It is slightly out of tune.'];
const DREAM=['You dream of a soup that screams. You eat it anyway.','You dream you are a goose. You bite a man. It is the best day of your life.','You dream of filing taxes, and wake up screaming. Normal.','You dream about Gerald. He is standing at the foot of your bed. Wait. That\'s not a dream.','You dream of nothing. It is warm and quiet and you resent waking up.'];
const GER=['"No refunds. No questions. Some bloodstains."','"Everything is half off. The other half is in the back. Don\'t go in the back."','"I found most of this on previous customers. They didn\'t need it anymore."','"Gently used. Lightly haunted. Mostly rinsed."','"If it\'s cursed, that\'s a feature. If it\'s screaming, that\'s a premium feature."','"Buy two, get a third. Don\'t ask whose it was."'];
const FACT=['Shire fact: geese have no natural predators. They have checked.','Shire fact: soup counts as a vegetable if it once had a face.','Shire fact: the Endless Queue was started in 1612 by a man who wanted a refund. He is still in it. He is a skeleton now. He is still in it.','Shire fact: Gerald has never been seen blinking, sleeping, or casting a shadow.','Shire fact: 9 out of 10 dandelions are angry. The tenth has a knife.','Shire fact: the Lint Golem is 4% human. Nobody wants to talk about which 4%.','Shire fact: the town graveyard is full. The overflow lives in the laundromat.'];
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
function hit(kind,mult,verb,o={}){const f=S.fight,d=D();
 if(f.pvp&&!M('ohk')&&Math.random()*100<f.gd){L.push(`<p>${f.n} dodges with practiced smugness.</p>`);return 0}
 if(typeof aiPre==='function'&&!f.pvp&&aiPre(f,kind))return 0;
 if(kind!=='spell'&&!M('ohk')&&Math.random()>hitCh(d,f.lv)){L.push(`<p>${fill(pick(MISS),{v:verb})}</p>`);return 0}
 let x=kind==='melee'?R(d.dmin,d.dmax):(R(2,4)+(kind==='spell'?d.st.weird:d.st.sass)*.6+S.lv)*d.sp;
 x*=mult*(f.expose?1.2:1)*(f.pep?1.3:1)*(f.pvp?1-f.gr:1);if(M('ohk'))x=f.hp*10;const cr=o.crit||Math.random()*100<d.crit;if(cr)x*=2;if(has(f,'tank')||has(f,'stone'))x*=.7;if(typeof aiMul==='function'&&!f.pvp)x=aiMul(f,kind,x);x=Math.max(1,Math.round(x));f.hp-=x;
 L.push(`<p>${cr?pick(CRIT)+' ':''}You ${verb} it for <span class="dmg">${x}</span> damage.</p>`);
 if(d.ls){const h=Math.ceil(x*d.ls/100);heal(h,0);L.push(`<p class="soft">You steal ${h} HP.</p>`)}
 return x}
// global difficulty: every monster (not PvP ghosts) gets HARD x health and attack. Raid bosses keep their shared health pool.
let HARD=1.5;function harden(f){if(!f||f.h15||f.pvp||f.over)return;f.h15=1;f.atk=Math.round(f.atk*HARD);if(!f.raid){f.hp=Math.round(f.hp*HARD);f.max=Math.round(f.max*HARD)}if(f.mob){f.mob.per=Math.round(f.mob.per*HARD);f.mob.pa=Math.round(f.mob.pa*HARD)}if(typeof aiInit==='function')aiInit(f)}
function act(a){const f=S.fight;if(!f||f.over)return;harden(f);const d=D(),c=CLS[S.cls];L=[];f.round++;
 if(a==='atk'){hit('melee',1,pick(c.v));if(f.hp>0&&Math.random()*100<d.dbl){L.push('<p class="good">Encore! You go again.</p>');hit('melee',1,pick(c.v))}}
 else if(CONS[a]){if(!S.cons[a]||cur('nopot')||f.pvp||hc('nopot'))return;S.cons[a]--;if(CONS[a].dmg){const x=Math.round((CONS[a].dmg+S.lv*6)*(R(85,115)/100));f.hp-=x;L.push(`<p>You throw a ${CONS[a].n}. It explodes for <span class="dmg">${x}</span> damage. Crumbs everywhere.</p>`)}else{consHeal(a);L.push(`<p>You consume ${CONS[a].n}. <span class="good">${CONS[a].d}</span></p>`)}}
 else if(a==='run'){if(bossy(f)){L.push('<p>You try to run. The boss steps on your cape. There is no running from this one.</p>')}else if(Math.random()<.4+d.st.sass*.01){f.over=true;f.fled=1;if(S.dun){S.dun=null;L.push('<p>You flee the dungeon entirely, screaming in a dignified fashion. Whatever was further in can stay there.</p>')}else L.push('<p>You run away, screaming in a dignified fashion.</p>');S.log=S.log.concat(L);return}else L.push('<p>You try to run. Your legs refuse on principle. They have seen what you do with them.</p>')}
 else{const s=SK[S.cls].find(x=>x.id===a),r=rk(a);if(!s||!r||S.mp<mpc(s))return;S.mp-=mpc(s);const e=s.e(er(r));L.push(`<p>You use <b>${s.n}</b>!</p>`);
  if(e.hit){const x=hit(c.kind,e.hit,c.kind==='spell'?'blast':c.kind==='verbal'?'insult':'smash',e);
   if(x&&e.stun){f.stun=e.stun;L.push(`<p>${f.n} is stunned!</p>`)}
   if(x&&e.stunCh&&!bossy(f)&&Math.random()*100<e.stunCh){f.stun=2;L.push(`<p>${f.n} is too exhausted by your sigh to act.</p>`)}}
  if(e.shield){f.shield=e.shield;L.push(`<p class="good">A shimmering wall of soup surrounds you for ${e.shield} rounds.</p>`)}
  if(e.absorb){f.absorb=Math.round(d.st.weird*e.absorb);L.push(`<p class="good">You shelter ${f.absorb} damage worth of assets.</p>`)}
  if(e.dot){f.dot=[Math.max(1,Math.round(d.st.weird*e.dot)),4];f.weak=e.weak;L.push(`<p>${f.n} begins to depreciate.</p>`)}}
 if(f.hp<=0)return win();
 petAct(d);if(f.hp<=0)return win();
 enemy(d);if(S.hp<=0)return lose();
 if(f.dot){f.hp-=f.dot[0];L.push(`<p>${f.n} depreciates for <span class="dmg">${f.dot[0]}</span>.</p>`);if(--f.dot[1]<=0)f.dot=null;if(f.hp<=0)return win()}
 if(d.hpr||d.mpr)heal(d.hpr,d.mpr);if(f.shield)f.shield--;if(f.weak)f.weak--;if(f.expose)f.expose--;if(f.pep)f.pep--;
 if(f.raid&&f.round>=RAIDR&&!f.over)raidEnd(0);
 if(f.round>=60&&!f.over){f.over=true;f.fled=1;L.push('<p class="soft">Sixty rounds in, you and your opponent are both exhausted. It wanders off to lie down. So do you.</p>')}
 S.log=S.log.concat(L)}
function enemy(d){const f=S.fight;if(cur('regen')&&f.hp>0&&f.hp<f.max){const h=Math.ceil(f.max*.02);f.hp=Math.min(f.max,f.hp+h)}
 f._rd=0;if(typeof aiTurn==='function'&&!f.pvp&&aiTurn(f,d))return;
 if(f.stun>0){f.stun--;L.push(`<p>${f.n} is stunned and stares into the middle distance.</p>`);return}
 if(f.boss&&/^Grumblesnatch/.test(f.n)&&f.round%3===0&&f.hp<f.max){const h=Math.round(f.max*.1);f.hp=Math.min(f.max,f.hp+h);L.push(`<p>${f.n} eats a whole slice of the Shire\'s toast and heals <span class="good">${h}</span>. <span class="soft">(Stun him to stop his toast breaks.)</span></p>`);return}
 if((f.spc==='heal'&&f.hp<f.max*.5&&Math.random()<.3)||(f.spc==='boss'&&f.hp<f.max*.3&&!f.healed)){const h=Math.round(f.max*.2);f.hp+=h;f.healed=1;L.push(`<p>${f.n} eats a snack and heals <span class="good">${h}</span>.</p>`);return}
 if(f.dboss&&!f.rage&&f.hp<f.max*.5){f.rage=1;f.atk=Math.round(f.atk*1.4);L.push(`<p class="dmg"><b>${f.n} becomes enraged!</b></p>`)}
 if(f.raid)raidMech(f);const mbn=f.mob?mobRound(f):0;if(f.ultra&&f.round>=5){f.over=true;L.push(`<p class="soft">${f.n} checks a pocket watch, sighs, and leaves. Whatever it was carrying, it took with it.</p>`);return}
 const n=mbn||(((f.spc==='double'&&Math.random()<.25)||(f.spc==='boss'&&Math.random()<.3)||(has(f,'fast')&&Math.random()<.35))?2:1);if(n>1&&!f.mob)L.push(`<p>${f.n} attacks twice!</p>`);
 for(let i=0;i<n;i++){if(Math.random()*100<d.dodge){L.push(`<p>${fill(pick(DODGE),{n:f.n})}</p>`);continue}
  let x=f.atk*R(80,120)/100*(f.weak?.75:1)*(has(f,'fire')?1.3:1)*(1-(f.pvp?d.red:d.armor/(d.armor+40+BAL.arm*Math.max(0,f.lv))));if(f.shield)x*=.5;x=Math.max(1,Math.round(x));{const cap=Math.max(1,Math.round(d.hp*KV('max_hit',60)/100));x=Math.min(x,Math.max(1,cap-(f._rd||0)));f._rd=(f._rd||0)+x}if(M('god'))x=0;
  if(f.absorb){const ab=Math.min(f.absorb,x);f.absorb-=ab;x-=ab;if(ab)L.push(`<p class="soft">Your shelter absorbs ${ab}.</p>`)}
  if(has(f,'vamp')&&x){const v=Math.round(x*.5);f.hp=Math.min(f.max,f.hp+v)}
  S.hp-=x;L.push(`<p>${f.n} ${f.pvp?pick([`uses ${f.osk} on`,'swings at','lunges at','throws something sharp at']):pick(EVB)} you for <span class="dmg">${x}</span> damage.</p>`);
  if(d.refl&&x){const r=Math.max(1,Math.round(x*d.refl/100));f.hp-=r;L.push(`<p class="soft">${r} damage is reflected back.</p>`)}}
 if(f.spc==='steal'&&Math.random()<.3&&S.btn>0){const b=Math.min(S.btn,R(1,f.lv*2));S.btn-=b;L.push(`<p>${f.n} steals ${b} buttons!</p>`)}
 if((has(f,'drain')||has(f,'curse'))&&Math.random()<.3&&S.mp>0){const m=Math.min(S.mp,3+f.lv);S.mp-=m;L.push(`<p>${f.n} drains ${m} MP.</p>`)}}
function win(){if(S.fight.pvp)return pvpEnd(true);if(S.fight.raid){raidEnd(0);S.log=S.log.concat(L);return}const f=S.fight,d=D();f.over=true;f.hp=0;const b=Math.round(R(...f.b)*(1+d.gf/100));S.btn+=b;
 if(S.lv>f.lv+3)f.xp=Math.max(1,Math.round(f.xp*Math.max(.1,1-(S.lv-f.lv-3)*.15)));
 L.push(`<p>${fill(pick(KILL),{n:f.n})}</p><p class="good">You gain ${f.xp} XP and ${b} buttons.</p>`);
 storyKill(f);bountyKill(f);if(f.mob||f.marge)mobWin(f,d);zoneWin(f);if(f.ultra)ultraWin(f);
 if(f.dun){dunLoot(f,d)}else{
 const drops=f.mob||f.ultra||f.marge?0:f.boss?Math.round(KV('d_boss_n',3)):f.elite?(Math.random()<DCH(KV('d_elite',80))?1:0)+(Math.random()<DCH(KV('d_elite2',30))?1:0):(Math.random()<DCH(f.z==='hoard'?KV('d_hoard',50):KV('d_zone',35))?1:0);
 for(let i=0;i<drops;i++){const it=f.boss&&i===0&&!S.won?mk({...UNQ[5],r:'unique',ilvl:10,req:9,mods:{...UNQ[5].mods}}):(f.z==='hoard'&&typeof hoardItem==='function'?hoardItem:genItem)(f.lv,d.mf+(f.elite?100:0)+(f.boss?200:0)+(f.mfb||0));
  L.push(addItem(it)?`<p>It drops ${nm(it)}! <span class="soft">${RL[it.r]} ${SLOTN[it.slot].toLowerCase()}</span>${upB(it)}</p>`:`<p class="soft">It drops ${nm(it)} but your bag is full.</p>`)}
 if(Math.random()<DCH(KV('d_potion',20))){const k=f.lv>=6?'stew':pick(['soup','grog']);S.cons[k]=(S.cons[k]||0)+1;L.push(`<p>It drops ${CONS[k].n}.</p>`)}
 }
 gemDrop(f);
 if(f.key&&Math.random()<f.key){S.key=true;L.push('<p class="r-unique"><b>It drops a Key Made of Spite! The Lair is open.</b></p>')}
 if(RUN){RUN.wins++;RUN.xp+=f.xp}petDrops(f);L.push(petXP(f.xp));L.push(gainXP(f.xp));
 if(f.boss&&!f.dun&&!f.marge&&!S.won){S.won=true;L.push('<p class="good"><b>The Shire is saved! Mostly. The Endless Queue has opened for the truly dedicated.</b></p>')}
 S.log=S.log.concat(L)}
function lose(){if(S.fight.pvp)return pvpEnd(false);if(S.fight.raid){raidEnd(1);S.log=S.log.concat(L);return}const f=S.fight;S.hp=0;f.over=true;if(S.dun){S.dun.dead=1;L.push('<p class="dmg">You are dragged out of the dungeon by a passing janitor. The run is over.</p>')}const lost=Math.floor(S.btn*.1);S.btn-=lost;L.push(`<p class="dmg">${pick(DEATH)} You wake up Beaten Up, ${lost} buttons lighter.</p>`);S.log=S.log.concat(L)}

// ---------- story ----------
const splat=(x,y,r)=>`<path class="k-blood" stroke="none" d="M${x} ${y}m-${r} 0q0-${r} ${r}-${r}t${r} ${r}q${r*.4} ${r*.6} ${r*.9} ${r*.3}q-${r*.2} ${r*.7}-${r*.9} ${r*.5}q-${r*.6} ${r*.8}-${r*1.4} ${r*.2}q-${r} ${r*.3}-${r*.8}-${r*.5}z"/><circle class="k-blood" stroke="none" cx="${x+r*1.8}" cy="${y-r*.6}" r="${r*.22}"/><circle class="k-blood" stroke="none" cx="${x-r*1.5}" cy="${y+r*.4}" r="${r*.15}"/>`;
SCN.meadow+=splat(250,148,7)+splat(70,140,4);SCN.laundry+=splat(150,140,8)+splat(330,134,5);SCN.tax+=splat(60,142,6)+splat(240,120,3);SCN.lair+=splat(230,150,9);SCN.dungeon+=splat(120,150,8)+splat(290,146,6);
Object.assign(SP,{
 chef:body+'<path d="M40 19q-9-9 3-12q7-9 14 0q12 3 3 12z"/><path d="M41 19h18"/><path d="M66 56l8-12"/><path d="M71 34h13v10H69z"/>',
 goose:body+'<path d="M40 18q10-9 22 0"/><g transform="translate(60 50) scale(.42)">'+SP.bird+'</g>',
 dance:'<circle cx="50" cy="22" r="10"/><path d="M50 32V58M50 40L28 26M50 40L74 28M50 58L36 82M50 58L72 72"/><path d="M38 58h24l6 9H32z"/><path d="M28 26l-4-6M74 28l4-6"/>',
 mayor:body+'<path d="M38 18h24M42 18V2h16v16"/><path d="M38 44l24 18"/><path d="M44 34q6 3 12 0"/>',
 gerald:body+'<path d="M36 21h28M40 21q10-11 20 0"/><circle cx="46" cy="28" r="3.2"/><circle cx="54" cy="28" r="3.2"/><circle cx="46" cy="28" r=".8" fill="currentColor"/><circle cx="54" cy="28" r=".8" fill="currentColor"/><path d="M42 48h16v16H42z"/>',
 sister:'<path d="M36 42q-3-30 14-32q17 2 14 32"/>'+body+'<path d="M66 56L80 28"/><ellipse cx="82" cy="23" rx="5" ry="7"/>',
 puddle:body+'<path d="M43 33q7 16 14 0"/><path d="M66 56l6 34M66 56q4-7 9-3"/><path d="M42 21q8-6 16 0"/>',
 bea:body+'<path d="M34 20h32M40 20q10-15 20 0"/><path d="M38 21v13M62 21v13M44 21v14M56 21v14" stroke-width="1.5"/>',
 lint:'<path d="M35 22h25v40q20 0 20 16t-22 16q-8 0-8-6v-6q-8 8-14 2t2-12z"/><circle cx="47" cy="12" r="6"/><path d="M42 36l4 2M54 36l-4 2"/><path d="M44 46q4 3 8 0"/>',
 doug2:body+'<path d="M41 27h18"/><rect x="41" y="25" width="7" height="5" fill="currentColor"/><rect x="52" y="25" width="7" height="5" fill="currentColor"/><path d="M66 56L82 34"/><path d="M40 18q10-9 22 0"/>',
 clerk:SP.goblin+'<path d="M50 40l-3 5 3 11 3-11z"/>',
 baron:body+'<path d="M38 18h24M42 18V3h16v15"/><circle cx="54" cy="28" r="4"/><path d="M58 30l2 12"/><path d="M42 34q4-3 8 0q4-3 8 0"/>',
 timmy:'<g transform="translate(16 26) scale(.68)">'+body+'</g><path d="M61 64L72 46"/><ellipse cx="74" cy="42" rx="3.5" ry="5"/><path d="M42 39q8-7 16 0"/>',
 morticia:body+'<path d="M38 40q-4-26 12-30q16 4 12 30"/><path d="M40 30h20" stroke-width="1.5"/><g transform="translate(58 54) scale(.3)">'+'<ellipse cx="50" cy="64" rx="30" ry="24"/><circle cx="30" cy="42" r="7"/><circle cx="70" cy="42" r="7"/>'+'</g>',
 nana:body+'<circle cx="50" cy="15" r="5"/><circle cx="46" cy="28" r="3"/><circle cx="54" cy="28" r="3"/><path d="M49 28h2"/><path d="M62 58h20v10q0 8-10 8t-10-8z"/>',
 philo:body+'<path d="M42 32q8 26 16 0"/><path d="M38 20q12-12 24 0" stroke-dasharray="3 3"/><path d="M50 46l14 30"/>'
});
const PPL={
 mayor:{n:'Mayor Bartholomew Pumpernickel',t:'Mayor of the Shire',w:'Town Hall',b:'Elected unopposed. Twice. Nobody else showed up either time.',idle:['Have you found the soup yet? I\'m asking for the whole Shire. And for me. Mostly for me.','I gave a speech this morning. Eleven people fainted. From hunger, I hope.','My hat is load-bearing. Please do not ask what it holds up.']},
 gerald:{n:'Gerald',t:'Proprietor, Discount Everything',w:"Gerald's shop",b:'Has never been seen blinking. Has never been seen leaving the shop. Has never been seen arriving.',idle:['Welcome to Discount Everything. Everything is discounted. Including my patience.','I don\'t blink. Blinking is for people who can afford to miss things.','Buy something or browse aggressively. Those are the options.']},
 sister:{n:'Sister Ladle',t:'Retired Ladle Reaper',w:'The Abbey of the Holy Broth',b:'Bit Grumblesnatch in 1974. Would do it again. Has been asked not to.',idle:['Stir with your heart. Hit with your ladle.','Back in my day we fought dragons with nothing but a spoon and bad attitudes.','Pray before battle. Pray harder during.']},
 lint:{n:'Madame Lintwhistle',t:'Resident Ghost',w:'The Haunted Laundromat',b:'Died doing laundry in 1887. Still folding. Never finishes.',idle:['Ooooh. Separate your whites, darling. It\'s the only thing that matters in the afterlife.','Being a ghost is mostly waiting for the spin cycle.','I haunt this place because the rent is very reasonable. It is zero.']},
 clerk:{n:'Clerk Fizzlebottom',t:'Goblin Tax Clerk, Grade 4',w:'The Goblin Tax Office',b:'Has worked here for forty years. Has smiled twice. Both times by accident.',idle:['Please take a number. No, not that one. That one is mine.','I have a dream. In it, I am on vacation. It is a recurring nightmare.','Form 27-B is alive again. Please do not feed it.']},
 puddle:{n:'Old Man Puddle',t:'Meadow Elder',w:'The Suspicious Meadow',b:'Lost his teeth to geese. Lost his patience to everyone else.',idle:['EH? Speak up! I\'m old, not deaf. Well. Both.','In my day, the grass only watched you on weekends.','Geese. Never trust a bird that shouts that much.']},
 bea:{n:'Bea Bramblewick',t:'Beekeeper (no bees)',w:'The Suspicious Meadow',b:'Her bees quit over working conditions. She is negotiating.',idle:['The bees have sent a list of demands. Item one: fewer bears.','Buzz buzz. That\'s me practising. In case they come back.','Honey is just bee soup, if you think about it. Don\'t think about it.']},
 doug2:{n:'Doug',t:'Rival Adventurer (the other Doug)',w:'Wherever you are, slightly behind you',b:'Claims to be the original Doug. There is no evidence for this.',idle:['I\'m the ORIGINAL Doug. You\'re more of a Doug Two. A Dougle.','I once defeated a goose. Mostly. It left on its own terms.','My sword is a ladle. Don\'t tell anyone.']},
 baron:{n:'Baron von Crumpet',t:'Minor Nobility (very minor)',w:'His estate (a shed)',b:'Owns three acres, a shed, and an unreasonable sense of importance.',idle:['I say. Commoners are so... common.','My family has been minor nobility for six generations. We\'re very proud of how little we\'ve achieved.','Do bow on your way out. Or don\'t. I can\'t see without my monocle anyway.']},
 timmy:{n:'Little Timmy Ladleson',t:'Future Ladle Reaper, age 8',w:'Following you around',b:'Has read every adventurer pamphlet. Has eaten two of them.',idle:['When I grow up I\'m gonna hit a dragon with a spoon!','Is it true you fight geese?? Do they bite?? Can I see a bite??','My mom says adventuring is not a real job. Is that true? Don\'t answer.']},
 nana:{n:'Nana Gristle',t:'Soup Granny',w:'Her porch',b:'Has made soup from rocks, spite and once, a boot. It was delicious.',idle:['Eat something, you look like a coat hanger with ambitions.','Back in my day, soup was soup and a ladle was a weapon.','I dated half the monsters in the catacombs. Don\'t tell your mother.']},
 morticia:{n:'Morticia Pawsworth',t:'Pet Adoption Agent and Light Taxidermist',w:'The Adoption Crypt',b:'Has rescued over 400 animals. Some of them were alive at the time.',idle:['Every pet deserves a loving home. Or at least a home. Or a box.','If your pet dies, bring it back. I can fix it. It will be different, but I can fix it.','The hamster is not rabid. It is passionate.']},
 philo:{n:'The Queue Philosopher',t:'Thinker, Waiter',w:'The Endless Queue',b:'Has been in line since 1724. Has achieved enlightenment. Has not reached the counter.',idle:['If a queue moves and no one notices, did anyone wait?','I think, therefore I queue.','The counter is not a destination. It is a state of mind. A very far away state of mind.']}
};
const CH=[
 {t:'A Distinct Lack of Soup',g:'mayor',o:{t:'kill',z:'meadow',n:5},go:'meadow',sum:'Every pot of soup in the Shire has been stolen. The Mayor suspects the meadow. The meadow suspects the Mayor.',
  intro:[['mayor','An adventurer! Thank goodness. Or thank whoever handles that. I am Mayor Bartholomew Pumpernickel, and the Shire is in CRISIS.'],['mayor','Every pot of soup in the Shire is gone. Stolen! Spooned away in the night!'],{c:[['That sounds terrible.','It IS terrible. I had to eat a SANDWICH. Like an ANIMAL.'],['Have you tried making more soup?','We tried. The pots are gone too. And the spoons. And frankly the concept of broth is getting hazy.']]},['mayor','The meadow has been acting shifty. Shiftier than usual. Go hit five things there and see if any of them drop a clue.']],
  done:[['mayor','You hit things! Wonderful. Did any of them confess?'],['you','One of them dropped this soggy note.'],['mayor','It says: "Meet at the Laundromat. Bring a ladle. Tell no one." Tell no one! Well, that rules me out. I tell everyone everything. I told a horse my bank PIN.'],['mayor','To the Laundromat with you! Take this soup. I found it in my hat. Don\'t ask how long it\'s been there.']],r:{xp:60,btn:50,cons:{soup:3}}},
 {t:'Spin Cycle',g:'lint',o:{t:'kill',z:'laundry',n:6},go:'laundry',sum:'The note leads to the Haunted Laundromat, where something has been washing stolen soup pots at night.',
  intro:[['lint','Ooooooh. A living person. How tacky.'],['lint','Soup pots? Yes, darling. Someone has been scrubbing them here every night. A dark figure. Wears a visor. Never blinks. Never separates whites.'],{c:[['A visor? That narrows it down.','Does it? Everyone wears visors now. It\'s a whole trend. Ghastly.'],['Did you try to stop them?','I\'m a ghost, darling. My strongest attack is mild disapproval.']]},['lint','Clear out the dryer riff-raff. Six of them should do. Then perhaps I\'ll remember more. Ghost memory is terrible.']],
  done:[['lint','Lovely. The spin cycle is so much quieter now.'],['lint','I remember now! The pots went to the Tax Office. Something about "declaring them as assets". Goblins love declaring things.'],['lint','Take this, darling. I found it in a dryer in 1902. It\'s still warm.']],r:{xp:150,btn:100,item:{r:'magic',il:5,slot:'trinket'}}},
 {t:'Death and Taxes',g:'clerk',o:{t:'key'},go:'tax',sum:'The pots were filed at the Goblin Tax Office as seized property. To find out whose, you need the Key Made of Spite.',
  intro:[['clerk','Name? Purpose of visit? Mood?'],{c:[['I\'m looking for stolen soup pots.','Ah. Department of Missing Soup. That\'s me. I\'m every department. They fired everyone else.'],['Mood: hungry.','Same. It\'s been eleven days. I\'ve started licking the stamps.']]},['clerk','The pots were filed under "Seized Property: Grumblesnatch". He lives in a lair. The lair has a lock. The lock wants a Key Made of Spite.'],['clerk','Goblin Auditors carry the key. Pry it from their tiny, judgmental hands.']],
  done:[['clerk','The Key Made of Spite! Please sign here. And here. And in your own tears, here.'],['clerk','Grumblesnatch\'s lair is open to you now. Bring stew. Bring a will. Mostly stew.']],r:{xp:300,btn:200,cons:{stew:3}}},
 {t:'The Moderately Large Problem',g:'sister',o:{t:'won'},go:'lair',sum:'Face Grumblesnatch the Moderately Large in his lair and find out what he did with the soup.',
  intro:[['sister','So. You go to face Grumblesnatch. I fought him in \'74. He bit my ladle in half. So I bit him back.'],{c:[['Any advice?','Hit him until he stops. Then hit him once more, for me.'],['You bit a dragon?','He\'s more of a large lizard with confidence issues. And yes. He tasted like toast.']]},['sister','Go now, child. And remember: a Ladle Reaper never runs. Mostly because the armor is heavy.']],
  done:[['sister','You live! And Grumblesnatch?'],['you','He said he only took the pots, not the soup. He only eats toast. He said the soup went... down.'],['sister','Down. Where all lost things go. The Sock Catacombs.'],['sister','Gods help us. Take this. I won\'t be needing it. I\'m retired, and also terrified.']],r:{xp:500,btn:300,item:{r:'rare',il:10,slot:'weapon'}}},
 {t:'Where Socks Go to Die',g:'sister',o:{t:'clear',d:'socks'},go:'duns',sum:'Every lost sock ends up in the Sock Catacombs. So, apparently, does the soup. Clear the catacombs (any difficulty).',
  intro:[['sister','Beneath the laundromat lie the Sock Catacombs. Every sock ever lost ends up there.'],['sister','They are ruled by the Sock Monarch. Lonely. Unpaired. Furious. Like a divorced uncle at a wedding.'],['sister','The catacombs are five rooms deep and very angry. Clear them, and we\'ll learn who\'s behind this.']],
  done:[['sister','You found the Sock Monarch\'s diary? Read it.'],['you','"Dear diary. The man in the visor paid me in soup to guard his ledgers. Ledgers! Why is it always ledgers?"'],['sister','A visor... ledgers... It\'s an accountant. Or worse. A shopkeeper.']],r:{xp:900,btn:600,item:{r:'set',il:12}}},
 {t:'Follow the Money',g:'clerk',o:{t:'clear',d:'vault'},go:'duns',sum:'The ledgers lead to the Audit Vaults, where the Chief Financial Lich keeps every receipt ever issued. Find the receipt for 10,000 soup pots.',
  intro:[['clerk','The Audit Vaults. Where accountants go when they die. They keep working. Forever. It\'s the dream, honestly.'],['clerk','The Chief Financial Lich keeps every receipt ever issued. If someone bought 10,000 soup pots, there\'s a receipt.'],{c:[['How do I get the receipt?','You defeat the Lich. Then you fill out Form 9. Mostly you defeat the Lich.'],['Isn\'t a Lich undead?','Undead, unpaid, unbothered. Classic middle management.']]}],
  done:[['clerk','The receipt! Let me see. "Purchased by: GERALD. Purpose: Not telling." Signed with a smiley face.'],['clerk','Monstrous. Truly the most evil thing I\'ve seen in forty years, and I\'ve seen Form 27-B.'],['clerk','Here. I stole this skill manual from the training budget. Nobody trains here anyway.']],r:{xp:1400,btn:900,skp:1}},
 {t:'Gerald.',g:'gerald',o:{t:'lvl',n:20},go:'map',sum:'Confront Gerald. Then get strong enough (level 20) to face what\'s waiting in the Bottomless Pantry.',
  intro:[['gerald','You\'ve been to the Vaults. I can tell. You smell like receipts.'],{c:[['Gerald. The soup.','Yes. The soup. I took it. All of it. For a good reason, which I will now say dramatically.'],['Why didn\'t you blink just now?','I never blink. That\'s a different backstory. Focus.']]},['gerald','Beneath the Shire, in the Bottomless Pantry, sleeps the Soup Titan. Every bowl of soup in the Shire makes him stronger. I was starving him.'],{c:[['So you\'re a hero?','I\'m a shopkeeper. Same thing, higher markup.'],['You could have SAID something.','You never asked. You only ever asked "how much".']]},['gerald','But he\'s awake now. Something woke him. Probably the Mayor\'s speeches. Get stronger. Level 20. Then go down.']],
  done:[['gerald','Level 20. You\'re ready. Or as ready as anyone who fights geese for a living.'],['gerald','Take this. It\'s 40% off.'],['gerald','...I\'m joking. It\'s free. Tell no one. I have a reputation.']],r:{xp:2000,btn:1000,item:{r:'unique',il:20},cons:{stew:5}}},
 {t:'The Bottomless Pantry',g:'mayor',o:{t:'clear',d:'pantry'},go:'duns',sum:'Descend into the Bottomless Pantry and defeat the Soup Titan before he eats the Shire.',
  intro:[['mayor','I\'ve been briefed! By Gerald! I\'m furious! And hungry! Mostly hungry!'],['mayor','Go down to the Bottomless Pantry, defeat this Soup Titan, and save the Shire. And bring back lunch.'],{c:[['Any words of wisdom?','Yes. Never trust a man in a visor. Except Gerald. And me, on Thursdays.'],['Will there be a reward?','A parade! In your honor! It will be very small, and mostly geese.']]}],
  done:[['mayor','You did it! The Titan is defeated! The soup is safe! And Gerald is giving everyone a five percent discount!'],['gerald','Three percent.'],['mayor','Three percent! HOORAY!'],['mayor','The Shire owes you everything. We can\'t pay you that, but here\'s a little something. And the parade is at noon. The geese are already rehearsing.'],['mayor','THE END. Probably. (Beneath the Shire, someone is painting a protest sign.)']],r:{xp:5000,btn:5000,item:{r:'unique',il:25},sp:10}}
];
const SQ=[
 {id:'teeth',g:'puddle',t:'Geese Took My Teeth',lv:1,o:{t:'killm',m:'Goose with Opinions',n:6},go:'meadow',
  offer:[['puddle','EH? Speak up, young one. The geese took my teeth. All of them. They were wooden! Antique! Oak!'],{c:[['Why would geese want teeth?','To chew, obviously! Have you seen them? They\'re all beak and ambition.'],['I\'ll get them back.','Don\'t bother. They\'ll be covered in goose by now. Just teach them some manners.']]},['puddle','Six of those feathered hooligans ought to do it.']],
  done:[['puddle','Well? Did you teach them?'],['you','Six geese are very, very sorry.'],['puddle','Good enough. Here. Found this in my soup. Back when there WAS soup.']],r:{xp:50,btn:40,item:{r:'magic',il:3,slot:'trinket'}}},
 {id:'pollen',g:'bea',t:'Bee-reavement',lv:1,o:{t:'collect',it:'Angry Pollen',m:'Angry Dandelion',ch:.5,n:5},go:'meadow',
  offer:[['bea','I\'m a beekeeper. I have no bees. They quit. Said the hive had a "toxic work environment".'],['bea','If I had some Angry Pollen, I could lure them back. Angry Dandelions are full of it. Five should do.']],
  done:[['bea','The pollen! Oh, it\'s furious. Perfect.'],['bea','The bees are back! They\'ve unionized, but they\'re back. Here, have some stew. It has honey in it. Don\'t ask.']],r:{xp:60,btn:30,cons:{stew:3}}},
 {id:'sock',g:'lint',t:'The Left Sock',lv:3,o:{t:'collect',it:"Lintwhistle's Left Sock",m:'Sock Wraith',ch:.3,n:1},go:'laundry',
  offer:[['lint','I died doing laundry, darling. 1887. My final wish? To find my LEFT sock.'],['lint','A Sock Wraith took it. Probably wearing it. The cad.']],
  done:[['lint','My sock! At last, I can rest!'],['lint','Actually no, I like it here. Take its partner, the right one. It\'s cursed, but in a fun way.']],r:{xp:120,set:['laundry','Mismatched Sock']}},
 {id:'doug',g:'doug2',t:'Doug vs. Doug',lv:4,o:{t:'champ',n:3},go:'map',
  offer:[['doug2','Oh. Another adventurer. I\'m Doug. The ORIGINAL Doug.'],{c:[['I\'m also called... well, whatever.','Sure, sure. Bet you can\'t beat three Champions before I do.'],['There can only be one Doug.','Then let\'s settle it. First to beat three Champions keeps the name.']]}],
  done:[['doug2','Three Champions?! I only got one, and it was asleep.'],['doug2','Fine. You win. Take my sword. It\'s a ladle. I\'m bad at this.']],r:{xp:200,btn:100,item:{r:'rare',il:8,slot:'weapon'}}},
 {id:'monocle',g:'baron',t:'A Monocle Most Missing',lv:4,o:{t:'collect',it:"The Baron's Monocle",m:'Lint Golem',ch:.25,n:1},go:'laundry',
  offer:[['baron','I say! I sneezed at the laundromat and my monocle flew straight into a Lint Golem.'],['baron','Without it I can only be half as disdainful. It\'s unbearable. Well, half-unbearable.']],
  done:[['baron','My monocle! Splendid. Now I can look down on you properly.'],['baron','A reward, peasant. Er. Hero. Peasant hero.']],r:{xp:150,btn:300,item:{r:'rare',il:8,slot:'head'}}},
 {id:'imps',g:'clerk',t:'Reduce Headcount',lv:6,o:{t:'killm',m:'Middle-Management Imp',n:5},go:'tax',
  offer:[['clerk','Between you and me, the imps keep scheduling meetings about meetings.'],['clerk','I need five of them... reorganized. Permanently. Don\'t put that in writing.']],
  done:[['clerk','The calendar is EMPTY. I can see the sky. I forgot it was blue.'],['clerk','Take this. Stolen from the training budget. Again.']],r:{xp:300,skp:1}},
 {id:'timmy',g:'timmy',t:'When I Grow Up',lv:1,o:{t:'lvl',n:10},go:'map',
  offer:[['timmy','Are you a REAL adventurer?! I\'m gonna be a Ladle Reaper when I grow up!'],['timmy','Come back when you\'re level 10 and tell me EVERYTHING. Promise?']],
  done:[['timmy','LEVEL TEN?! WOOOOW.'],['timmy','Here, take my lucky pebble. It\'s not lucky. I just like it. It makes you stronger, probably!']],r:{xp:150,sp:5}},
 {id:'nana',g:'nana',t:'Recipe for Disaster',lv:8,o:{t:'anyclear'},go:'duns',
  offer:[['nana','Back in my day, we made soup from rocks and spite.'],['nana','Go clear any dungeon, dear, and bring Nana back a story. My stories are getting old. Like me.']],
  done:[['nana','The Sock Monarch? Oh, I dated him in \'52. Very clingy. Literally, he was made of socks.'],['nana','Here, dear, have some stew. Have ten. You\'re too thin to fight anything bigger than a goose.']],r:{xp:400,btn:500,cons:{stew:10}}},
 {id:'philo',g:'philo',t:'The Meaning of Queue',lv:9,req:'won',o:{t:'kill',z:'queue',n:10},go:'queue',
  offer:[['philo','I have stood in this queue for three hundred years. I have learned that the queue is life, and life is a queue.'],['philo','Defeat ten of my fellow queuers, so I may move up ten spaces. Closer to the counter. Closer to... myself.']],
  done:[['philo','Ten spaces closer. Closer to what? The counter. Or perhaps the counter was within me all along.'],['philo','Take this. I do not need it. I have enlightenment, and a very sore back.']],r:{xp:800,item:{r:'set',il:14}}}
];
function story(){if(!S.story)S.story={mq:{ch:0,stage:'intro'},sq:{},cnt:{},qi:{},note:{},v:2};const y=S.story;if(!y.v){if(y.mq.ch>=5)y.mq.ch++;y.v=2}if(y.mq.stage==='end'&&y.mq.ch<CH.length)y.mq.stage='intro';return y}
const baseName=f=>f.n.replace(/^(Champion |Queue-Hardened )+/,'');
function prog(o,st){const y=story(),c=y.cnt,s0=st||0;switch(o.t){
 case'kill':return[Math.min(o.n,(c['z:'+o.z]||0)-s0),o.n];
 case'killm':return[Math.min(o.n,(c['m:'+o.m]||0)-s0),o.n];
 case'champ':return[Math.min(o.n,(c.champ||0)-s0),o.n];
 case'collect':return[Math.min(o.n,y.qi[o.it]||0),o.n];
 case'key':return[S.key?1:0,1];
 case'won':return[S.won?1:0,1];
 case'clear':return[DIFF.some((x,i)=>(S.clears[o.d+':'+i]||0)>0)?1:0,1];
 case'anyclear':return[Object.values(S.clears).some(x=>x>0)?1:0,1];
 case'lvl':return[Math.min(S.lv,o.n),o.n];
 case'clearc':return[Math.min(o.n,(c['c:'+o.d]||0)-s0),o.n];
 case'abyssc':return[Math.min(o.n,(c.abyss||0)-s0),o.n];
 case'zboss':return[Math.min(o.n||1,(c['b:'+o.z]||0)-s0),o.n||1];
 case'mobk':return[Math.min(o.n,(c.mobk||0)-s0),o.n];
 case'mobf':return[Math.min(o.n,(c.mobf||0)-s0),o.n];
 case'marge':return[Math.min(o.n,(c.marge||0)-s0),o.n];
 case'cnt':return[Math.min(o.n,(c[o.k]||0)-s0),o.n];
 case'mobstage':return[Math.min(o.n,Math.max(typeof mobStage==='function'?mobStage():0,(S.mob||{}).maxSt||0)),o.n];
 case'equip':return[S.eq[o.s]?1:0,1];
 case'rings':return[(S.eq.ring1?1:0)+(S.eq.ring2?1:0),2]}return[0,1]}
const okey=o=>o.t==='kill'?'z:'+o.z:o.t==='killm'?'m:'+o.m:o.t==='champ'?'champ':o.t==='clearc'?'c:'+o.d:o.t==='abyssc'?'abyss':o.t==='mobk'?'mobk':o.t==='mobf'?'mobf':o.t==='marge'?'marge':o.t==='cnt'?o.k:o.t==='zboss'?'b:'+o.z:null;
const ready=(o,st)=>{const[a,b]=prog(o,st);return a>=b};
const plu=m=>({'Goose with Opinions':'Geese with Opinions','Very Loud Man':'Very Loud Men','Grievance Goose':'Grievance Geese','Lint Golem':'Lint Golems'})[m]||m+'s';
function oText(o){switch(o.t){case'kill':return`Defeat ${o.n} monsters in ${zoneName(o.z)}`;case'killm':return`Defeat ${o.n} ${plu(o.m)}`;case'champ':return`Defeat ${o.n} Champion monsters (anywhere outside dungeons)`;case'collect':return`Collect ${o.it}${o.n>1?` ×${o.n}`:''} from ${plu(o.m)}`;case'key':return'Get the Key Made of Spite from a Goblin Auditor';case'won':return'Defeat Grumblesnatch the Moderately Large';case'clear':return`Clear ${DUN.find(x=>x.id===o.d).n} on any difficulty`;case'anyclear':return'Clear any dungeon';case'lvl':return`Reach level ${o.n}`;case'clearc':return`Clear ${DUN.find(x=>x.id===o.d).n} (any difficulty)`;case'abyssc':return`Clear ${o.n} Abyss tier${o.n>1?'s':''}`;case'mobk':return`Defeat ${o.n} mob members in Gutterborough`;case'mobf':return`Defeat ${o.n} whole mobs in Gutterborough`;case'marge':return'Defeat Big Marge in the Grievance Hall';case'mobstage':return`Raise Gutterborough's Unrest to stage ${o.n}`;case'cnt':return o.txt;case'zboss':{const z=ZN.find(q=>q.id===o.z),b=(SUBZ[o.z]||[]).find(s=>s.boss);return`Defeat ${b?b.boss[0].split(',')[0]:'the boss'} in ${z?z.n:o.z}`}case'equip':return`Wear something in your ${SLOTN[o.s]} slot`;case'rings':return'Wear a ring on each hand'}}
function storyKill(f){const y=story(),c=y.cnt,bn=baseName(f),inc=k=>c[k]=(c[k]||0)+1;
 if(f.dun)return;inc('z:'+f.z);if(!f.mob&&!f.ultra)inc('m:'+bn);if(f.elite&&!f.ultra)inc('champ');
 if(!f.mob)collectFor(bn);
 storyCheck()}
function collectFor(bn){const y=story();for(const q of SQ){const s=y.sq[q.id];if(!s||s.state!=='active'||q.o.t!=='collect'||q.o.m!==bn)continue;const h=y.qi[q.o.it]||0;
  if(h<q.o.n&&(Math.random()<q.o.ch||M('mf'))){y.qi[q.o.it]=h+1;L.push(`<p class="r-set">Quest item: ${q.o.it} (${h+1}/${q.o.n})</p>`)}}}
function storyCheck(){const y=story();
 const mc=CH[y.mq.ch];if(mc&&y.mq.stage==='active'&&ready(mc.o,y.mq.start)&&!y.note['m'+y.mq.ch]){y.note['m'+y.mq.ch]=1;L.push(`<p class="r-unique"><b>Main quest ready:</b> ${mc.t}. Talk to ${PPL[mc.g].n}.</p>`)}
 for(const q of SQ){const s=y.sq[q.id];if(s&&s.state==='active'&&ready(q.o,s.start)&&!y.note[q.id]){y.note[q.id]=1;L.push(`<p class="good"><b>Side quest ready:</b> ${q.t}. Talk to ${PPL[q.g].n}.</p>`)}}}
function sqAvail(q){const y=story();return!y.sq[q.id]&&(!q.cls||q.cls===S.cls)&&(S.lv>=q.lv||isMod)&&(!q.req||S[q.req]||isMod)}
function storyCount(){const y=story();let n=0;const mc=CH[y.mq.ch];if(mc&&(y.mq.stage==='intro'||(y.mq.stage==='active'&&ready(mc.o,y.mq.start))))n++;
 for(const q of SQ){const s=y.sq[q.id];if(s&&s.state==='active'&&ready(q.o,s.start))n++}if(S.bounty&&S.bounty.day===today())n+=S.bounty.list.filter(b=>!b.claimed&&ready(b,b.start)).length;return n}
function personState(id){const y=story(),mc=CH[y.mq.ch];
 if(mc&&mc.g===id&&y.mq.stage==='intro')return{k:'main-intro',label:'Main quest'};
 if(mc&&mc.g===id&&y.mq.stage==='active'&&ready(mc.o,y.mq.start))return{k:'main-done',label:'Main quest ready'};
 for(const q of SQ){if(q.g!==id)continue;const s=y.sq[q.id];if(s&&s.state==='active'&&ready(q.o,s.start))return{k:'sq-done',q,label:'Quest ready'}}
 for(const q of SQ){if(q.g===id&&sqAvail(q))return{k:'sq-offer',q,label:'New quest'}}
 return{k:'idle'}}
function startTalk(id){const y=story(),p=personState(id),mc=CH[y.mq.ch];let s,then=null;
 if(p.k==='main-intro'){s=mc.intro;then='mq-accept'}else if(p.k==='main-done'){s=mc.done;then='mq-turnin'}
 else if(p.k==='sq-done'){s=p.q.done;then='sq-turnin:'+p.q.id}else if(p.k==='sq-offer'){s=p.q.offer;then='sq-accept:'+p.q.id}
 else s=[[id,pick(PPL[id].idle)]];
 S.talk={g:id,s,i:0,reply:null,then,end:null,back:S.view==='talk'?'story':S.view};S.view='talk'}
function giveR(r){const o=[];if(r.xp)o.push(`<span class="good">+${r.xp} XP</span>`);if(r.btn){S.btn+=r.btn;o.push(`+${r.btn} buttons`)}
 if(r.sp){S.sp+=r.sp;o.push(`+${r.sp} stat points`)}if(r.skp){S.skp+=r.skp;o.push(`+${r.skp} skill point${r.skp>1?'s':''}`)}
 for(const k in r.cons||{}){S.cons[k]=(S.cons[k]||0)+r.cons[k];o.push(`${r.cons[k]} × ${CONS[k].n}`)}
 if(r.tok){S.mob=S.mob||{k:0,tok:0,cyc:0};S.mob.tok+=r.tok;o.push(`+${r.tok} Grievance Tokens`)}if(r.thim){S.thim=(S.thim||0)+r.thim;o.push(`+${r.thim} Cousin Thimble${r.thim>1?'s':''}`)}
 let it=null;if(r.item)it=genItem(r.item.il,0,r.item.r,r.item.slot);if(r.set){const i=SETS[r.set[0]].items.find(x=>x.name===r.set[1]);it=mk({...i,set:r.set[0],r:'set',ilvl:i.lv,req:i.lv,mods:{...i.mods}})}
 if(it)o.push(addItem(it)?nm(it):`${nm(it)} (bag full, so it was lost)`);
 const lv=r.xp?gainXP(r.xp):'';return`<ul class="rw">${o.map(x=>`<li>${x}</li>`).join('')}</ul>${lv}`}
function finishTalk(){const T=S.talk,y=story();if(!T.then)return null;const[k,id]=T.then.split(':');
 if(k==='mq-accept'){const mc=CH[y.mq.ch];y.mq.stage='active';const ok=okey(mc.o);y.mq.start=ok?(y.cnt[ok]||0):0;L=[];storyCheck();return`<p><b>Main quest started:</b> ${mc.t}</p><p class="soft">${oText(mc.o)}</p>`}
 if(k==='mq-turnin'){const mc=CH[y.mq.ch];const h=giveR(mc.r);y.mq.ch++;y.mq.stage=y.mq.ch>=CH.length?'end':'intro';return`<p class="r-unique"><b>Chapter complete: ${mc.t}</b></p>${h}${y.mq.stage==='intro'?`<p class="soft">Next chapter: ${CH[y.mq.ch].t}. Talk to ${PPL[CH[y.mq.ch].g].n}.</p>`:'<p><b>You finished the main story!</b> The side quests, dungeons and Hell difficulty still await.</p>'}`}
 const q=SQ.find(x=>x.id===id);
 if(k==='sq-accept'){const ok=okey(q.o);y.sq[q.id]={state:'active',start:ok?(y.cnt[ok]||0):0};if(q.o.t==='collect')y.qi[q.o.it]=0;return`<p><b>Side quest started:</b> ${q.t}</p><p class="soft">${oText(q.o)}</p>`}
 if(k==='sq-turnin'){y.sq[q.id].state='done';if(q.o.t==='collect')delete y.qi[q.o.it];return`<p class="good"><b>Side quest complete: ${q.t}</b></p>${giveR(q.r)}`}
 return null}
const fillN=t=>t.replace(/\{name\}/g,esc(S.name));
function who(sp){return sp==='you'?{n:esc(S.name),s:S.cls}:{n:PPL[sp].n,s:sp}}
function talkH(){const T=S.talk;
 if(T.end!==null){return`<div class="talk card pad"><div class="spk">${spr(T.g,96)}<div><b class="hand">${PPL[T.g].n}</b><span class="soft">${PPL[T.g].t}</span></div></div><div class="bubble">${T.end||'<p>That\'s all they have to say for now.</p>'}</div><div class="actbar"><button class="btn pri" data-a="tclose">Continue</button>${T.back!=='story'?'<button class="btn" data-a="view" data-v="story">Story</button>':''}</div></div>`}
 const st=T.s[T.i],last=T.i>=T.s.length-1;let sp,txt,body;
 if(T.reply){sp=who(T.g);txt=T.reply}else if(Array.isArray(st)){sp=who(st[0]);txt=st[1]}else{sp=who(T.g);txt=null}
 const prev=!Array.isArray(st)&&!T.reply?T.s[T.i-1]:null;
 if(txt===null){const p=prev?who(prev[0]):sp;body=`<div class="spk">${spr(p.s,96)}<div><b class="hand">${p.n}</b></div></div>${prev?`<div class="bubble"><p>${fillN(prev[1])}</p></div>`:''}<div class="soft" style="margin-top:12px;font-weight:800">Your reply</div><div class="choices">${st.c.map((c,i)=>`<button class="btn" data-a="tch" data-v="${i}">${c[0]}</button>`).join('')}</div>`}
 else body=`<div class="spk ${sp.s===S.cls?'me':''}">${spr(sp.s,96)}<div><b class="hand">${sp.n}</b>${sp.s!==S.cls?`<span class="soft">${PPL[sp.s]?PPL[sp.s].t:''}</span>`:''}</div></div><div class="bubble ${sp.s===S.cls?'me':''}"><p>${fillN(txt)}</p></div><div class="actbar"><button class="btn pri" data-a="tnext">${last&&!T.reply?(T.then&&T.then.includes('accept')?'Accept quest':T.then?'Turn in':'Goodbye'):'Next'}</button>${T.then&&T.then.includes('accept')&&last&&!T.reply?'<button class="btn" data-a="tclose">Not now</button>':''}</div>`;
 return`<div class="talk card pad"><div class="row" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="soft">${T.i+1} / ${T.s.length}</span>${T.i<T.s.length-1&&!T.reply?'<button class="btn sm ghost" data-a="tskip">Skip ›</button>':''}</div>${body}</div>`}
function storyH(){const y=story(),tab=S.storyTab||'main',mc=CH[y.mq.ch];
 const pbar=(o,st)=>{const[a,b]=prog(o,st);return`<div class="obj"><div class="row"><span>${oText(o)}</span><b>${Math.max(0,a)}/${b}</b></div>${meter(Math.max(0,a),b,'xp')}</div>`};
 const goB=(g,o)=>{o=o||{};if(o.t==='clearc')g=o.d;if(o.t==='cnt'&&o.k==='sold')return`<button class="btn" data-a="view" data-v="bag">Open your bag</button>`;if(o.t==='cnt'&&o.k==='slept')return`<button class="btn" data-a="sleep">Sleep now</button>`;if(o.t==='equip'||o.t==='rings')return`<button class="btn" data-a="tab" data-v="heroTab:gear">Open the gear screen</button>`;return g==='duns'||g==='map'||!LOCS.find(l=>l.id===g)?`<button class="btn" data-a="goto" data-v="map">Open the map</button>`:`<button class="btn" data-a="goto" data-v="${g}">Go to ${zoneName(g)}</button>`};
 let body;
 if(tab==='main'){
  if(!mc)body=`<div class="card pad"><h2>The End</h2><p>You saved the soup, unmasked Gerald (sort of), and defeated the Soup Titan. The geese are still out there. They're always out there.</p><p class="soft">Thanks for playing. The dungeons on Hell difficulty would like a word.</p></div>`;
  else{const rd=y.mq.stage==='active'&&ready(mc.o,y.mq.start);
   body=`<div class="card pad qmain"><div class="soft">Chapter ${y.mq.ch+1} of ${CH.length}${chLv(mc)?` · suggested level ${chLv(mc)}${S.lv<chLv(mc)?` <span class="dmg">(you're ${S.lv})</span>`:''}`:''}</div><h2>${mc.t}</h2><div class="qg">${spr(mc.g,72)}<div><b>${PPL[mc.g].n}</b><div class="soft">${PPL[mc.g].w}</div></div></div><p>${mc.sum}</p>
   ${y.mq.stage==='intro'?`<div class="actbar"><button class="btn pri" data-a="talk" data-v="${mc.g}">Talk to ${PPL[mc.g].n.split(' ')[0]==='Mayor'?'the Mayor':PPL[mc.g].n}</button></div>`:`${pbar(mc.o,y.mq.start)}<div class="actbar">${rd?`<button class="btn pri" data-a="talk" data-v="${mc.g}">Turn in to ${PPL[mc.g].n}</button>`:goB(mc.go,mc.o)}</div>`}</div>
   ${y.mq.ch?`<h3 style="margin:18px 0 8px">Finished chapters</h3><div class="list">${CH.slice(0,y.mq.ch).map((c,i)=>`<div class="it"><div class="ith"><div class="itb"><span class="tick">✓</span><span><b>${i+1}. ${c.t}</b><span class="soft">${c.sum}</span></span></div></div></div>`).join('')}</div>`:''}`}}
 else if(tab==='side'){const act=SQ.filter(q=>(y.sq[q.id]||{}).state==='active'),av=SQ.filter(sqAvail),dn=SQ.filter(q=>(y.sq[q.id]||{}).state==='done'),lk=SQ.filter(q=>!y.sq[q.id]&&!sqAvail(q)&&(!q.cls||q.cls===S.cls));
  body=`${act.length?`<h3 class="sh">Active</h3><div class="list">${act.map(q=>{const s=y.sq[q.id],rd=ready(q.o,s.start);return`<div class="card pad qcard"><div class="qg">${spr(q.g,56)}<div><b>${q.t}</b><div class="soft">${PPL[q.g].n} · ${PPL[q.g].w}</div></div></div>${pbar(q.o,s.start)}<div class="actbar">${rd?`<button class="btn pri" data-a="talk" data-v="${q.g}">Turn in</button>`:goB(q.go,q.o)}</div></div>`}).join('')}</div>`:''}
  ${av.length?`<h3 class="sh">Available</h3><div class="list">${av.map(q=>`<div class="card pad qcard"><div class="qg">${spr(q.g,56)}<div><b>${q.t}</b><div class="soft">${PPL[q.g].n} · ${PPL[q.g].w}</div></div></div><div class="actbar"><button class="btn pri" data-a="talk" data-v="${q.g}">Talk to ${PPL[q.g].n}</button></div></div>`).join('')}</div>`:''}
  ${!act.length&&!av.length?'<div class="card empty">No quests right now. More people will need you as you level up.</div>':''}
  ${lk.length?`<p class="soft" style="margin-top:14px">${lk.length} more quest${lk.length>1?'s':''} unlock as you level up.</p>`:''}${dn.length?`<p class="soft">Completed: ${dn.map(q=>q.t).join(' · ')}</p>`:''}`}
 else if(tab==='bounty')body=bountyH();
 else body=`<div class="people">${Object.entries(PPL).map(([id,p])=>{const st=personState(id);return`<div class="card pad person"><div class="qg">${spr(id,64)}<div><b class="hand" style="font-size:18px">${p.n}</b><div class="soft">${p.t}</div></div></div><p style="margin:8px 0;font-size:15px">${p.b}</p><div class="soft">📍 ${p.w}</div><div class="actbar"><button class="btn ${st.k!=='idle'?'pri':''}" data-a="talk" data-v="${id}">Talk</button>${st.label?`<span class="tag hot">${st.label}</span>`:''}</div></div>`}).join('')}</div>`;
 return`<div class="ph"><h1>Story</h1><div class="seg"><button data-a="tab" data-v="storyTab:main" aria-pressed="${tab==='main'}">Main quest</button><button data-a="tab" data-v="storyTab:side" aria-pressed="${tab==='side'}">Side quests</button><button data-a="tab" data-v="storyTab:bounty" aria-pressed="${tab==='bounty'}">Bounties</button><button data-a="tab" data-v="storyTab:people" aria-pressed="${tab==='people'}">People</button></div></div>${body}`}
function storyBanner(){if(!S||S.view==='story')return'';const y=story(),mc=CH[y.mq.ch];if(!mc)return'';
 if(y.mq.stage==='intro')return`<div class="notice">${spr(mc.g,40)}<span>${PPL[mc.g].n} wants a word. <span class="soft">Chapter ${y.mq.ch+1}: ${mc.t}</span></span><button class="btn sm pri" data-a="talk" data-v="${mc.g}">Talk</button></div>`;
 if(y.mq.stage==='active'&&ready(mc.o,y.mq.start))return`<div class="notice">${spr(mc.g,40)}<span>Chapter ${y.mq.ch+1} is ready to turn in.</span><button class="btn sm pri" data-a="talk" data-v="${mc.g}">Talk to ${PPL[mc.g].n.split(',')[0]}</button></div>`;return''}

function chLv(c){if(c.lv)return c.lv;const o=c.o||{},id=o.z||o.d||c.go,z=ZN.find(q=>q.id===id),g=DUN.find(q=>q.id===id);return z?(z.boss?9:z.lv||0):g?g.lv:o.t&&/^mob/.test(o.t)?8:o.t==='marge'?12:0}
// ---------- endgame: abyss, sigils, crafting, bounties ----------
const CURSE={regen:['Regenerating','Monsters heal 2% of their HP every round.'],nopot:['Dry Spell','You cannot use potions.'],brutal:['Brutal','Monsters hit 40% harder.'],thick:['Thick-Skinned','Monsters have 50% more HP.'],drain:['Mana Tax','Skills cost 50% more MP.'],swarm:['Overachievers','Every monster gets an extra power.']};
const cur=k=>!!(S&&S.dun&&S.dun.id==='abyss'&&(S.dun.cur||[]).includes(k));
const mpc=s=>Math.round(s.mp*(cur('drain')?1.5:1));
const ABYLV=18;
function abyssG(r){return{ml:[Math.round(12+r.tier*1.6),Math.round(14+r.tier*1.6)],m:DUN.flatMap(x=>x.m),b:r.boss}}
function enterAbyss(t){S.log=[];if(S.hp<=0){S.view='map';S.log=['<p>You are Beaten Up. Heal before descending.</p>'];return}
 const mx=isMod?999:(S.abyssBest||0)+1;t=Math.max(1,Math.min(t||1,mx));
 const n=Math.min(5,1+Math.floor(t/4)),cu=[],pool=Object.keys(CURSE);while(cu.length<n){const k=pick(pool);if(!cu.includes(k))cu.push(k)}
 const b=pick(DUN).b;S.dun={id:'abyss',di:0,tier:t,room:0,cur:cu,boss:[b[0].replace(/^The /,'The Abyssal '),b[1],[...b[2]]]};nextRoom();
 if(S.fight&&S.view==='fight')S.log.unshift(`<p class="r-unique"><b>Abyss tier ${t}.</b> Curses: ${cu.map(k=>`<b>${CURSE[k][0]}</b> (${CURSE[k][1].replace(/\.$/,'')})`).join('; ')}.</p>`)}
function abyssMod(f,r){const t=r.tier;f.hp=Math.round(f.hp*(1+t*.08)*(cur('thick')?1.5:1));f.atk=Math.round(f.atk*(1+t*.05)*(cur('brutal')?1.4:1));
 if(cur('swarm')){const p=Object.keys(AFN).filter(a=>!f.aff.includes(a));if(p.length){const a=pick(p);f.aff=[...f.aff,a];if(!f.boss)f.n=AFN[a]+' '+f.n}}}
function abyssLoot(f,d){const r=S.dun,t=r.tier,il=Math.min(60,16+t*2),give=it=>L.push(addItem(it)?`<p>It drops ${nm(it)}! <span class="soft">${RL[it.r]} ${SLOTN[it.slot].toLowerCase()}</span>${upB(it)}</p>`:`<p class="soft">It drops ${nm(it)} but your bag is full.</p>`);
 if(f.boss){const n=Math.round(KV('d_dboss_n',3))+Math.floor(t/4);for(let i=0;i<n;i++)give(genItem(il,d.mf+300+t*20));
  if(Math.random()<DCH(KV('d_aby_leg',20)+t*2)||M('mf')){const u=pick(UNQ);give(mk({...u,r:'unique',ilvl:il,req:u.lv,mods:{...u.mods}}))}
  const sg=2+t;S.sig=(S.sig||0)+sg;const nb=t>(S.abyssBest||0);S.abyssBest=Math.max(S.abyssBest||0,t);r.done=1;L.push(abyssMilestone(t));
  L.push(`<p class="r-unique"><b>Abyss tier ${t} cleared!</b>${nb?' New personal best!':''} +${sg} Abyss Sigils. Tier ${t+1} is open.</p>`)}
 else if(Math.random()<DCH(KV('d_aby',65)))give(genItem(il,d.mf+150+t*10));
 if(Math.random()<DCH(KV('d_dun_stew',35)*.86)){S.cons.stew=(S.cons.stew||0)+1;L.push('<p>It drops a Hearty Stew.</p>')}}
function dunTitle(){const r=S.dun;if(!r)return'';return r.id==='abyss'?`The Abyss · tier ${r.tier}`:`${DUN.find(x=>x.id===r.id).n} · ${DIFF[r.di].n}`}
// crafting
const CRAFT={reroll:[5,'Reroll properties'],one:[8,'Reroll one property'],up:[10,'Upgrade rarity'],sock:[15,'Add a socket'],anc:[25,'Make Ancient']};
function rollMods(il,n,magic){const m={};let pre=null,suf=null;const pool=AFX.slice();while(n>0&&pool.length){const a=pool.splice(R(0,pool.length-1),1)[0];if(magic&&((a[0]==='p'&&pre)||(a[0]==='s'&&suf)))continue;const[lo,hi]=a[3](il);m[a[2]]=R(lo,hi);if(a[0]==='p')pre=pre||a[1];else suf=suf||a[1];n--}return{m,pre,suf}}
function baseImp(it){const b=(BASES[it.slot]||[]).find(x=>x[0]===it.base);if(b&&b[3])for(const k in b[3])it.mods[k]=(it.mods[k]||0)+Math.round(b[3][k]*(1+(it.ilvl-b[1])*.04))}
function baseImp0(it,x){const b=(BASES[it.slot]||[]).find(q=>q[0]===it.base);if(b&&b[3]&&b[3][x])it.mods[x]+=Math.round(b[3][x]*(1+(it.ilvl-b[1])*.04))}
function ancBoost(it){for(const k in it.mods)if(it.mods[k]>0)it.mods[k]=Math.round(it.mods[k]*1.3)}
function canCraft(it,k){if(k==='reroll')return it.r==='magic'||it.r==='rare';if(k==='up')return it.r==='normal'||it.r==='magic';if(k==='anc')return!it.anc;if(k==='one')return(it.r==='magic'||it.r==='rare')&&Object.keys(it.mods).some(x=>AFX.some(a=>a[2]===x));if(k==='sock')return(it.sock||0)<3;return false}
function craft(id,k){const it=S.bag.find(x=>x.id===id);if(!it||!canCraft(it,k))return;const c=CRAFT[k][0];
 if((S.sig||0)<c&&!isMod){S.log=['<p>Not enough Abyss Sigils. Clear Abyss tiers or bounties to earn more.</p>'];return}
 const e0=it.enh||0;if(it.b0){it.min=it.b0.min;it.max=it.b0.max;it.armor=it.b0.armor;it.mods={...it.b0.mods};delete it.b0;delete it.v0}
 const nameIt=(o)=>{const b=it.base||it.name;it.name=(it.anc?'Ancient ':'')+(it.r==='magic'?[o.pre,b,o.suf].filter(Boolean).join(' '):pick(RN1)+' '+pick(RN2[it.slot]))};
 if(k==='reroll'){const o=rollMods(it.ilvl,it.r==='magic'?R(1,2):R(3,5),it.r==='magic');it.mods=o.m;baseImp(it);if(it.anc)ancBoost(it);nameIt(o)}
 if(k==='up'){it.r=it.r==='normal'?'magic':'rare';const o=rollMods(it.ilvl,it.r==='magic'?R(1,2):R(3,5),it.r==='magic');it.mods=o.m;if(it.anc)ancBoost(it);nameIt(o);it.req=Math.min(LVCAP,Math.max(it.req,it.r==='rare'?it.ilvl-2:it.req));baseImp(it)}
 if(k==='one'){const ks=Object.keys(it.mods).filter(x=>AFX.some(a=>a[2]===x)),x=pick(ks),a=AFX.find(q=>q[2]===x),[lo,hi]=a[3](it.ilvl);it.mods[x]=R(lo,hi);baseImp0(it,x);if(it.anc&&it.mods[x]>0)it.mods[x]=Math.round(it.mods[x]*1.3)}
 if(k==='sock'){it.sock=(it.sock||0)+1}
 if(k==='anc'){it.anc=1;ancBoost(it);if(it.armor)it.armor=Math.round(it.armor*1.3);if(it.min){it.min=Math.round(it.min*1.3);it.max=Math.round(it.max*1.3)}it.name='Ancient '+it.name}
 if(!isMod)S.sig-=c;delete it.v;const id0=it.id;mk(it);it.id=id0;if(e0){it.enh=e0;enhApply(it)}S.log=[`<p>${CRAFT[k][1]}: now ${nm(it)}.</p>`]}
// bounties
function bounties(){if(!S.bounty||S.bounty.day!==today()){if(S.bounty&&S.bounty.list){let g=0;S.bounty.list.forEach((b,i)=>{if(!b.claimed&&ready(b,b.start)){S.bounty.day0=1;b.claimed=1;S.sig=(S.sig||0)+b.r.sig;S.btn+=b.r.btn;g++}});if(g)setTimeout(()=>toast(`<p>You had ${g} finished bount${g>1?'ies':'y'} from yesterday. The board paid out automatically.</p>`),300)}newBounties()}return S.bounty}
function newBounties(){const y=story(),c=y.cnt,o=[];
 (ZN.filter(z=>z.ml&&S.lv>=z.lv&&!zoneLock(z)&&z.ml[1]>=S.lv-8).length?ZN.filter(z=>z.ml&&S.lv>=z.lv&&!zoneLock(z)&&z.ml[1]>=S.lv-8):ZN.filter(z=>z.ml&&S.lv>=z.lv)).forEach(z=>o.push({t:'kill',z:z.id,n:R(8,14)}));
 o.push({t:'champ',n:R(2,4)});if(S.won)o.push({t:'kill',z:'queue',n:R(10,18)});
 DUN.filter(g=>S.lv>=g.lv).forEach(g=>o.push({t:'clearc',d:g.id,n:1}));if(S.lv>=ABYLV)o.push({t:'abyssc',n:R(1,2)});
 const list=[];while(list.length<3&&o.length){const b=o.splice(R(0,o.length-1),1)[0];const k=okey(b);b.start=k?(c[k]||0):0;const hard=b.t==='abyssc'||b.t==='clearc';b.r={sig:hard?R(4,7):R(2,4),btn:S.lv*25,rare:Math.random()<(hard?.8:.35)};list.push(b)}
 S.bounty={day:today(),list}}
function bountyKill(f){const y=story(),inc=k=>y.cnt[k]=(y.cnt[k]||0)+1;
 if(f.dboss&&S.dun){if(S.dun.id==='abyss')inc('abyss');else inc('c:'+S.dun.id)}
 if(!S.bounty)return;for(const b of S.bounty.list){if(!b.claimed&&!b.note&&ready(b,b.start)){b.note=1;L.push(`<p class="good"><b>Bounty complete:</b> ${oText(b)}. Claim it in Story.</p>`)}}}
function claimBounty(i){const b=bounties().list[i];if(!b||b.claimed||!ready(b,b.start))return;b.claimed=1;S.sig=(S.sig||0)+b.r.sig;S.btn+=b.r.btn;let h=`+${b.r.sig} Abyss Sigils, +${b.r.btn} buttons`;
 if(b.r.rare){const it=genItem(Math.max(1,S.lv),0,'rare');h+=addItem(it)?`, ${nm(it)}`:'';}S.log=[`<p class="good">Bounty claimed: ${h}.</p>`]}
// ---------- pets ----------
Object.assign(SP,{
 p_slug:'<path d="M12 84q4-22 30-22q24 0 40 14q8 8 0 10z"/><path d="M60 64q4-22 8-24M70 66q8-18 14-18"/><circle cx="68" cy="38" r="3"/><circle cx="85" cy="46" r="3"/><path d="M48 76q6 3 12 0"/>',
 p_ham:'<ellipse cx="50" cy="64" rx="30" ry="24"/><circle cx="30" cy="42" r="7"/><circle cx="70" cy="42" r="7"/><path d="M40 58l6 3M60 58l-6 3"/><circle cx="43" cy="62" r="1.5" fill="currentColor"/><circle cx="57" cy="62" r="1.5" fill="currentColor"/><path d="M45 72l3 6 2-6 2 6 3-6"/><path d="M36 88v4M64 88v4"/>',
 p_rat:'<path d="M18 74q4-20 30-20q20 0 30 12l10 4-10 4q-10 10-30 8q-26 0-30-8z"/><circle cx="66" cy="54" r="6"/><circle cx="72" cy="64" r="1.8" fill="currentColor"/><path d="M18 74q-14 2-12-14"/><path d="M84 70l10-3M84 72l10 3"/><path d="M40 80l-4 10M56 82l2 9"/><path d="M30 62l6 4M40 58l2 6" stroke-width="2"/>',
 p_owl:'<path d="M28 88q-6-40 22-56q28 16 22 56z"/><path d="M30 34l-4-14 14 10M70 34l4-14-14 10"/><circle cx="41" cy="48" r="8"/><circle cx="59" cy="48" r="8"/><path d="M36 46h10M54 46h10"/><path d="M50 56l-3 6h6z"/><path d="M38 70q12 6 24 0M38 78q12 6 24 0"/>',
 p_skel:'<circle cx="50" cy="24" r="11"/><circle cx="46" cy="23" r="2.5"/><circle cx="55" cy="23" r="2.5"/><path d="M45 31h10M48 31v3M52 31v3"/><path d="M50 35v30M38 42h24M40 48h20M42 54h16M50 46L34 60M50 46L68 40l6-8M50 65L40 90M50 65L60 90"/>',
 p_pig:'<ellipse cx="50" cy="62" rx="32" ry="22"/><ellipse cx="74" cy="60" rx="8" ry="6"/><circle cx="72" cy="60" r="1.3" fill="currentColor"/><circle cx="77" cy="60" r="1.3" fill="currentColor"/><circle cx="62" cy="50" r="2" fill="currentColor"/><path d="M58 40l4-8 4 9"/><path d="M30 82v10M44 84v8M58 84v8M70 82v10"/><path d="M18 60q-8-4-4-10"/><path d="M38 32q6-10 14-4" stroke-dasharray="3 3"/>',
 p_gos:'<path d="M26 80q-4-24 20-26h8q10 0 10 10t-16 16z"/><path d="M54 56q-2-14 6-24"/><circle cx="64" cy="28" r="7"/><path d="M71 28h9l-9 4"/><circle cx="64" cy="26" r="1.6" fill="currentColor"/><path d="M36 80v10M46 80v10"/><path d="M58 18l2-6 3 5"/>',
 p_mimic:'<path d="M18 60h64v28H18z"/><path d="M18 60q0-24 32-24t32 24"/><path d="M24 60l6 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8"/><circle cx="40" cy="48" r="3"/><circle cx="60" cy="48" r="3"/><path d="M50 70v10"/><path d="M82 70q10 4 8 16"/>',
 p_broth:'<path d="M16 66h68q0 26-34 26T16 66z"/><path d="M14 66h72"/><path d="M30 66q-4-30 20-34q24 4 20 34"/><circle cx="42" cy="46" r="3"/><circle cx="58" cy="46" r="3"/><path d="M42 56l4 4 4-4 4 4 4-4"/><path d="M30 34l-6-10 10 6M70 34l6-10-10 6"/><path d="M36 20q4-8 0-14M64 20q4-8 0-14"/>'
});
const PETS={
 slug:{n:'Soup Slug',dn:'Gary',sp:'p_slug',role:'Healer',lv:1,cost:0,d:'Leaves a trail of warm, faintly meaty broth. Licks your wounds. Literally.',act:'Heals you every round you are below 90% HP.',pas:l=>({hpr:Math.round(1+l/4)})},
 ham:{n:'Rabid Hamster',dn:'Mr. Nibbles',sp:'p_ham',role:'Attacker',lv:3,cost:150,d:'Small, furious, and up to date on none of its shots.',act:'Bites the enemy every round.',pas:l=>({crit:Math.round(3+l/4)})},
 rat:{n:'Plague Rat',dn:'Sir Squeaks',sp:'p_rat',role:'Poisoner',lv:5,cost:400,d:'Carries at least four diseases and one tiny sword.',act:'Adds a stack of poison every round (up to 5). Poison hurts every round.',pas:l=>({gf:Math.round(10+l)})},
 owl:{n:'Judgmental Owl',dn:'Professor Hoot',sp:'p_owl',role:'Debuffer',lv:7,cost:800,d:'Stares at enemies until they reconsider their life choices.',act:'Often weakens the enemy (hits 25% softer) and exposes it (takes 20% more damage).',pas:l=>({mf:Math.round(10+l*1.5)})},
 skel:{n:'Emotional Support Skeleton',dn:'Bonesworth',sp:'p_skel',role:'Buffer',lv:10,cost:1500,d:'Has been through a lot. Mostly the ground. Very supportive.',act:'Every third round, gives you a pep talk: +30% damage for 2 rounds. Also rattles at the enemy.',pas:l=>({armor:Math.round(3+l)})},
 pig:{n:'Haunted Teacup Pig',dn:'Lady Oinksworth',sp:'p_pig',role:'Protector',lv:14,cost:3000,d:'Died in 1803 of being too adorable. Came back for revenge and snacks.',act:'Every third round, wraps you in a ghostly shield that absorbs damage.',pas:l=>({hpP:Math.round(5+l/2)})},
 gos:{n:'Gosling of Doom',dn:'Tiny Terror',sp:'p_gos',role:'Bruiser',rare:'Sometimes dropped by Champion Geese with Opinions.',d:'Fell out of a Champion goose. Already furious. Already bitten three people.',act:'Bites hard every round, with a chance to stun.',pas:l=>({dodge:Math.round(3+l/4),dmgP:Math.round(5+l/2)})},
 mimic:{n:'Pocket Mimic',dn:'Lootsy',sp:'p_mimic',role:'Treasure hunter',rare:'Sometimes dropped by Abyss bosses.',d:'Pretends to be a lunchbox. Has eaten several lunches, and several people.',act:'Chomps every round. When a fight ends, sometimes coughs up an extra item.',pas:l=>({mf:Math.round(30+l*3),gf:Math.round(20+l*2)})},
 broth:{n:'Brothzilla',dn:'Brothzilla',sp:'p_broth',role:'Titan spawn',rare:'Sometimes dropped by the Soup Titan in the Bottomless Pantry.',d:'A baby Soup Titan. Smells delicious. Do not eat it. It will eat you back.',act:'Scalds the enemy every round and heals you a little.',pas:l=>({all:Math.round(3+l/3),hpr:Math.round(2+l/5)})}
};
const PMAX=30;
const petNeed=l=>l*l*20+30;
function curPet(){if(hc('petless'))return null;return S&&S.pets&&S.pets.find(p=>p.id===S.pet)||null}
function petPassive(){const p=curPet();return p?PETS[p.k].pas(p.lv):null}
function givePet(k,silent){if(!S.pets)S.pets=[];if(S.pets.some(p=>p.k===k))return false;const p={id:uid(),k,name:PETS[k].dn,lv:1,xp:0};S.pets.push(p);if(!S.pet)S.pet=p.id;return p}
function petDmg(p,mul){return Math.max(1,Math.round((R(2,4)+p.lv*1.6+S.lv*.8)*mul))}
function petAct(d){const p=curPet(),f=S.fight;if(!p||!f||f.over||f.hp<=0)return;const P=PETS[p.k],nmP=`<b>${esc(p.name)}</b>`,hitE=(x,v)=>{if(f.expose)x=Math.round(x*1.2);f.hp-=x;L.push(`<p class="pet">${nmP} ${v} for <span class="dmg">${x}</span>.</p>`)};
 switch(p.k){
 case'slug':if(S.hp<d.hp*.9){const h=Math.round(d.hp*.04+p.lv*1.2);heal(h,0);L.push(`<p class="pet">${nmP} ${pick(['licks your wounds','oozes warm broth on you','hugs you wetly'])}. <span class="good">+${h} HP</span>.</p>`)}break;
 case'ham':hitE(petDmg(p,1),pick(['bites it somewhere personal','chews its ankle','headbutts it with alarming force']));break;
 case'rat':{f.pois=Math.min(5,(f.pois||0)+1);hitE(petDmg(p,.35),pick(['nibbles it','sneezes on it','licks it with a diseased tongue']));L.push(`<p class="pet soft">It is poisoned (×${f.pois}).</p>`)}break;
 case'owl':if(Math.random()<.45){f.weak=Math.max(f.weak||0,2);f.expose=2;L.push(`<p class="pet">${nmP} stares at it until it questions everything. It is <b>weakened</b> and <b>exposed</b>.</p>`)}else hitE(petDmg(p,.5),'pecks it judgmentally');break;
 case'skel':if(f.round%3===1){f.pep=2;L.push(`<p class="pet">${nmP} rattles encouragingly: "You've got this! I didn't, but you do!" <span class="good">+30% damage for 2 rounds</span>.</p>`)}else hitE(petDmg(p,.6),'rattles a bone at it');break;
 case'pig':if(f.round%3===1){const a=Math.round(d.hp*.1+p.lv*3);f.absorb=(f.absorb||0)+a;L.push(`<p class="pet">${nmP} wraps you in a ghostly oink. <span class="good">Absorbs ${a} damage</span>.</p>`)}else hitE(petDmg(p,.5),'haunts it a little');break;
 case'gos':hitE(petDmg(p,1.3),pick(['bites it like it owes money','honks directly into its soul','tears off a small bit']));if(!bossy(f)&&Math.random()<.15){f.stun=Math.max(f.stun,1);L.push('<p class="pet">It is too shaken to move.</p>')}break;
 case'mimic':hitE(petDmg(p,.8),pick(['chomps it','tries to eat it whole','licks it with a tongue that is far too long']));break;
 case'broth':{hitE(petDmg(p,1.2),pick(['scalds it','boils it a little','drools boiling broth on it']));const h=Math.round(d.hp*.02+p.lv);heal(h,0)}break}
 if(f.pois&&f.hp>0){const x=Math.max(1,Math.round(f.pois*(1+p.lv*.5+S.lv*.3)));f.hp-=x;L.push(`<p class="pet soft">Poison eats away <span class="dmg">${x}</span>.</p>`)}}
function petXP(n){const p=curPet();if(!p||p.lv>=PMAX)return'';p.xp+=Math.ceil(n*.5*(1+perk('pet')*.05));let o='';while(p.lv<PMAX&&p.xp>=petNeed(p.lv)){p.xp-=petNeed(p.lv);p.lv++;o+=`<p class="good">${esc(p.name)} grew to level ${p.lv}! ${pick(['It looks bigger and hungrier.','It ate something to celebrate. You don\'t know what.','It is so proud. It brought you a severed thing.'])}</p>`}return o}
function petDrops(f){const g=k=>{const p=givePet(k);if(p)L.push(`<p class="r-unique"><b>A rare pet appears: ${PETS[k].n}!</b> It follows you home. You don't get a say. Find it in Hero → Pets.</p>`)};
 const mf=M('mf');if(f.elite&&!f.dun&&baseName(f)==='Goose with Opinions'&&(Math.random()<.1*KV('d_pets',100)/100||mf))g('gos');
 if(f.dboss&&S.dun&&S.dun.id==='abyss'&&(Math.random()<.1*KV('d_pets',100)/100||mf))g('mimic');
 if(f.dboss&&S.dun&&S.dun.id==='pantry'&&(Math.random()<.2*KV('d_pets',100)/100||mf))g('broth');
 const p=curPet();if(p&&p.k==='mimic'&&Math.random()<.2){const it=genItem(Math.max(1,f.lv),D().mf+100);if(addItem(it))L.push(`<p class="pet">${esc(p.name)} coughs up ${nm(it)}. It's only slightly damp.</p>`)}}
function petsH(){const p=curPet(),own=S.pets||[],ownK=new Set(own.map(x=>x.k)),free=!own.length;
 const card=p?(()=>{const P=PETS[p.k],pas=P.pas(p.lv);return`<div class="card pad heroc" style="margin-bottom:16px"><div class="port">${spr(P.sp,100)}</div><div><h2>${esc(p.name)}</h2><div class="soft">Level ${p.lv} ${P.n} · ${P.role}</div>
  <div style="margin-top:8px;max-width:360px">${p.lv<PMAX?`<div class="bar"><div class="row"><span>Pet XP</span><span>${p.xp} / ${petNeed(p.lv)}</span></div>${meter(p.xp,petNeed(p.lv),'xp')}</div>`:'<span class="good">Max level</span>'}</div>
  <p style="margin:10px 0 4px"><b>In battle:</b> ${P.act}</p><p style="margin:0"><b>Passive:</b> <span class="r-magic">${Object.entries(pas).map(([k,v])=>fm(k,v)).join(', ')}</span></p>
  <div class="drow" style="max-width:380px"><input type="text" id="petnm" maxlength="20" value="${esc(p.name)}" aria-label="Pet name"><button class="btn" data-a="petren">Rename</button></div></div></div>`})():`<div class="card pad" style="margin-bottom:16px"><b>No pet yet.</b> <span class="soft">Your first adoption is free. Morticia insists.</span></div>`;
 return`${card}${own.length>1?`<h3 class="sh">Your pets</h3><div class="people" style="margin-bottom:16px">${own.map(x=>{const P=PETS[x.k];return`<div class="card pad person ${x.id===S.pet?'cur':''}"><div class="qg">${spr(P.sp,56)}<div><b>${esc(x.name)}</b><div class="soft">Level ${x.lv} ${P.n} · ${P.role}</div></div></div><div class="actbar">${x.id===S.pet?'<span class="tag hot">Following you</span>':`<button class="btn sm pri" data-a="petset" data-v="${x.id}">Bring along</button>`}</div></div>`}).join('')}</div>`:''}
 <h3 class="sh">Morticia's Pet Adoption &amp; Light Taxidermy</h3><p class="soft" style="margin:-4px 0 12px">"Every pet here has died at least once. They're fine now. Mostly. Please don't ask about the smell."</p>
 <div class="people">${Object.entries(PETS).map(([k,P])=>{const has=ownK.has(k),cost=free?0:P.cost;
  if(P.rare)return`<div class="card pad person"><div class="qg">${has?spr(P.sp,56):'<div class="mystery">?</div>'}<div><b class="r-unique">${has?P.n:'Rare pet'}</b><div class="soft">${has?P.role:'Cannot be adopted'}</div></div></div><p class="soft" style="margin:8px 0 0">${has?'You have this one.':P.rare}</p></div>`;
  return`<div class="card pad person"><div class="qg">${spr(P.sp,56)}<div><b>${P.n}</b><div class="soft">${P.role}${S.lv<P.lv&&!isMod?` · level ${P.lv}+`:''}</div></div></div><p style="margin:8px 0;font-size:15px">${P.d}</p><p class="soft" style="margin:0 0 6px">${P.act}</p>
  <div class="actbar">${has?'<span class="tag">Adopted</span>':`<button class="btn sm pri" data-a="adopt" data-v="${k}" ${(S.btn<cost||(S.lv<P.lv&&!isMod))?'disabled':''}>${cost?`${ic('coin')}${cost}`:'Adopt free'}</button>`}</div></div>`}).join('')}</div>`}
// ---------- flair: class names, darker jokes, detailed hero sprites, gear auras ----------
Object.assign(CLS.spoon,{n:'Ladle Reaper',d:'Sworn to the Order of the Ladle. Harvests souls one spoonful at a time. Has never lost a fight to soup, though soup has tried. Skills hit with your weapon.'});
Object.assign(CLS.acct,{n:'Tax Warlock',d:'Made a pact with the Revenue Service of the Underworld. Spells never miss, like the IRS. Death and taxes, but mostly taxes.'});
Object.assign(CLS.bard,{n:'Dirgemonger',d:'Knows four chords and forty funeral songs. Wins fights through sheer passive aggression. Crits a lot, mostly emotionally.'});
Object.assign(CLS.chef,{n:'Grave Gourmet',d:'Cooks with ingredients that are technically still alive, briefly. Spells drain life and rot enemies. Health inspectors are not invited back.'});
Object.assign(CLS.goose,{n:'Honkromancer',d:'Raised a flock of geese from the dead. They were angrier before. Commands very motivated birds. Stuns and multi-hits.'});
Object.assign(CLS.dance,{n:'Death Waltzer',d:'Expresses violence through movement. Dodges almost everything, including responsibility. Hits with whatever is nearby.'});

// darker, wittier lines
GQ.push('It looks like it was raised by wolves, and the wolves were disappointed.','It looks like it has a tiny graveyard and plans to expand.','It looks like it skipped the five stages of grief and went straight to stabbing.','It looks hungry in a way that feels personal.','It looks like its last adventurer is still in there, somewhere.','It looks like it writes poems about your funeral. Bad ones.');
MISS.push('You {v} it with total confidence and zero accuracy. Your ancestors look away.','You swing to {v} it and hit your own pride instead. Critical damage.','You try to {v} it. It sidesteps, then pats you on the head. Humiliating.','You miss. The monster files it away for your eulogy.','You {v} at it and miss so hard you briefly see your past lives. They also missed.');
CRIT.push('<b>CRITICAL!</b> Its life flashes before its eyes. It was mostly eating.','<b>CRITICAL!</b> You hear its soul leave in a hurry.','<b>CRITICAL!</b> Its next of kin just felt a chill.','<b>CRITICAL!</b> Somewhere, a tiny coffin is being measured.','<b>CRITICAL!</b> That one is going on its tombstone.','<b>CRITICAL!</b> Several of its organs file for separation.');
EVB.push('nibbles your will to live, then','gives you a look that ages you a year, then bites','whispers your browser history to you and slaps','hugs, menacingly, and then bites','reads you your rights and claws');
DODGE.push('{n} lunges. You dodge so well it questions every decision that led here.','{n} swings and misses. It quietly adds you to a list.','{n} attacks a spot you were standing in four seconds ago. Rude, but slow.','{n} misses and pretends it was stretching.');
KILL.push('{n} dies. Its last words are a recipe. It sounds delicious.','{n} expires like a coupon: quietly, and nobody noticed.','{n} collapses. A small funeral is organised by three flies.','{n} drops dead and leaves you its debts.','{n} perishes. Its ghost leaves a one-star review of you.','{n} dies with a look of mild surprise, which is fair.','{n} is no more. Gerald appears from nowhere and asks if you are keeping the body.','{n} meets its maker. The maker asks for a refund.');
DEATH.push('You die briefly. The afterlife has a waiting room and it is the Endless Queue.','You are defeated. A goose eats your shoelaces as a trophy.','You fall. A local poet writes a limerick about it. It is cruel and it rhymes.','You are knocked out. You wake up in a ditch with a sticky note that says "lol".','You are defeated. The Reaper shows up, checks his clipboard, and says "not yet, you embarrass me".','You hit the ground. Several of your teeth go on to have exciting careers without you.');
LVL.push('Your soul grows a size. It still doesn\'t fit.','The local undertaker quietly lowers your price estimate.','Monsters in the area update their wills.','Your shadow starts walking a little behind you, out of respect.','You feel the cold touch of power. It might just be the weather.');
DREAM.push('You dream of your own funeral. Attendance is low. The buffet is excellent.','You dream a goose is reading your will. It leaves everything to itself.','You dream of a door that says "Do Not Open". You open it. It is more taxes.','You dream you are soup. It is the most peaceful you have ever been.','You dream of Gerald blinking. You wake up screaming.','You dream the Endless Queue moved one step. Nobody believes you.');
GER.push('"Pre-owned. Previous owner is fine. Mostly. Some of him."','"That sword is cursed, but in a fun way."','"I offer a lifetime warranty. Your lifetime. Not mine."','"Buy two, get a third one at the funeral."','"Don\'t mind the screaming, that\'s just the stockroom."');
FACT.push('Shire fact: the graveyard is the most popular neighbourhood. Nobody ever leaves.','Shire fact: the Mayor\'s cause of death is listed as "pending".','Shire fact: the local doctor\'s only prescription is soup. The mortality rate is soup-related.','Shire fact: the Shire has one undertaker and he is booked until the heat death of the universe.','Shire fact: every gravestone in the Shire is a little bit sarcastic.','Shire fact: the geese have a pension plan. It is funded by adventurers.');

// ---------- detailed hero sprites ----------
const HEAD='<circle cx="50" cy="24" r="10" class="sk-skin"/>';
const LEGS='<path d="M50 60L41 85M50 60L59 85"/><path d="M41 85h-7M59 85h7" stroke-width="4"/>';
Object.assign(SP,{
 spoon:
  '<path class="sk-cloth" d="M42 35q8-4 16 0l9 42H33z"/><path d="M33 77l4 5 4-5 4 6 4-6 4 5 4-5 4 6 4-6 4 5" stroke-width="2"/>'+
  '<path d="M41 86h-6M59 86h6" stroke-width="4"/>'+
  '<path class="sk-dark" d="M37 32q-3-24 13-24q16 0 13 24q-5-7-13-7t-13 7z"/>'+
  '<circle class="sk-eye" cx="46" cy="25" r="1.8"/><circle class="sk-eye" cx="54" cy="25" r="1.8"/>'+
  '<path d="M45 42L33 52M55 42L69 50"/><circle cx="33" cy="52" r="2.2" class="sk-skin"/>'+
  '<path d="M69 92L81 4" stroke-width="3.5"/><path class="sk-metal" d="M81 4q-24 0-29 18q13-11 29-11z"/><path d="M60 14q8-4 18-4" stroke-width="1.5"/>'+
  '<path class="k-blood" stroke="none" d="M56 20q-1 4 0 7q1-3 0-7z"/>',
 acct:
  '<path class="sk-cloth" d="M44 34h12l7 50H37z"/><path d="M47 50q3-3 6 0q-6 4 0 7q-3 3-6 0M50 46v15" stroke-width="1.8"/>'+
  HEAD+'<circle cx="46" cy="24" r="3.2"/><circle cx="54" cy="24" r="3.2"/><path d="M49.2 24h1.6"/><path d="M46 30q4 1.5 8 0" stroke-width="1.8"/>'+
  '<path class="sk-dark" d="M35 15h30l-10-3L49-6l-6 18z"/><path d="M49-6q5 1 7-2" stroke-width="2"/><path class="sk-magic" stroke="none" d="M42 11h14v3H42z"/>'+
  '<path d="M45 40L33 48M55 40L68 34"/>'+
  '<g class="sk-float"><path class="sk-paper" d="M14 40h16v13H14z"/><path d="M22 40v13M17 44h3M17 47h3M24 44h3M24 47h3" stroke-width="1.3"/><circle class="sk-spark" cx="12" cy="37" r="1.4"/></g>'+
  '<path d="M68 34L80 18" stroke-width="2"/><path class="sk-magic" d="M80 18l5-8-8 3z"/><circle class="sk-spark" cx="86" cy="8" r="1.6"/><circle class="sk-spark" cx="90" cy="16" r="1"/>',
 bard:
  LEGS+'<path class="sk-cloth" d="M43 34h14l2 27H41z"/><path d="M45 44h10M46 50h8" stroke-width="1.5"/>'+
  HEAD+'<circle cx="46" cy="25" r="1.3" fill="currentColor"/><circle cx="54" cy="25" r="1.3" fill="currentColor"/><path d="M46 31q4-2 8 0" stroke-width="1.8"/><path d="M44 21l4 1M56 21l-4 1" stroke-width="1.5"/>'+
  '<path class="sk-dark" d="M34 17q16-12 32 0q-16 4-32 0z"/><path class="sk-feather" d="M62 13q12-16 22-13q-8 8-18 16z"/>'+
  '<g transform="rotate(-62 46 56)"><ellipse class="sk-wood" cx="46" cy="62" rx="8.5" ry="11"/><circle cx="46" cy="62" r="2.5" class="sk-dark"/><path d="M46 51V27" stroke-width="2.6"/><path d="M42.5 27h7"/><path d="M44.5 52v18M47.5 52v18" stroke-width=".8"/></g>'+
  '<path d="M45 40L36 50M55 40L60 56"/>'+
  '<g class="sk-float"><path d="M74 31v-11l7-2v11" stroke-width="2"/><ellipse cx="72.5" cy="31.5" rx="2.4" ry="1.8" fill="currentColor"/><ellipse cx="79.5" cy="29.5" rx="2.4" ry="1.8" fill="currentColor"/><path d="M86 42v-7" stroke-width="1.8"/><ellipse cx="84.6" cy="42.4" rx="2" ry="1.5" fill="currentColor"/></g>',
 chef:
  LEGS+'<path d="M50 34v26"/><path class="sk-paper" d="M42 38h16v28H42z"/><circle class="k-blood" stroke="none" cx="47" cy="55" r="2.6"/><circle class="k-blood" stroke="none" cx="53" cy="60" r="1.6"/><circle class="k-blood" stroke="none" cx="54" cy="47" r="1"/>'+
  HEAD+'<circle cx="46" cy="23" r="1.3" fill="currentColor"/><circle cx="54" cy="23" r="1.3" fill="currentColor"/><path d="M44 28q3 3 6 0q3 3 6 0" stroke-width="2"/>'+
  '<path class="sk-paper" d="M40 15q-9-9 3-13q7-9 14 0q12 4 3 13z"/><path d="M41 15h18M46 4v6M54 4v6" stroke-width="1.5"/>'+
  '<path d="M45 40L33 50M55 40L68 46"/>'+
  '<path class="sk-dark" d="M19 50h18l-2 11H21z"/><path d="M17 50h22" /><path class="sk-steam" d="M24 46q-3-4 0-8q3-4 0-8M31 46q3-4 0-8"/><circle class="sk-steam" cx="28" cy="27" r="3"/><path d="M27 27h.5M29 27h.5" stroke-width="1"/>'+
  '<path d="M68 46l7-7" stroke-width="2.6"/><path class="sk-metal" d="M72 42l11-13 8 7-11 13z"/><circle cx="84" cy="33" r="1" fill="currentColor"/>',
 goose:
  '<g class="sk-float sk-ghostg"><path class="sk-ghostfill" d="M-4 66q0-9 11-9q5 0 7 2q1-8 3-13q1-5 5-5q4 0 4 4l6 2-6 2q-1 1-3 0q-2 6-2 14q0 9-9 11l-3 3-3-3-3 3-3-3q-5-1-7-8z"/><circle cx="19" cy="40.5" r="1.1" fill="currentColor" stroke="none"/><path d="M2 64q4 3 8 0" stroke-width="1.5"/></g>'+
  '<path class="sk-cloth" d="M42 34q8-3 16 0l8 50H34z"/><path d="M42 50l8 6 8-6" stroke-width="1.5"/>'+
  '<path class="sk-dark" d="M37 32q-3-24 13-24q16 0 13 24q-5-7-13-7t-13 7z"/>'+
  '<circle class="sk-eye sk-eyeg" cx="46" cy="25" r="1.8"/><circle class="sk-eye sk-eyeg" cx="54" cy="25" r="1.8"/>'+
  '<path d="M45 42L32 52M55 42L70 40"/>'+
  '<path d="M71 90L73 14" stroke-width="3"/><path class="sk-paper" d="M72 15q-3-11 6-11q6 0 5 6l9 2-9 3q-2 3-11 0z"/><circle cx="78" cy="8" r="1.3" fill="currentColor"/><path d="M84 12l6 1" stroke-width="1"/>',
 dance:
  '<path d="M50 34V56M50 40L28 26M50 40L74 28M50 56L36 82M50 56L72 70"/><path d="M36 82l-5 2M72 70l4 4" stroke-width="3.5"/>'+
  '<circle cx="50" cy="22" r="10" class="sk-skin"/><ellipse cx="46" cy="21" rx="2.4" ry="3" fill="currentColor"/><ellipse cx="54" cy="21" rx="2.4" ry="3" fill="currentColor"/><path d="M50 24l-1 2h2z" fill="currentColor" stroke-width="1"/><path d="M45 28h10M47 26.5v3M50 26.5v3M53 26.5v3" stroke-width="1.2"/>'+
  '<path class="sk-tutu" d="M37 56h26l8 9H29z"/><path d="M34 60l2 5M42 58l1 7M50 58v7M58 58l-1 7M66 60l-2 5" stroke-width="1.2"/>'+
  '<path class="sk-ribbon" d="M74 28q12-10 6-20q-6-9 6-16" stroke-width="2.4"/><path class="sk-ribbon" d="M28 26q-10 -8 -6-18" stroke-width="2"/>'+
  '<path class="k-blood" stroke="none" d="M57 12q4-2 6 1q-2 3-6 1z"/><path d="M56 13l-3 2" stroke-width="1"/>'
});
// where each class holds its weapon (for weapon glow)
const WPOS={spoon:[72,10],acct:[82,14],bard:[24,46],chef:[82,36],goose:[78,10],dance:[76,24]};

// ---------- gear auras ----------
function gearFx(eq){const g=Object.values(eq||{}).filter(Boolean),leg=g.filter(x=>x.r==='unique'||x.r==='ultra'||x.r==='raid').length,sets={};
 g.forEach(x=>{if((x.r==='set'||x.r==='raid')&&x.set)sets[x.set]=(sets[x.set]||0)+1});const setN=Object.values(sets).reduce((a,b)=>Math.max(a,b),0),enh=g.reduce((a,x)=>Math.max(a,x.enh||0),0),w=eq&&eq.weapon;
 return{leg,setN,enh,wleg:w&&(w.r==='unique'||w.r==='ultra'||w.r==='raid'),wenh:w?(w.enh||0):0}}
function fxLayers(k,fx,small){let back='',front='';const[wx,wy]=WPOS[k]||[70,20];
 if(fx.leg){back+=`<g class="fx-leg"><circle cx="50" cy="50" r="47" class="fx-ring"/><circle cx="50" cy="50" r="40" class="fx-ring fx-ring2"/></g>`;
  if(!small)front+=`<g class="fx-embers">${[18,30,44,58,70,84].map((x,i)=>`<circle cx="${x}" cy="${88-i%3*4}" r="${1.2+(i%2)*.6}" style="animation-delay:${(i*.37).toFixed(2)}s"/>`).join('')}</g>`}
 if(fx.setN>=2||(!fx.leg&&fx.setN)){back+=`<g class="fx-set ${fx.setN>=2?'full':''}"><g class="fx-orbit">${[0,120,240].map(a=>`<g transform="rotate(${a} 50 50)"><path d="M50 2l3 4-3 4-3-4z"/></g>`).join('')}</g></g>`}
 if(fx.wenh>=4||fx.wleg){const t=fx.wenh>=10?'e3':fx.wenh>=7?'e2':fx.wleg&&fx.wenh<4?'el':'e1';
  front+=`<g class="fx-weap ${t}"><circle cx="${wx}" cy="${wy}" r="${t==='e3'?11:8}" class="fx-glow"/>${t==='e2'||t==='e3'?`<path class="fx-flame" d="M${wx-4} ${wy+4}q-2-8 4-14q-1 6 4 8q1-5-1-8q7 5 3 14z"/>`:''}${t==='e3'?`<path class="fx-bolt" d="M${wx+6} ${wy-14}l-5 8h4l-5 9" />`:''}</g>`}
 return[back,front]}
function heroSpr(k,n,eq,small){const fx=gearFx(eq),[b,f]=fxLayers(k,fx,small);const cls=['sp','sp-hero',fx.leg?'has-leg':'',fx.setN>=2?'has-set':'',fx.enh>=7?'has-enh':''].join(' ');
 return`<svg class="${cls}" viewBox="-5 -8 110 110" width="${n}" height="${n}" aria-hidden="true">${b}<g class="sk-body">${SP[k]}</g>${f}</svg>`}
function auraLabel(eq){const fx=gearFx(eq),o=[];if(fx.leg)o.push(`${fx.leg} Legendary`);if(fx.setN>=2)o.push('Set bonus active');if(fx.enh>=7)o.push(`+${fx.enh} gear`);return o.join(' · ')}

// ---------- power-up moment when special gear is equipped ----------
const PU_LINES={unique:['The item hums with ancient grudges. You feel overqualified.','Somewhere, a lich mutters "that was mine".','Your enemies feel a disturbance. Their insurance premiums rise.','It whispers your name. Correctly, which is unsettling.'],
 set:['It recognises its siblings. Family reunion energy, but with stabbing.','The set is coming together. So is your enemies\' funeral.','It clicks into place like a coffin lid.'],
 enh:['Dennis would be proud. Dennis is always proud. It\'s concerning.','It glows like a bad decision you will never regret.','The edge is sharp enough to cut through small talk.']};
let puT=0;
function powerUp(it,setBefore,ttl){if(!it)return;const t=it.r==='unique'||it.r==='ultra'||it.r==='raid'?'unique':it.r==='set'?'set':(it.enh||0)>=4?'enh':null;if(!t)return;
 const setNow=gearFx(S.eq).setN,woke=t==='set'&&setNow>=2&&setBefore<2;
 const title=ttl||(t==='unique'?(it.r==='raid'?'Raid gear equipped':it.r==='ultra'?'Ultra Rare equipped':'Legendary equipped'):t==='set'?(woke?'Set bonus awakened':'Set piece equipped'):`+${it.enh} gear equipped`);
 const old=document.getElementById('pu');if(old)old.remove();
 const d=document.createElement('div');d.id='pu';d.className='pu pu-'+t;d.setAttribute('role','status');
 d.innerHTML=`<div class="pu-card"><div class="pu-burst">${heroSpr(S.cls,190,S.eq)}<span class="pu-ring"></span><span class="pu-ring r2"></span></div><div class="pu-t">${title}</div><div class="pu-n r-${it.r}">${esc(enm(it))}</div><div class="pu-l">${pick(PU_LINES[t])}</div><div class="soft" style="font-size:13px;margin-top:8px">Tap to close</div></div>`;
 d.onclick=()=>d.remove();document.body.appendChild(d);clearTimeout(puT);puT=setTimeout(()=>{const e=document.getElementById('pu');if(e){e.classList.add('out');setTimeout(()=>e.remove(),400)}},3600)}
// ---------- arena (async pvp) ----------
let DB=null,dbState='off',live=[],canWrite=true,lastPub={},shareOpen=false,addOpen=false,arenaMsg='';
const RANKS=[[0,'Bronze'],[1100,'Silver'],[1250,'Gold'],[1400,'Platinum'],[1600,'Diamond'],[1850,'Mythic']];
const rankOf=r=>{let n='Bronze';for(const[x,m]of RANKS)if(r>=x)n=m;return n};
const PVPW=['The crowd (three goblins and a dog) goes wild.','You pose over their ghost. It is slightly awkward.','Their ghost limps off to file a complaint.','Somewhere, the real them sneezes and doesn\'t know why.'];
const PVPL=['Their ghost does a little dance on you. Rude.','You lose. The crowd throws vegetables. Mostly at you.','You are carried out on a stretcher made of shame.','The arena medic patches you up with soup. Your real HP is fine.'];
const BOTS=[['Doug (the other one)','doug2','spoon'],['Little Timmy','timmy','dance'],['Clerk Fizzlebottom','clerk','acct'],['Baron von Crumpet','baron','bard'],['Nana Gristle','nana','chef'],['Sister Ladle','sister','spoon']];
const sid=x=>String(x||'').replace(/[^A-Za-z0-9_-]/g,'').slice(0,40);
function normSnap(o,src){if(!o||typeof o!=='object')return null;const n=x=>Math.max(0,Math.min(1e7,+x||0)),s=(x,m)=>String(x==null?'':x).replace(/[^\p{L}\p{N} _.'-]/gu,'').slice(0,m);
 const cls=CLS[o.cls]?o.cls:'spoon',pid=sid(o.pid).slice(0,6),cid=sid(o.cid).slice(0,6);if(!pid||!cid)return null;
 return{key:pid+'-'+cid,src,pid,cid,name:s(o.name,24).trim()||'Stranger',cls,sp:cls,lv:Math.max(1,Math.min(999,Math.round(n(o.lv)))),hp:Math.max(10,Math.round(n(o.hp))),pow:Math.max(1,Math.round(n(o.pow))),crit:Math.min(60,n(o.crit)),dodge:Math.min(50,n(o.dodge)),red:Math.min(80,n(o.red)),sk:s(o.sk,40)||'Attack',
  pet:o.pet&&typeof o.pet==='object'&&PETS[o.pet.k]?{n:s(o.pet.n,20),k:o.pet.k,lv:Math.round(n(o.pet.lv))}:null,gear:Array.isArray(o.gear)?o.gear.slice(0,4).map(g=>({n:s(g&&g.n,40),r:RL[g&&g.r]?g.r:'normal'})):[],r:Math.round(n(o.r))||1000,w:Math.round(n(o.w)),l:Math.round(n(o.l)),t:n(o.t),an:Math.round(n(o.an)),ad:Math.round(n(o.ad)),ab:Math.round(n(o.ab)),pl:Math.min(30,Math.round(n(o.pl))),ch:Math.min(8,Math.round(n(o.ch)))}}
function snapOf(c){const keep=S;let d;S=c;try{d=D()}finally{S=keep}
 const k=CLS[c.cls].kind,acts=SK[c.cls].filter(s=>s.t==='a'&&(c.sk[s.id]||0)&&s.e(1).hit),melee=(d.dmin+d.dmax)/2;let best=melee,bn='Attack';
 for(const s of acts){const m=s.e(er(c.sk[s.id])).hit,v=k==='melee'?melee*m:(3+(k==='spell'?d.st.weird:d.st.sass)*.6+c.lv)*d.sp*m;if(v>best){best=v;bn=s.n}}
 const pet=(c.pets||[]).find(p=>p.id===c.pet),pv=c.pvp||{};
 return{v:1,pid:ROS.pid,cid:c.cid,name:String(c.name).slice(0,24),cls:c.cls,lv:c.lv,hp:d.hp,pow:Math.round(best*(1+d.crit/100)*.8+(pet?(2+pet.lv*1.6+c.lv*.8)*.7:0)),crit:d.crit,dodge:d.dodge,red:Math.round(d.red*100),sk:bn,
  pet:pet?{n:String(pet.name).slice(0,20),k:pet.k,lv:pet.lv}:null,gear:Object.values(c.eq).filter(Boolean).map(i=>({n:String(i.name).slice(0,40),r:i.r})),r:pv.r||1000,w:pv.w||0,l:pv.l||0,t:Date.now(),
  an:(c.asc&&c.asc.n)||0,ad:c.asc&&c.asc.hist&&c.asc.hist.length?Math.min(...c.asc.hist.map(h=>h.days||999)):0,ab:c.abyssBest||0,pl:Math.max(0,...(c.pets||[]).map(p=>p.lv)),ch:(c.story&&c.story.mq&&c.story.mq.ch)||0}}
const CK=()=>Object.keys(CLS),PK=()=>Object.keys(PETS),GR={normal:'n',magic:'m',rare:'r',set:'s',unique:'u'},b36=n=>Math.max(0,Math.round(+n||0)).toString(36);
function encCode(o){const c=CLS[o.cls]?o.cls:'spoon',si=SK[c].findIndex(s=>s.n===o.sk),g=['weapon','head','body','trinket'].map(k=>{const it=(S.eq||{})[k];return it?GR[it.r]||'n':'-'}).join('');
 return['SMP2',sid(o.pid).slice(0,6),sid(o.cid).slice(0,6),encodeURIComponent(o.name).replace(/\./g,'%2E'),CK().indexOf(c),b36(o.lv),b36(o.hp),b36(o.pow),b36(o.crit),b36(o.dodge),b36(o.red),si<0?'a':si,o.pet?PK().indexOf(o.pet.k):'-',o.pet?b36(o.pet.lv):'0',g,b36(o.r),b36(o.w),b36(o.l),b36(o.an),b36(o.ad),b36(o.ab),b36(o.pl),b36(o.ch)].join('.')}
function decCode(t){try{t=String(t).replace(/\s+/g,'');const m2=t.match(/SMP2\.([^\s]+)/);if(m2){const p=m2[1].split('.');if(p.length<17)return null;const n=x=>parseInt(x,36)||0,cls=CK()[+p[3]]||'spoon',pk=p[11]==='-'?null:PK()[+p[11]],RG={n:'normal',m:'magic',r:'rare',s:'set',u:'unique'},sl=['weapon','head','body','trinket'];
  return{v:2,pid:p[0],cid:p[1],name:decodeURIComponent(p[2]),cls,lv:n(p[4]),hp:n(p[5]),pow:n(p[6]),crit:n(p[7]),dodge:n(p[8]),red:n(p[9]),sk:p[10]==='a'?'Attack':(SK[cls][+p[10]]||{n:'Attack'}).n,pet:pk?{n:PETS[pk].dn,k:pk,lv:n(p[12])}:null,gear:[...(p[13]||'')].map((ch,i)=>RG[ch]?{n:`${RL[RG[ch]]} ${SLOTN[sl[i]].toLowerCase()}`,r:RG[ch]}:null).filter(Boolean),r:n(p[14]),w:n(p[15]),l:n(p[16]),an:n(p[17]),ad:n(p[18]),ab:n(p[19]),pl:n(p[20]),ch:n(p[21]),t:Date.now()}}
 const m=t.replace(/[^A-Za-z0-9+/=.]/g,'').match(/SMP1\.([A-Za-z0-9+/=]+)/);if(!m)return null;return JSON.parse(decodeURIComponent(escape(atob(m[1]))))}catch(e){return null}}
function bots(){return BOTS.map((b,i)=>{const lv=Math.max(1,S.lv+[-2,-1,0,1,2,4][i]);return{key:'bot-'+i,src:'Bot',name:b[0],cls:b[2],sp:b[1],lv,hp:Math.round(18+lv*9),pow:Math.round(4+lv*2.4),crit:8+i,dodge:6+i,red:Math.min(45,8+lv),sk:'a very rude move',r:950+lv*15+i*20,w:0,l:0,pet:null,gear:[]}})}
function foes(){const m=new Map();for(const o of live){const x=normSnap(o,'Live');if(x)m.set(x.key,x)}
 for(const k in ROS.imp||{}){const x=normSnap(ROS.imp[k],'Code');if(x){const e=m.get(x.key);if(!e||x.t>e.t)m.set(x.key,x)}}
 return[...m.values()].filter(x=>x.pid!==ROS.pid.slice(0,6)).concat(bots())}
async function initDb(){/*db*/try{if(!window.claude)return;const db=await window.claude.use('db');if(!db){dbState='none';if(S)render();return}DB=db;dbState='loading';
 const t=setTimeout(()=>{if(dbState==='loading'){dbState='slow';if(S&&S.view==='map')render()}},10000);
 DB.collection('arena').onSnapshot(s=>{clearTimeout(t);live=s.docs.filter(d=>d.exists).map(d=>d.data());dbState='live';if(S&&S.view==='map'&&S.mapTab==='arena')render()},e=>{clearTimeout(t);dbState='err';if(S&&S.view==='map')render()});
 publishMe();setInterval(publishMe,60000)}catch(e){dbState='none'}}
let pubBusy=false;
async function publishMe(){if(!DB||!canWrite||!ROS.pid||pubBusy)return;pubBusy=true;try{for(const c of Object.values(ROS.chars)){if(!c.cid)continue;const sn=snapOf(c),key=JSON.stringify({...sn,t:0});if(lastPub[c.cid]===key)continue;
  try{await DB.doc('arena/'+sid(ROS.pid+'-'+c.cid)).set(sn);lastPub[c.cid]=key}catch(e){if(e&&(e.code==='invalid_argument'||e.code==='not_granted'))canWrite=false;break}}}finally{pubBusy=false}}
async function unpublish(cid){if(DB&&canWrite)try{await DB.doc('arena/'+sid(ROS.pid+'-'+cid)).delete()}catch(e){}}
function pvpStart(key){const o=foes().find(x=>x.key===key);if(!o)return;
 if(S.adv<1&&!M('inf')){S.log=['<p>You are too tired to fight. Sleep first.</p>'];return}if(!M('inf'))S.adv--;const d=D();
 S.fight={n:o.name,sp:o.sp,lv:o.lv,hp:o.hp,max:o.hp,atk:o.pow,pvp:1,gd:o.dodge,gr:o.red/100,orate:o.r,osk:o.sk,opet:o.pet,save:[S.hp,S.mp],z:'arena',over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0,aff:[]};
 S.hp=d.hp;S.mp=d.mp;S.view='fight';autoOn=autoOn;
 S.log=[`<p>The gates open. <b>${o.name}</b>, a level ${o.lv} ${CLS[o.cls].n}${o.pet?` with ${o.pet.n} the ${PETS[o.pet.k].n}`:''}, steps out. ${o.src==='Bot'?'They crack their knuckles. Someone else\'s knuckles.':'It\'s their ghost, so it can\'t feel shame. You can.'}</p><p class="soft">Arena fights use full HP and MP, no potions, and don't touch your real health.</p>`]}
function pvpEnd(w){const f=S.fight;f.over=true;if(w)f.hp=0;[S.hp,S.mp]=f.save;const p=S.pvp||(S.pvp={r:1000,w:0,l:0});
 const ex=1/(1+10**((f.orate-p.r)/400)),dr=Math.round(32*((w?1:0)-ex));const old=rankOf(p.r);p.r=Math.max(0,p.r+dr);if(w)p.w++;else p.l++;
 let h=w?`<p class="good"><b>Victory!</b> ${pick(PVPW)}</p>`:`<p class="dmg"><b>Defeat.</b> ${pick(PVPL)}</p>`;
 h+=`<p>Arena rating ${dr>=0?'+':''}${dr} → <b>${p.r}</b> · ${rankOf(p.r)}${rankOf(p.r)!==old?` (${w?'promoted!':'demoted'})`:''}</p>`;
 if(w){const b=S.lv*15;S.btn+=b;h+=`<p>+${b} buttons.</p>`;if(S.lv>=ABYLV){S.sig=(S.sig||0)+1;h+='<p>+1 Abyss Sigil.</p>'}}
 L.push(h);S.log=S.log.concat(L);publishMe()}
function arenaH(){const p=S.pvp||{r:1000,w:0,l:0},fs=foes(),me=snapOf(S),code=encCode(me),liveN=fs.filter(x=>x.src==='Live').length;
 const st=dbState==='live'?(canWrite?`<b>Live board on.</b> Your fighters post here automatically, and ${liveN} other fighter${liveN===1?' is':'s are'} on it.`:`<b>Live board: view only.</b> You can see fighters posted there (${liveN}), but posting yours needs the owner. Share your code in the group chat instead.`)
  :dbState==='loading'?'Connecting to the live board…':dbState==='slow'?'The live board is slow to answer. Codes and bots still work.':'The live board isn\'t available here (it needs you signed in to Claude). Codes and bots still work.';
 const lb=[{name:S.name,cls:S.cls,lv:S.lv,r:p.r,me:1},...fs.filter(x=>x.src!=='Bot')].sort((a,b)=>b.r-a.r).slice(0,10);
 const card=o=>`<div class="card pad person"><div class="qg">${spr(o.sp,56)}<div><b class="hand" style="font-size:18px">${o.name}</b><div class="soft">Level ${o.lv} ${CLS[o.cls].n}</div></div></div>
  <div class="soft">${o.r} · ${rankOf(o.r)}${o.src!=='Bot'?` · ${o.w}W ${o.l}L`:''} · <span class="tag">${o.src}</span></div>
  <div class="props" style="font-size:13px;margin-top:6px"><span>${o.hp} HP</span><span>~${o.pow} dmg</span><span>${Math.round(o.dodge)}% dodge</span><span>${Math.round(o.red)}% armor</span></div>
  ${o.gear.length?`<div class="props" style="font-size:13px;margin-top:4px">${o.gear.slice(0,3).map(g=>`<span class="r-${g.r}">${g.n}</span>`).join('')}</div>`:''}${o.pet?`<div class="soft" style="margin-top:4px">Pet: ${o.pet.n} (L${o.pet.lv} ${PETS[o.pet.k].n})</div>`:''}
  <div class="actbar"><button class="btn pri sm" data-a="pvp" data-v="${o.key}" ${S.adv<1&&!M('inf')?'disabled':''}>Fight</button></div></div>`;
 const sortF=fs.slice().sort((a,b)=>Math.abs(a.r-p.r)-Math.abs(b.r-p.r));
 return`<div class="card pad arena-me"><div class="qg">${heroSpr(S.cls,64,S.eq,true)}<div><b class="hand" style="font-size:20px">${esc(S.name)}</b><div class="soft">Arena rating <b style="color:var(--ink)">${p.r}</b> · ${rankOf(p.r)} · ${p.w}W ${p.l}L</div></div></div>
 <p class="soft" style="margin:6px 0">${st}</p>
 <div class="wrapb"><button class="btn sm ${shareOpen?'pri':''}" data-a="share">Share my fighter</button><button class="btn sm ${addOpen?'pri':''}" data-a="addcodeopen">Add a friend's code</button></div>
 ${shareOpen?`<div class="codebox"><p class="soft" style="margin:8px 0 4px">Paste this code in your group chat. Anyone who adds it can fight your ghost. Share a fresh code after you level up or change gear.</p><textarea id="mycode" readonly rows="3">${code}</textarea><button class="btn sm pri" data-a="copycode">Copy code</button></div>`:''}
 ${addOpen?`<div class="codebox"><p class="soft" style="margin:8px 0 4px">Paste a friend's fighter code. ${isMod?'Because you own the game, it also goes on the live board for everyone.':''}</p><textarea id="addcode" rows="3" placeholder="SMP2.…"></textarea><button class="btn sm pri" data-a="addcode">Add fighter</button></div>`:''}
 ${arenaMsg?`<p class="good" style="margin:8px 0 0">${arenaMsg}</p>`:''}</div>
 <h3 class="sh" style="margin-top:16px">Opponents</h3><p class="soft" style="margin:-4px 0 10px">Each fight costs 1 adventure. You fight their ghost: their real HP, damage, crit, dodge, armor, best skill and pet. Wins and losses move your rating.</p>
 <div class="people">${sortF.map(card).join('')}</div>
 <div class="actbar" style="margin-top:16px"><button class="btn" data-a="lbgo" data-v="r">See the leaderboards</button></div>`}

// ---------- leaderboards ----------
const LB=[['r','Arena rating',o=>o.r,1,o=>`${o.r} · ${rankOf(o.r)}`],['lv','Level',o=>o.lv*100+o.an,1,o=>`Level ${o.lv}`],['an','Ascensions',o=>o.an,1,o=>`${o.an} ascension${o.an===1?'':'s'}`],['ad','Fastest ascension',o=>o.ad,0,o=>`${o.ad} day${o.ad===1?'':'s'}`],['ab','Abyss depth',o=>o.ab,1,o=>`Tier ${o.ab}`],['pl','Strongest pet',o=>o.pl,1,o=>`Pet level ${o.pl}`],['ch','Story',o=>o.ch,1,o=>o.ch>=8?'Finished':`Chapter ${o.ch+1}`]];
function lbRows(){const m=new Map();for(const c of Object.values(ROS.chars)){if(!c.cid)continue;const x=normSnap(snapOf(c),'You');if(x){x.mine=1;x.name=String(c.name);m.set(x.key,x)}}
 for(const x of foes())if(x.src!=='Bot'&&!m.has(x.key))m.set(x.key,x);return[...m.values()]}
function lbH(){const k=S.lbTab||'r',def=LB.find(x=>x[0]===k)||LB[0],rows=lbRows().filter(o=>def[0]!=='ad'||o.ad>0).sort((a,b)=>def[3]?def[2](b)-def[2](a):def[2](a)-def[2](b)),others=rows.filter(o=>!o.mine).length;
 const med=i=>i===0?'<span class="med g">1</span>':i===1?'<span class="med s">2</span>':i===2?'<span class="med b">3</span>':`<span class="med">${i+1}</span>`;
 return`<div class="ph"><h1>Leaderboards</h1><span class="soft">${others} other player${others===1?'':'s'} known</span></div>
 <div class="tools"><div class="chipsrow">${LB.map(x=>`<button data-a="tab" data-v="lbTab:${x[0]}" aria-pressed="${x[0]===def[0]}">${x[1]}</button>`).join('')}</div></div>
 ${rows.length?`<div class="card pad"><table class="dt lb">${rows.slice(0,50).map((o,i)=>`<tr class="${o.mine?'mine':''}"><td>${med(i)}${spr(o.cls,30)}<span><b>${o.mine?esc(o.name):o.name}</b>${o.mine?' <span class="tag hot">You</span>':''}<span class="soft">L${o.lv} ${CLS[o.cls].n}${o.an?` · ascended ${o.an}×`:''}</span></span></td><td>${def[4](o)}</td></tr>`).join('')}</table></div>`:'<div class="card empty">Nobody on this board yet.</div>'}
 <p class="soft" style="margin-top:12px">Boards include all your characters and every player in your arena. Friends show up from the live board, or when you add their fighter code in Map → Arena. Their numbers update when they share a new code or their fighter is reposted.</p>`}
// ---------- live chat + town crier ----------
let ROOM=null,roomState='off',feed=[],seen=new Set(),unread=0,myMsgs=[],msgN=0,lastPres='',lastSend=0,crier=null,crierEdit=false;
const clean=(x,m)=>String(x==null?'':x).replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁠-⁯]/g,'').slice(0,m);
function zoneLabel(){if(!S)return'';const f=S.fight;switch(S.view){case'fight':return f&&f.pvp?'Dueling in the Arena':f&&f.dun&&S.dun?(S.dun.id==='abyss'?`In the Abyss, tier ${S.dun.tier}`:`In ${DUN.find(x=>x.id===S.dun.id).n}`):`Fighting in ${zoneName(f&&f.z)||'the wilds'}`;
 case'nc':return`Exploring ${zoneName(S.nc&&S.nc.z)}`;case'shop':return'Haggling with Gerald';case'bag':return'Sorting their bag';case'hero':return'Admiring themselves';case'skills':return'Studying skills';case'story':case'talk':return'Talking to locals';case'chat':return'In the chat';default:return'Wandering the Shire'}}
function setPresence(){if(!ROOM||!S||creating)return;const o={u:{n:String(S.name).slice(0,24),lv:S.lv,cls:S.cls,z:zoneLabel(),r:(S.pvp||{}).r||1000},m:myMsgs};const k=JSON.stringify(o);if(k===lastPres)return;lastPres=k;ROOM.presence(o).catch(()=>{})}
function addFeed(e){if(seen.has(e.k))return false;seen.add(e.k);feed.push(e);feed.sort((a,b)=>a.t-b.t);if(feed.length>120)feed=feed.slice(-120);ROS.chat=feed.slice(-60);return true}
async function initRoom(){try{if(!window.claude)return;const r=await window.claude.use('room');if(!r){roomState='none';if(S&&S.view==='chat')render();return}ROOM=r;roomState='on';
 if(window.SUPA){window.SUPA.chatInit((r,hist)=>{const me=r.user_id===window.SUPA.uid,ok=addFeed({k:'db:'+r.id,n:clean(r.name,24).trim()||'Someone',cls:CLS[r.cls]?r.cls:'spoon',lv:Math.max(1,Math.min(999,+r.lv||1)),x:clean(r.msg,140),t:Date.parse(r.created_at)||Date.now(),me});if(ok&&!hist&&!me&&S&&S.view!=='chat')unread++;if(ok&&S&&(S.view==='chat'||(!hist&&!me)))render()})}
 else for(const e of ROS.chat||[]){seen.add(e.k);feed.push(e)}
 r.onPeers(ch=>{let n=0;for(const p of ch.peers){if(p.kind!=='viewer'||(p.isMe&&p.sameTab))continue;const pr=p.presence||{},u=pr.u&&typeof pr.u==='object'?pr.u:{},m=Array.isArray(pr.m)?pr.m.slice(-8):[];
   for(const x of m){if(!x||typeof x!=='object')continue;const t=+x.t;if(!t||Date.now()-t>36e5)continue;const txt=clean(x.x,140).trim();if(!txt)continue;
    if(addFeed({k:p.peer+':'+clean(x.i,12),n:clean(u.n,24).trim()||'Someone',cls:CLS[u.cls]?u.cls:'spoon',lv:Math.max(1,Math.min(999,Math.round(+u.lv||1))),x:txt,t:Math.min(t,Date.now()),me:p.isMe,g:!!p.guest})&&!p.isMe)n++}}
  if(n&&S&&S.view!=='chat')unread+=n;if(S&&(S.view==='chat'||n))render()},e=>{roomState='none';if(S&&S.view==='chat')render()});
 r.onConnection(c=>{if(S&&S.view==='chat')render()},()=>{});setPresence()}catch(e){roomState='none'}}
function sendChat(){const el=document.getElementById('chatin');if(!el||!ROOM)return;const x=clean(el.value,140).trim();if(!x)return;const now=Date.now();if(now-lastSend<1500){toast('<p>Slow down, Dirgemonger. One message every couple of seconds.</p>');return}lastSend=now;
 if(window.SUPA){window.SUPA.chatSend({name:S.name,cls:S.cls,lv:S.lv,msg:x}).catch(()=>toast('<p>That message didn\'t send. Try again.</p>'));el.value='';return}
 const id=(++msgN).toString(36)+now.toString(36).slice(-4);myMsgs=[...myMsgs,{i:id,t:now,x}].slice(-6);addFeed({k:'me:'+id,n:String(S.name).slice(0,24),cls:S.cls,lv:S.lv,x,t:now,me:true});el.value='';lastPres='';setPresence()}
function onlinePeers(){if(!ROOM)return[];const m=new Map();for(const p of ROOM.peers()){if(p.kind!=='viewer')continue;const u=p.presence&&p.presence.u||{};if(!u.n&&!p.isMe)continue;const key=p.by||p.peer;if(p.isMe&&!p.sameTab)continue;
 m.set(key,{me:p.isMe,n:p.isMe?String(S.name):clean(u.n,24).trim()||'Someone',cls:CLS[u.cls]?u.cls:'spoon',lv:Math.max(1,Math.round(+u.lv||1)),z:clean(u.z,60),r:Math.round(+u.r||1000),g:!!p.guest,idle:Date.now()-p.updatedAt>3e5})}return[...m.values()].sort((a,b)=>b.me-a.me||b.lv-a.lv)}
function crierH(){const can=isMod&&DB&&canWrite;return`<div class="card pad crier"><div class="ph" style="margin:0 0 6px"><h3>The Town Crier</h3>${can?`<button class="btn sm" data-a="crieredit">${crierEdit?'Cancel':'Post news'}</button>`:''}</div>
 ${crierEdit&&can?`<textarea id="crierin" rows="3" maxlength="400" placeholder="Hear ye, hear ye…">${esc(crier&&crier.msg||'')}</textarea><div class="actbar"><button class="btn pri sm" data-a="crierpost">Post to everyone</button></div>`
 :crier&&crier.msg?`<p style="margin:0;white-space:pre-wrap">${esc(clean(crier.msg,400))}</p><p class="soft" style="margin:6px 0 0">Posted ${ago(crier.t)}</p>`:`<p class="soft" style="margin:0">${DB?'No news. The crier is asleep in a ditch.':'The Town Crier needs you signed in to Claude.'}</p>`}</div>`}
const ago=t=>{const s=Math.max(0,(Date.now()-(+t||0))/1000);return s<60?'just now':s<3600?Math.floor(s/60)+'m ago':s<86400?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'};
const hm=t=>{const d=new Date(+t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
function chatH(){unread=0;const on=onlinePeers(),conn=ROOM&&roomState==='on'&&ROOM.connected();
 return`<div class="ph"><h1>Chat</h1><span class="soft">${conn?`${on.length} adventurer${on.length===1?'':'s'} online`:''}</span></div>${crierH()}
 ${!ROOM?`<div class="card pad" style="margin-top:12px"><b>Live chat isn't available on this link.</b><p class="soft" style="margin:6px 0 0">Live chat only reaches people the game's owner has invited by email (any access level works, including Viewer). Ask them for an invite, then open the game from the invite link while signed in to Claude.</p></div>`:`
 <div class="chatgrid"><div class="card pad"><h3 style="margin-bottom:8px">Adventurers online</h3>${on.length?on.map(o=>`<div class="onl ${o.idle?'idle':''}">${spr(o.cls,36)}<div><b>${esc(o.n)}${o.me?' (you)':''}</b><div class="soft">L${o.lv} ${CLS[o.cls].n} · ${esc(o.z||'Somewhere')}</div></div></div>`).join(''):'<p class="soft">Connecting…</p>'}
 <p class="soft" style="margin:10px 0 0">Only people with the game open right now show up here.</p></div>
 <div class="card pad chatbox"><div class="feed" id="feed">${feed.length?feed.map(e=>`<div class="msg ${e.me?'me':''}"><div class="mh"><b>${esc(e.n)}</b> <span class="soft">L${e.lv} · ${hm(e.t)}</span></div><div class="mx">${esc(e.x)}</div></div>`).join(''):'<p class="soft">No messages yet. Say something rude about geese.</p>'}</div>
 <div class="chatin"><input id="chatin" type="text" maxlength="140" placeholder="${conn?'Say something…':'Reconnecting…'}" autocomplete="off" ${conn?'':'disabled'} aria-label="Chat message"><button class="btn pri" data-a="chatsend" ${conn?'':'disabled'}>Send</button></div>
 <p class="soft" style="margin:6px 0 0">${window.SUPA?'Everyone signed in sees the chat, including the last 60 messages.':'Messages reach whoever is online now. Nothing is saved on a server; your device keeps the last 60.'}</p></div></div>`}`}
function initCrier(){if(!DB)return;try{DB.doc('crier/board').onSnapshot(s=>{crier=s.exists?s.data():null;if(S&&S.view==='chat')render()},()=>{})}catch(e){}}
// ---------- level cap + ascension ----------
const LVCAP=35;
const HC={
 hardcore:['Hardcore','You can\'t take anything out of the shared stash, and Gerald won\'t sell to you. Start with nothing.',12],
 nopot:['Soupless','No potions. Not one sip. Not even the mystery chunk.',10],
 naked:['Naked and Afraid','You can\'t wear a hat or body armor. Weapons and trinkets only. Mind the breeze.',10],
 petless:['Lonely Road','Your pets stay home, judging you through the window.',6],
 glass:['Glass Cannon','Half the max HP, but 25% more damage. Very fragile. Very loud.',8],
 oneskill:['One Trick Pony','You may learn only one active skill this run. Passives are fine.',8]
};
const PERKS={
 xp:['Muscle Memory','+3% XP per rank. Your body remembers dying. Often.',10,6],
 btn:['Silver Spoon','Start each run with +300 buttons per rank.',5,4],
 adv:['Night Owl','+4% buttons found per rank. You never sleep; you just count money.',5,8],
 hp:['Thick Skull','+3% max HP per rank.',10,5],
 mf:['Grave Robber','+6% magic find per rank.',10,5],
 bag:['Deep Pockets','+10 bag slots per rank.',5,4],
 all:['Reincarnated Bones','+1 to all stats per rank.',10,3],
 crit:['Sharp Eye','+1% crit chance per rank.',10,3],
 dodge:['Slippery','+1% dodge per rank.',10,3],
 regen:['Leftover Soul','+1 HP regenerated each round per rank.',5,4],
 gold:['Pickpocket\'s Instinct','+5% buttons found per rank.',10,2],
 pet:['Pet Whisperer','+5% pet XP per rank. Pets level faster.',5,3]
};
const PERMCOST=15;
const hc=k=>!!(S&&S.asc&&S.asc.run&&(S.asc.run.hc||[]).includes(k));
const perk=k=>(S&&S.asc&&S.asc.perks&&S.asc.perks[k])||0;
const maxAdv=()=>MAXADV+perk('adv')*2;
const perkCost=(k,r)=>PERKS[k][3]*(r+1);
function ascInit(s){s.asc=s.asc||{n:0,acc:0,perks:{},perm:[],run:{hc:[],start:s.day||1},hist:[]};s.asc.perks=s.asc.perks||{};s.asc.perm=s.asc.perm||[];s.asc.run=s.asc.run||{hc:[],start:s.day||1};s.asc.hist=s.asc.hist||[];return s}
const echo=()=>Math.min(25,(S&&S.asc&&S.asc.n)||0);
function ascMods(add){if(!S||!S.asc)return;const p=S.asc.perks,e=echo();if(e)add({all:e,dmgP:e*2,hpP:e*2});if(p.hp)add({hpP:p.hp*3});if(p.mf)add({mf:p.mf*6});if(p.all)add({all:p.all});if(p.crit)add({crit:p.crit});if(p.dodge)add({dodge:p.dodge});if(p.regen)add({hpr:p.regen});if(p.gold)add({gf:p.gold*5});if(hc('glass'))add({hpP:-50,dmgP:25});
 for(const x of S.asc.perm){const s=(SK[x.c]||[]).find(k=>k.id===x.id);if(s&&s.t==='p'&&!(x.c===S.cls&&rk(s.id))){const o=s.mod(5);for(const k in o)o[k]=Math.round(o[k]);add(o)}}}
function ascReward(){const r=S.asc.run,days=Math.max(1,Math.ceil((Date.now()-(r.t0||Date.now()))/864e5)),hcB=(r.hc||[]).reduce((t,k)=>t+(HC[k]?HC[k][2]:0),0),speed=Math.max(0,25-days),story=Math.min(10,(S.story&&S.story.mq.ch)||0);return{base:20,hcB,speed,story,days,total:20+hcB+speed+story}}
let ascPick={cls:null,hc:[]},ascConfirm=false;
function doAscend(){if(S.lv<LVCAP&&!isMod)return;const rw=ascReward(),old=S.cls,cls=ascPick.cls||S.cls;
 for(const k in S.eq)if(S.eq[k]){ROS.stash.push(S.eq[k]);S.eq[k]=null}ROS.stash.push(...S.bag);S.bag=[];
 S.asc.n++;S.asc.acc+=rw.total;S.asc.hist.unshift({n:S.asc.n,cls:old,days:rw.days,hc:S.asc.run.hc,acc:rw.total,day:S.day});S.asc.hist=S.asc.hist.slice(0,20);
 const keep={pets:S.pets,pet:S.pet,sig:S.sig,pvp:S.pvp,asc:S.asc,cid:S.cid,name:S.name,day:S.day,mod:S.mod,abyssBest:S.abyssBest,gems:S.gems,scrap:S.scrap,thim:S.thim,rites:S.rites,found:S.found,home:S.home,mail:S.mail,keys:{},curator:S.curator};
 fresh(S.name,cls);Object.assign(S,keep);S.asc.run={hc:[...ascPick.hc],start:S.day,t0:Date.now()};S.btn+=perk('btn')*300;if(hc('hardcore'))S.cons={};S.adv=maxAdv();migrate(S);const d=D();S.hp=d.hp;S.mp=d.mp;
 S.view='map';ascPick={cls:null,hc:[]};ascConfirm=false;
 S.log=[`<p class="r-unique"><b>You have ascended!</b> Ascension #${S.asc.n}. +${rw.total} Accolades.</p><p>The Reincarnation Clerk stamps your new body. "Some assembly required."</p>`]}
function ascBanner(){if(!S||S.lv<LVCAP)return'';return`<div class="notice"><span><b>Level ${LVCAP}: the cap.</b> You can ascend: start over stronger, earn Accolades, and pick a harder path for bigger rewards.</span><button class="btn sm pri" data-a="view" data-v="asc">Ascension</button></div>`}
function ascH(){ascInit(S);const A=S.asc,tab=S.ascTab||'ascend',rw=ascReward(),can=S.lv>=LVCAP||isMod;
 const seg=`<div class="seg"><button data-a="tab" data-v="ascTab:ascend" aria-pressed="${tab==='ascend'}">Ascend</button><button data-a="tab" data-v="ascTab:perks" aria-pressed="${tab==='perks'}">Accolades</button><button data-a="tab" data-v="ascTab:hist" aria-pressed="${tab==='hist'}">History</button></div>`;
 let body;
 if(tab==='ascend'){const pc=ascPick.cls||S.cls,bonus=ascPick.hc.reduce((t,k)=>t+HC[k][2],0);
  body=`<div class="card pad"><div class="qg">${spr('gerald',56)}<div><b class="hand" style="font-size:19px">The Reincarnation Clerk</b><div class="soft">Gerald's other cousin. Wears a visor made of bone.</div></div></div>
  <p>"Ah. Level ${LVCAP}. You've peaked. Let's put you in a new body and see if you peak harder."</p>
  <p class="soft" style="margin:0">Ascending resets your level, stats, skills, buttons, story, dungeons, key and boss progress. Your equipped gear and bag move to the shared stash. You keep your pets, Abyss Sigils, arena rating, Accolades, perks and permanent skills. Every ascension also adds a permanent Echo: +1 all stats, +2% damage and +2% max HP.</p></div>
  <div class="card pad" style="margin-top:12px"><h3>This run so far</h3><table class="dt"><tr><td>Days this run</td><td>${rw.days}</td></tr><tr><td>Base reward</td><td>${rw.base}</td></tr><tr><td>Speed bonus (faster runs earn more)</td><td>${rw.speed}</td></tr><tr><td>Story chapters finished</td><td>${rw.story}</td></tr><tr><td>Handicaps taken this run</td><td>${rw.hcB}</td></tr><tr><td><b>Accolades if you ascend now</b></td><td><b>${rw.total}</b></td></tr></table>
  ${(A.run.hc||[]).length?`<p class="soft" style="margin:8px 0 0">Current handicaps: ${A.run.hc.map(k=>HC[k][0]).join(', ')}</p>`:''}</div>
  ${can?`<div class="card pad" style="margin-top:12px"><h3>Your next life</h3><p class="soft" style="margin:4px 0 8px">Pick a class. You can switch classes every ascension.</p><div class="classes">${Object.entries(CLS).map(([k,c])=>`<button class="cls" data-a="ascls" data-v="${k}" aria-pressed="${k===pc}">${spr(k,64)}<b>${c.n}</b></button>`).join('')}</div>
  <h3 style="margin-top:16px">Handicaps for the next run</h3><p class="soft" style="margin:4px 0 8px">Optional, and they stack. Each one makes the run harder and pays bonus Accolades when you finish it.</p>
  ${Object.entries(HC).map(([k,h])=>`<div class="sw"><div><b>${h[0]}</b> <span class="tag">+${h[2]}</span><div class="soft">${h[1]}</div></div><button class="tog" data-a="aschc" data-v="${k}" aria-pressed="${ascPick.hc.includes(k)}" aria-label="${h[0]}"></button></div>`).join('')}
  <div class="actbar"><button class="btn ${ascConfirm?'danger':'pri'}" data-a="ascend">${ascConfirm?`Tap again to ascend as a ${CLS[pc].n}${bonus?` (+${bonus} handicap bonus next time)`:''}`:'Ascend'}</button>${ascConfirm?'<button class="btn" data-a="ascno">Not yet</button>':''}</div></div>`
  :`<div class="card pad" style="margin-top:12px"><span class="lock">${ic('lock')}Reach level ${LVCAP} to ascend. You are level ${S.lv}.</span></div>`}`}
 else if(tab==='perks'){const learned=Object.entries(SK).flatMap(([c,l])=>l.filter(s=>s.t==='p').map(s=>({c,s})));
  body=`<div class="card pad" style="margin-bottom:12px"><b>${A.acc} Accolades</b> <span class="soft">· ${A.n} ascension${A.n===1?'':'s'}</span><p style="margin:8px 0 0"><b>Echoes of past lives</b> <span class="soft">(automatic, +1 per ascension, up to 25)</span><br><span class="r-magic">${echo()?`+${echo()} to all stats, +${echo()*2}% damage, +${echo()*2}% max HP`:'Nothing yet. Ascend once to start stacking.'}</span></p></div>
  <h3 class="sh">Permanent perks</h3><div class="list">${Object.entries(PERKS).map(([k,p])=>{const r=perk(k),c=perkCost(k,r);return`<div class="it"><div class="ith"><div class="itb" style="flex:1"><span><b>${p[0]}</b> <div class="soft">Rank ${r} of ${p[2]}. ${p[1]}</div></span></div><button class="btn sm pri" data-a="perk" data-v="${k}" ${r>=p[2]||A.acc<c?'disabled':''}>${r>=p[2]?'Max':`${c} Acc.`}</button></div></div>`}).join('')}</div>
  <h3 class="sh" style="margin-top:16px">Permanent skills</h3><p class="soft" style="margin:-4px 0 10px">Make any passive skill you've played permanent, for ${PERMCOST} Accolades. It works on every future class, at rank 5. Only passives from classes you've played or are playing now.</p>
  <div class="list">${learned.filter(x=>x.c===S.cls||A.hist.some(h=>h.cls===x.c)||A.perm.some(p=>p.c===x.c&&p.id===x.s.id)).map(({c,s})=>{const own=A.perm.some(p=>p.c===c&&p.id===s.id);return`<div class="it"><div class="ith"><div class="itb" style="flex:1"><span><b>${s.n}</b> <div class="soft">${CLS[c].n}. ${rnd(s.d(5))}</div></span></div>${own?'<span class="tag hot">Permanent</span>':`<button class="btn sm" data-a="perm" data-v="${c}:${s.id}" ${A.acc<PERMCOST?'disabled':''}>${PERMCOST} Acc.</button>`}</div></div>`}).join('')}</div>`}
 else body=A.hist.length?`<div class="card pad"><table class="dt">${A.hist.map(h=>`<tr><td><b>#${h.n}</b> ${CLS[h.cls]?CLS[h.cls].n:''}<div class="soft">${h.days} day${h.days===1?'':'s'}${(h.hc||[]).length?' · '+h.hc.map(k=>HC[k]?HC[k][0]:k).join(', '):''}</div></td><td>+${h.acc}</td></tr>`).join('')}</table></div>`:'<div class="card empty">No ascensions yet. Reach level 35 first.</div>';
 return`<div class="ph"><h1>Ascension</h1>${seg}</div>${body}`}
// ---------- what's new ----------
const NEWS=[
 {v:42,d:'Dec 5',t:'Audit fixes',i:['Magic find now really boosts Legendary and Set drops. At 300% magic find you get about 2.4× as many Legendaries and Sets as with none (it used to be almost no difference).','No monster can take more than 60% of your max HP in a single round any more, so bosses on Nightmare and Hell can no longer kill you from full health before you can react.','The Hero screen now shows how much your armor really blocks against monsters your level. It used to show the number for PvP, which was much higher.','Fixed: wearing two copies of the same set ring counted as two set pieces.']},
 {v:41,d:'Dec 5',t:'The Magpie Hoard',i:['New in the Underneath: the Magpie Hoard (level 24+), where the magpies keep everything shiny the Shire ever lost. Monsters here drop items more often (50%), and three quarters of the loot is rings, necklaces and earrings.','Two areas: the Magpie Nests, and the Glitter Pile (harder, +80% magic find, monsters around level 30–34 that can drop the endgame Legendary jewelry).','New jewelry set found only here: The Magpie\'s Finery (necklace, earring and two rings), with magic find, crit and damage bonuses. Plus three new Legendaries only found here: The Magpie King\'s Monocle, Ring of Someone Else\'s Wedding, and the Choker of Every Lost Button.']},
 {v:40,d:'Dec 5',t:'Auto-delve',i:['Dungeons now have Auto ×5, ×10 and Until stopped. Pick a difficulty and your hero clears room after room, boss included, then starts the next run.','The Abyss has Auto ×5 and Until stopped for the tier you pick, plus Push deeper: each clear takes you one tier further down until something stops you.','Between rooms your hero drinks a potion if HP drops below 45%, and tops up before starting a new run, since HP does not refill inside a dungeon. Runs stop if you are defeated, run out of potions, or your bag and Lost & Found are both full.']},
 {v:39,d:'Dec 5',t:'Behind the scenes',i:['The Shire now keeps a record of what drops and where, so the loot can be tuned (and magic find checked) using real numbers.']},
 {v:38,d:'Dec 4',t:'Set viewer',i:['Tap View full set on any set item to open the whole set: a picture and stats for every piece, which ones you are wearing or carrying, where the set drops, and each bonus tier with how many more pieces you need.']},
 {v:37,d:'Dec 4',t:'See your set bonuses',i:['Open any set item (including Raid gear) to see the whole set: every piece, which ones you are wearing (✓) or carrying, how many you need, and every bonus, with the active ones lit up.']},
 {v:36,d:'Dec 4',t:'Bigger bags, better bulk',i:['Your bag now holds 100 items (up from 40), plus any extra space from perks and gear.','Bulk sell and bulk salvage now have a checkbox for every rarity, from Common to Raid, with a count of how many of each you are carrying. Tick the ones you want gone. Keep upgrades still protects anything better than what you are wearing, and you are warned before selling Set, Legendary, Ultra Rare or Raid items.']},
 {v:35,d:'Dec 4',t:'Auto-adventure fix',i:['Fixed: Auto ×5, ×10 and Until stopped did nothing when your bag was full. They now keep going and new loot goes to Lost & Found (up to 100 items). They only stop when both are full.','When auto-adventure stops early (defeated, out of potions, everything full), a message now pops up telling you why.']},
 {v:34,d:'Dec 4',t:'The monsters are learning',i:['Monsters now learn from how the whole Shire fights them. If players beat a monster too easily, it evolves (up to ★★★): it learns to resist your favourite kind of attack (and becomes weak to another), and picks up tricks. If it starts winning too often, it backs off.','Evolved monsters use tricks: drinking potions, throwing sticky buns (you deal less damage), pocket sand (you might miss), smoke bombs, pot-lid shields, parry stances, rusty shivs (bleeding), munching your MP, slapping a potion out of your hand (you get it back), and flying into a rage. Every trick is announced a round ahead. Stun the monster to cancel it.','Monsters learn mid-fight too: use the same kind of attack three times in a row and it gets used to it. Mix it up! Move sets reshuffle every week.','Fair play: brand-new heroes and easy fights well below your level are never affected, and if a zone beats you twice in a row, its monsters hold back until you win.']},
 {v:33,d:'Dec 4',t:'Monsters are 1.5x tougher',i:['Every monster in the Shire now has 1.5x health and hits 1.5x harder: zones, zone bosses, dungeons, the Abyss, the mob, Ultra Rare strangers and Grumblesnatch. Raid bosses hit 1.5x harder, but their shared health bar is unchanged.','Bring potions, upgrade your gear, and maybe do not fight the goats while Beaten Up.']},
 {v:32,d:'Dec 4',t:'Painted world',i:['Maps and fight scenes now look hand-painted: canvas and brush texture, softly irregular edges, and terrain lit from one side so it has relief.','Ground is full of painted detail: grass, wildflowers, pebbles, and ripples on the water. Skies have soft painted clouds, and sunbeams on the outdoor maps.','Characters and monsters are lit from above with a soft highlight and a subtle texture, so they look like painted figures standing in the scene.']},
 {v:31,d:'Dec 4',t:'Lighting, shading and painted gear',i:['Every character, monster, landmark and tree is now shaded with light and shadow, so they look rounded instead of flat.','Maps and fight scenes have atmosphere: glowing suns, moons and lamps, soft haze, a film-grain texture, darkened edges and smoother skies.','All gear has painted icons that match the item: ladles, baguettes, colanders, traffic cones, chainmail, grimoires, lanterns, rubber ducks and more. Each sits on a tile coloured by rarity, and Legendary, Set, Ultra Rare and Raid items glow. They show in your bag, on the gear screen, in the shops, the forge and the flea market.']},
 {v:30,d:'Dec 4',t:'Characters in full colour',i:['Every character and monster has been repainted: bold outlines, coloured bodies and their own colour schemes. Villagers now wear clothes and have faces.','The raid bosses and the dragon are newly hand-painted: a giant made of filed complaints, a furious soup pot with a cow leg sticking out, a visor-wearing sea serpent holding a red pen, and a proper winged dragon.','Fighters now stand in the scene with a shadow, instead of sitting in dark circles, and they breathe a little while they wait.']},
 {v:29,d:'Dec 4',t:'A fully illustrated Shire',i:['Every region map is now hand-illustrated with its own terrain: the cave ceiling and sludge river of the Underneath, the patchwork Fields, the dense Murkwood, snowy Mountains, the Coast and its sea, the Isle, and the sun-baked Badlands.','All 44 places have their own animated landmark: flickering pumpkins, a sewer pipe with eyes in it, the mob waving torches and pitchforks, a sweeping lighthouse beam, a smoking volcano, a swirling Abyss, blinking eyes in the Very Deep Dark, and more.','The Kingdom map shows each region as a window onto its own map. Place cards have a picture of each place, and fighting in a zone now shows its landmark looming behind you.']},
 {v:28,d:'Dec 4',t:'World Raid and a clearer map',i:['New: the World Raid (level 15+). One giant boss shares a single health bar across every player in the Shire. You get 3 attempts a day, 8 rounds each. You can\'t run, but you can\'t lose buttons either. Find it at the top of the map.','Three raid bosses rotate: the Grumbling Colossus, Big Soup the Colossal Stockpot, and the Tax Leviathan. Each has its own every-third-round trick.','When a boss falls, everyone who hit it gets new Raid-rarity gear: a piece of the 6-piece Colossal Regalia set, plus buttons and sigils. The top 3 are guaranteed a raid weapon for their class, and everyone else has a 20% chance. Raid gear scales to your level.','The map has been redesigned. A Where to next panel shows your story, quests and good areas for your level. Regions and places show level ranges and are coloured by how hard they are for you. Every place gets a short description and tags.']},
 {v:27,d:'Dec 4',t:'Beefier dungeons',i:['Dungeon monsters now have about 2× HP, scaled to your gear: a typically geared hero gets 2×, under-geared heroes as low as 1.5×, heavily geared heroes up to 3×. Upgrades still pay off.','The multiplier locks in when you enter a dungeon and shows in the fight screen. The Abyss is unchanged.']},
 {v:26,d:'Dec 4',t:'The Big Fix: bugs, balance and a lot of new stuff',i:[
'Fixed: items from some events broke your buttons forever (and existing broken saves are repaired). Sleep can no longer be used mid-fight or mid-dungeon. Rare items no longer need a level above 35.',
'Daily things (zone bosses, Grumblesnatch, bounties) now reset on the real-world day, not when you sleep. Unclaimed finished bounties pay out automatically. Stat gains from random events are capped at 6 per day.',
'New Lost & Found in the Bag: loot and quest rewards that arrive while your bag is full are kept for you, up to 100 items.',
'Bosses can no longer be run from or chance-stunned. Fleeing a dungeon now ends the run. Ascension keeps your gems, scrap, thimbles, display case and home.',
'Rebalance: monsters scale harder with level, armor matters less against high-level foes, potions heal a percentage of max HP, everyone gets a little HP and MP regen, and big stat stacks are capped. Leveling to 35 now takes a good while longer.',
'Phones: bigger buttons, Items opens as a bottom sheet, messages appear at the top and can be tapped away, "Equip ▲" buttons right in the fight log, and ▲ upgrade markers in the Bag and Shop.',
'New: a level-11 story chapter (The Baron\'s Minotaur) and an epilogue (The Answer), a class-only side quest for every class, class starting weapons, gear and Legendaries up to level 35, two new homes, Abyss milestone rewards, two new sigil crafts (reroll one property, add a socket), a Curator reward for completing the display case, daily login streaks, a "Jump back in" row on the map, and a Skip button for long conversations.']},
 {v:25,d:'Dec 4',t:'Bulk selling for hoarders',i:['Bag and Forge: sell or salvage in bulk up to any rarity: Common and Magic, Rare and below, Set and below, or everything including Legendaries.','"Keep upgrades" (on by default) never sells anything that would raise your Gear Power. Ultra Rares are never bulk-sold.','You always get a confirmation showing how many items and what you\'ll get before anything goes.']},
 {v:24,d:'Dec 4',t:'Adventure forever',i:['Adventures are now unlimited for everyone. No more 30-a-day limit.','Sleep still starts a new day: full HP and MP, a fresh shop, new bounties, and daily bosses come back.','Auto-adventure\'s "Until tired" is now "Until stopped". It keeps going until you stop it, your bag fills up, or things get dangerous.']},
 {v:23,d:'Dec 4',t:'The Kingdom gets bigger. Much bigger.',i:['The map is now a Kingdom of 8 regions. Tap a region to open its own map: Pumpernickel Village, the Suspicious Fields, the Murkwood, the Lumpy Mountains, the Soggy Coast, the Isle of Feuds, the Underneath and the Grim Badlands.','31 new zones, for 44 places and over 100 areas in total. Every region has its own scenery, monsters and odd little events.','Complexes unlock like puzzles: Gravy Manor\'s rooms each hide the key to the next, the Moth Hole goes deeper the more you fight, and the Lost Village of Brunch needs four relics before its Ziggurat opens.','18 new zone bosses, once per day each, with guaranteed loot and a shot at Legendaries.','The Isle of Feuds needs a ferry ticket. Try the beach, or the lighthouse.']},
 {v:22,d:'Dec 4',t:'The mob, the Stranger and your trousers',i:['Six new gear slots: Off-hand, Pants, Necklace, Earrings and two Rings. Old characters keep all their gear and simply gain the empty slots.','New zone: Gutterborough. Fight whole mobs at once, raise the Unrest, unlock new streets and face Big Marge in the Grievance Hall. Spend Grievance Tokens at the Black-Market Barrel.','Ultra Rares: about 1 in 600 fights, a Suspiciously Well-Dressed Stranger appears instead of a monster. He leaves after 5 rounds. Beat him first.','Mr. Knickknack\'s Emporium (in the village) trades only in Mr. Knickknacks, for exclusive curios. There is a Curio of the Month. There is a display case.','Three new main story chapters and 14 new side quests, plus a new local, Agnes Picket.','You can change your name: tap Rename on your hero card, or visit the Deed Poll Office in Town Hall.']},
 {v:21,d:'Dec 3',t:'Dress for the funeral you want',i:['Hero → Gear is now a proper gear screen: your hero in the middle, your four slots around them, your inventory below.','Every bag item shows how much it would raise or lower your Gear Power.','New button: Auto-equip strongest. It puts on the best item for each slot. It has no taste, only math.']},
 {v:20,d:'Dec 3',t:'Grimmer, prettier, deadlier',i:['The classes have new names: Ladle Reaper, Tax Warlock, Dirgemonger, Grave Gourmet, Honkromancer and Death Waltzer. Your heroes keep everything.','Every hero has been redrawn with more detail: hoods, glowing eyes, haunted ledgers, a lute, a cleaver, a goose skull staff and one very dramatic ribbon.','Your gear now shows on your hero: Legendaries give a golden aura with rising embers, a full set adds orbiting runes, and +4 and higher weapons glow (+7 burns, +10 crackles).','Equipping a Legendary, a set piece or enhanced gear gets a little celebration.','Lots of new jokes. Most of them are about death. Some are about geese. A few are about both.']},
 {v:19,d:'Dec 3',t:'Gear enhancement',i:['Dennis\'s Grim Forge is open in the village Market Square.','Enhance any weapon or armor from +1 up to +10. Each level adds 10% base damage or armor and 4% to its properties.','Up to +3 always works. After that the odds drop, and when trying for +7 or higher a failure knocks it down a level, unless you pay an Abyss Sigil for an Anvil Blessing.','Enhancing costs Grim Scrap and buttons. Get scrap by salvaging gear you don\'t need (in the bag or at the forge), or buy it from Dennis.','+7 and higher items glow.']},
 {v:18,d:'Dec 3',t:'Gems and sockets',i:['Gear now rolls with sockets: better rarity, more sockets (up to 3).','Monsters drop gems: Ruby, Sapphire, Emerald, Topaz, Amethyst and Tooth, in five sizes from Chipped to Perfect. Elites, dungeons, bosses and the Abyss drop more and bigger ones.','Visit Grizelda\'s Gem Grinder in the village to socket gems, combine three into a bigger one, drill new sockets or pop gems back out.','Each gem does something different in a weapon, armor or a trinket.','Six hidden Gem Rites unlock bonus powers when you fill one item with the right gems. Hints are in the Rites tab.','Gems can be traded on the Flea Market.']},
 {v:17,d:'Dec 3',t:'A whole world map',i:['The Map is now one big illustrated map of the Shire. Tap a place to go there.','Every zone has interior areas: Goose Pond, the Lost and Found, the Audit Wing, the Very Back of the Queue and more. Each has its own monsters, level and perks.','Pumpernickel Village: the Market Square (Gerald and the new Flea Market), the Town Hall (main quest, bounties, side jobs, Hall of Fame) and more.','The Campground: rest there and build a better home, from a Leaky Tent to a Mushroom Hut to a Haunted Manor. Better homes give more adventures each day and a Well Rested XP bonus.','The Flea Market (online Shire only): list items from your bag for buttons, and buy what other players are selling.']},
 {v:16,d:'Dec 3',t:'The Shire has its own home',i:['The game now lives at evenrg94.github.io/shire-of-minor-peril, no Claude account needed.','Sign in with an email and password to save online, play on any device, fight everyone in the arena, and chat with history.','Moving over? Here: ⋯ → Save backup → Copy backup code. There: tap Restore from a backup code.','On iPhone: open the link in Safari, then Share → Add to Home Screen.']},
 {v:15,d:'Dec 3',t:'Save backups',i:['⋯ → Save backup: copy a backup code of your whole account, and restore it on any device.','The new-hero screen has a Restore button, in case your save goes missing.','Cloud save for the owner and invited Editors: saves to Claude automatically.','Tip: your save lives in the browser you play in. Opening the game a different way (Claude app vs. a link in Messages) shows a separate save.']},
 {v:14,d:'Dec 3',t:'Auto-adventure',i:['After any zone fight or event: Auto ×5, ×10 or Until tired.','It fights, picks event choices, drinks potions between fights, and shows a summary at the end.','Fixed the top bar wrapping on small phones.']},
 {v:13,d:'Dec 3',t:'Leaderboards',i:['⋯ → Leaderboards: Arena rating, Level, Ascensions, Fastest ascension, Abyss depth, Strongest pet and Story.','Friend codes now carry these stats, so share a fresh code.']},
 {v:12,d:'Dec 3',t:'Ascension and the level cap',i:['Level cap is now 35.','Ascend at 35 to start over with a new class, earn Accolades, and pick handicap paths for bigger rewards.','Spend Accolades on permanent perks, or make passive skills from any class you\'ve played permanent.','New: this What\'s new page.','Every ascension adds a permanent Echo: +1 all stats, +2% damage, +2% max HP (stacks to 25).','Six more cheap Accolade perks: all stats, crit, dodge, HP regen, buttons found and pet XP.']},
 {v:11,d:'Dec 3',t:'Slower, deeper progression',i:['Levels need about 3 times more XP at mid levels.','Dungeon and Abyss bosses give about half the XP.','Skills now go to rank 20. Ranks past 5 help a bit less each time.','Friend codes are about 70 characters now (old codes still work).']},
 {v:10,d:'Dec 3',t:'Live chat and the Town Crier',i:['Chat with everyone online (top bar, speech bubble). Needs an email invite from the owner.','See who\'s online and what they\'re doing.','The Town Crier: news from the owner for everyone.']},
 {v:9,d:'Dec 3',t:'The Arena (PvP)',i:['Map → Arena: fight ghosts of other players\' characters.','Ratings and ranks from Bronze to Mythic, plus a leaderboard.','Share your fighter with a code; arena bots are always around.']},
 {v:8,d:'Dec 3',t:'Pets',i:['Hero → Pets: adopt a pet from Morticia. Your first is free.','Pets heal, bite, poison, debuff, buff or shield every round, and level up to 30.','Three rare pets drop from Champion geese, Abyss bosses and the Soup Titan.']},
 {v:7,d:'Dec 3',t:'Darker, gorier Shire',i:['Blood-red night theme.','A lot more cartoon gore in the jokes.']},
 {v:6,d:'Dec 3',t:'Story, classes and endless endgame',i:['Story tab: an 8-chapter main quest, 9 side quests and a cast of characters.','New classes: Grave Gourmet, Honkromancer and Death Waltzer (then called Necro-Chef, Goose Whisperer and Interpretive Dancer).','Multiple characters and a shared stash.','The Abyss: endless tiers with curses. Sigils for crafting. Daily bounties.','Auto-battle and a Help guide.']},
 {v:5,d:'Dec 3',t:'Dungeons and loot',i:['Three dungeons with Normal, Nightmare and Hell difficulties.','Rarities, sets, Legendaries, stat points and skill trees.']}
];
const NEWSV=NEWS[0].v;
const newsUnread=()=>(ROS.seenNews||0)<NEWSV;
function newsH(){const seen=ROS.seenNews||0;ROS.seenNews=NEWSV;
 return`<div class="ph"><h1>What's new</h1><span class="soft">Close and reopen the game to get the latest version.</span></div><div class="list">${NEWS.map(n=>`<div class="card pad">${n.v>seen?'<span class="tag hot">New</span> ':''}<b class="hand" style="font-size:19px">${n.t}</b> <span class="soft">· ${n.d}</span><ul class="rw">${n.i.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`}
// ---------- auto-adventure ----------
let RUN=null,runSum=null,runT=0;
function runStart(z,n,sub){if(!S||!ZN.find(x=>x.id===z))return;RUN={z,sub:sub||'',left:n===0?999:n,total:n,fights:0,wins:0,xp:0,btn:S.btn,lv:S.lv,bag:new Set(S.bag.map(i=>i.id)),reason:''};runSum=null;clearInterval(runT);runT=setInterval(runTick,380);runTick()}
function runStop(reason){if(!RUN)return;clearInterval(runT);if(reason&&!/^Finished/.test(reason))setTimeout(()=>toast(`<p><b>Auto-adventure stopped:</b> ${reason}.</p>`),50);const got=S.bag.filter(i=>!RUN.bag.has(i.id)).sort((a,b)=>RORD[a.r]-RORD[b.r]);
 runSum={reason:reason||RUN.reason||'Done',clears:RUN.mode==='dun'?RUN.clears:null,dname:RUN.mode==='dun'?dunName():null,fights:RUN.fights,wins:RUN.wins,xp:RUN.xp,btn:S.btn-RUN.btn,lv:S.lv-RUN.lv,items:got.length,best:got.slice(0,3)};RUN=null;render()}
function runTick(){if(RUN&&RUN.mode==='dun')return dunTick();if(!RUN||!S||!['fight','nc','map'].includes(S.view))return;const d=D();
 if(S.view==='fight'&&S.fight&&!S.fight.over)return;
 if(S.view==='fight'&&S.fight&&S.fight.over&&S.hp<=0)return runStop('You were defeated');
 if(S.view==='nc'&&S.nc&&!S.nc.done){const n=NC[S.nc.z][S.nc.i];const i=R(0,n.o.length-1);S.log=[`<p>${ncRun(n.o[i][1])}</p>`];S.nc.done=true;render();return}
 if(RUN.left<=0)return runStop(`Finished all ${RUN.total} adventures`);
 if(S.adv<=0&&!M('inf'))return runStop('Out of adventures. Time to sleep');
 if(S.hp<d.hp*.4){const k=['stew','soup'].find(k=>S.cons[k]);if(k&&!hc('nopot')){S.cons[k]--;consHeal(k);return}return runStop('HP is low and you have no potions')}
 if(S.mp<d.mp*.25&&S.cons.grog&&!hc('nopot')){S.cons.grog--;heal(0,CONS.grog.mp)}
 if(S.bag.length>=bagMax()&&(S.mail||[]).length>=100)return runStop('Your bag and Lost & Found are both full. Sell or salvage some loot');
 if(S.bag.length>=bagMax()&&!RUN.warned){RUN.warned=1;toast('<p>Your bag is full. Auto-adventure keeps going, and new loot goes to Lost &amp; Found (in the Bag, up to 100 items).</p>')}
 RUN.left--;S.log=[];adventure(RUN.z,RUN.sub);if(S.view==='fight')RUN.fights++;render()}
function runBar(){if(RUN&&RUN.mode==='dun')return`<div class="runbar"><span><b>Auto-delving</b> in ${dunName()} · ${RUN.total===0?(RUN.push?'pushing deeper until stopped':'until stopped'):`${RUN.left} run${RUN.left===1?'':'s'} left`} · ${RUN.clears} cleared · ${RUN.wins} wins</span><button class="btn sm danger" data-a="runstop">Stop</button></div>`;
 if(RUN)return`<div class="runbar"><span><b>Auto-adventuring</b> in ${zoneName(RUN.z)}${RUN.sub&&subOf(RUN.z,RUN.sub)?' · '+subOf(RUN.z,RUN.sub).n:''} · ${RUN.total===0?'until stopped':`${RUN.left} left`} · ${RUN.wins} wins</span><button class="btn sm danger" data-a="runstop">Stop</button></div>`;
 if(runSum){const s=runSum;return`<div class="card pad runsum"><div class="skh"><b>Auto-adventure finished</b><button class="btn sm ghost" data-a="runclose">Close</button></div><p class="soft" style="margin:2px 0 8px">${s.reason}.</p>
  <div class="props">${s.clears!=null?`<span class="good">${s.clears} ${s.dname||'dungeon'} clear${s.clears===1?'':'s'}</span>`:''}<span>${s.wins}/${s.fights} fights won</span><span class="good">+${s.xp} XP</span><span>+${s.btn} buttons</span>${s.lv?`<span class="good">+${s.lv} level${s.lv>1?'s':''}!</span>`:''}<span>${s.items} item${s.items===1?'':'s'}</span></div>${s.best.length?`<div class="props" style="margin-top:6px">${s.best.map(i=>nm(i)).join('')}</div>`:''}</div>`}return''}
function runBtns(z){return`<button class="btn sm" data-a="run" data-v="${z}:5" ${S.adv<1&&!M('inf')?'disabled':''}>Auto ×5</button><button class="btn sm" data-a="run" data-v="${z}:10" ${S.adv<1&&!M('inf')?'disabled':''}>×10</button><button class="btn sm" data-a="run" data-v="${z}:0" ${S.adv<1&&!M('inf')?'disabled':''}>Until stopped</button>`}

// ---------- auto-delve: dungeons and the Abyss ----------
// kind 'dun' (id + difficulty) or 'abyss' (tier); n full runs (0 = until stopped); push = Abyss goes one tier deeper after each clear
function dunName(){const r=RUN;if(!r)return'';return r.kind==='abyss'?`the Abyss (tier ${r.lvl})`:`${(DUN.find(x=>x.id===r.id)||{}).n||'the dungeon'} (${DIFF[r.lvl].n})`}
function dunRunStart(kind,id,lvl,n,push){if(!S)return;if(S.hp<=0){toast('<p>You are Beaten Up. Heal first.</p>');return}
 RUN={mode:'dun',kind,id,lvl:+lvl,push:!!push,left:n===0?999:n,total:n,clears:0,fights:0,wins:0,xp:0,btn:S.btn,lv:S.lv,bag:new Set(S.bag.map(i=>i.id)),reason:'',started:0};runSum=null;clearInterval(runT);runT=setInterval(runTick,380);runTick()}
function dunEnter(){const r=RUN;r.left--;r.started=1;S.log=[];if(r.kind==='abyss')enterAbyss(r.lvl);else enterDun(r.id,r.lvl);if(S.dun)S.dun._auto=1;dunCountFight();render()}
function dunCountFight(){if(S.view==='fight'&&S.fight&&!S.fight.over&&!S.fight._rc){S.fight._rc=1;RUN.fights++}}
function dunTick(){const r=RUN;if(!r||!S||!['fight','nc','map'].includes(S.view))return;const d=D();
 if(S.view==='fight'&&S.fight&&!S.fight.over)return;// the auto-fighter is playing this fight
 if(S.hp<=0||(S.dun&&S.dun.dead))return runStop(S.hp<=0?'You were defeated':'You fled the dungeon');
 if(S.view==='nc'&&S.nc&&!S.nc.done){const n=NC[S.nc.z]&&NC[S.nc.z][S.nc.i];if(n){const i=R(0,n.o.length-1);S.log=[`<p>${ncRun(n.o[i][1])}</p>`]}S.nc.done=true;render();return}
 // patch up between rooms
 if(S.hp<d.hp*.45){const k=['stew','soup'].find(k=>S.cons[k]);if(k&&!hc('nopot')){S.cons[k]--;consHeal(k);render();return}return runStop('HP is low and you have no potions')}
 if(S.mp<d.mp*.25&&S.cons.grog&&!hc('nopot')){S.cons.grog--;heal(0,CONS.grog.mp)}
 if(S.bag.length>=bagMax()&&(S.mail||[]).length>=100)return runStop('Your bag and Lost & Found are both full. Sell or salvage some loot');
 if(S.bag.length>=bagMax()&&!r.warned){r.warned=1;toast('<p>Your bag is full. Auto-delve keeps going, and new loot goes to Lost &amp; Found.</p>')}
 const dn=S.dun;
 if(dn&&!dn.done&&!dn.dead&&r.started){S.log=[];nextRoom();dunCountFight();render();return}// next room
 if(dn&&dn.done&&!dn._counted){dn._counted=1;r.clears++;if(r.kind==='abyss'&&r.push)r.lvl=Math.min(r.lvl+1,isMod?999:(S.abyssBest||0)+1)}
 if(r.started&&r.left<=0)return runStop(`Finished: ${r.clears} clear${r.clears===1?'':'s'}`);
 if(S.adv<=0&&!M('inf'))return runStop('Out of adventures. Time to sleep');
 // start the next run with decent health, since HP does not refill between rooms
 if(S.hp<d.hp*.8){const k=['stew','soup'].find(k=>S.cons[k]);if(k&&!hc('nopot')){S.cons[k]--;consHeal(k);render();return}}
 dunEnter()}
function dunRunBtns(kind,idOrTier){const dis=S.adv<1&&!M('inf')?'disabled':'';
 return kind==='abyss'?`<button class="btn sm" data-a="drun" data-v="abyss:${idOrTier}:5" ${dis}>Auto ×5</button><button class="btn sm" data-a="drun" data-v="abyss:${idOrTier}:0" ${dis}>Until stopped</button><button class="btn sm" data-a="drun" data-v="abyss:${idOrTier}:0:push" ${dis}>Push deeper</button>`
 :`<button class="btn sm" data-a="drun" data-v="dun:${idOrTier}:5" ${dis}>Auto ×5</button><button class="btn sm" data-a="drun" data-v="dun:${idOrTier}:10" ${dis}>×10</button><button class="btn sm" data-a="drun" data-v="dun:${idOrTier}:0" ${dis}>Until stopped</button>`}
// ---------- cloud save + backup codes ----------
let cloudOn=false,cloudUid=null,cloudT=0,cloudBusy=false,cloudMsg='',bkCode='',bkMsg='',restoreOpen=false;
const b64e=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function packSave(){const json=JSON.stringify({...ROS,chat:[]});const u8=new TextEncoder().encode(json);
 if(typeof CompressionStream!=='undefined'){try{const cs=new Blob([u8]).stream().pipeThrough(new CompressionStream('gzip'));const out=new Uint8Array(await new Response(cs).arrayBuffer());return'SMPSAVE1.'+b64e(out)}catch(e){}}
 return'SMPSAVE0.'+b64e(u8)}
async function unpackSave(t){t=String(t||'').replace(/\s+/g,'');const m=t.match(/^SMPSAVE([01])\.([A-Za-z0-9+/=]+)$/);if(!m)return null;const u8=b64d(m[2]);let json;
 if(m[1]==='1'){if(typeof DecompressionStream==='undefined')return null;const ds=new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));json=await new Response(ds).text()}else json=new TextDecoder().decode(u8);
 const r=JSON.parse(json);if(!r||typeof r!=='object'||!r.chars||typeof r.chars!=='object')return null;return r}
function applyRos(r){clearInterval(runT);RUN=null;autoOn=false;ROS=r;ROS.chars=ROS.chars||{};ROS.stash=ROS.stash||[];ROS.pid=ROS.pid||uid();ROS.imp=ROS.imp||{};ROS.chat=[];
 const valid=Object.values(ROS.chars).filter(c=>c&&c.ver===VER);if(!valid.length){S=null;return}if(!ROS.chars[ROS.active])ROS.active=valid[0].cid;S=ROS.chars[ROS.active];migrate(S);clamp();S.view='map';S.fight=null;S.dun=null;creating=false}
async function initCloud(){if(!DB||!window.claude)return;try{const u=await window.claude.use('user');cloudUid=u&&await u.id();if(!cloudUid)return;
 const s=await DB.doc('data/users/'+cloudUid+'/save').get();
 if(s.exists){const d=s.data();if(d&&typeof d.ros==='string'&&(+d.t||0)>bootT+5000){try{const r=JSON.parse(d.ros);if(r&&r.chars&&Object.keys(r.chars).length){applyRos(r);ROS.savedAt=+d.t;toast('<p>Welcome back! Your save was restored from the cloud.</p>');render()}}catch(e){}}}
 cloudOn=true;cloudPush(true)}catch(e){cloudOn=false}}
function cloudPush(now){if(!cloudOn||!cloudUid)return;clearTimeout(cloudT);cloudT=setTimeout(async()=>{if(cloudBusy){cloudPush();return}cloudBusy=true;try{const json=JSON.stringify({...ROS,chat:[]});
  if(json.length>240000){cloudMsg='Your save is too big for cloud save (empty some bag or stash space). Backup codes still work.';return}
  await DB.doc('data/users/'+cloudUid+'/save').set({t:ROS.savedAt||Date.now(),ros:json});cloudMsg=''}catch(e){if(e&&e.code==='stale'){cloudBusy=false;try{const c=await DB.doc('data/users/'+cloudUid+'/save').get();if(c.exists){const r=JSON.parse(c.data().ros);if(r&&r.chars){applyRos(r);ROS.savedAt=+c.data().t;lastJ='';toast('<p><b>Your save was updated from another device</b> (or restored by the game owner). Loaded the newest version.</p>');render()}}}catch(e2){}return}if(e&&(e.code==='invalid_argument'||e.code==='not_granted'||e.code==='revoked'))cloudOn=false}finally{cloudBusy=false}},now?50:4000)}
function backupH(){const n=Object.keys(ROS.chars).length;return`<div class="ph"><h1>Save backup</h1><span class="soft">${n} character${n===1?'':'s'}</span></div>
 <div class="card pad" style="margin-bottom:12px"><b>Cloud save: ${cloudOn?'<span class="good">on</span>':'off'}</b><p class="soft" style="margin:6px 0 0">${cloudOn?(window.SUPA?'Your account saves online automatically and comes back on any device where you sign in.':'Your account saves to Claude automatically and comes back on any device where you open the game signed in.'):(window.SUPA?'You are playing offline, so progress stays on this device. Sign in to save online.':'Cloud save works for the game\'s owner and anyone they invite as an Editor. Everyone else: keep a backup code below.')}${cloudMsg?` ${cloudMsg}`:''}</p></div>
 <div class="card pad" style="margin-bottom:12px"><h3>Make a backup code</h3><p class="soft" style="margin:6px 0 8px">Copies your whole account (every character, the shared stash, pets, ascensions) as text. Paste it into Notes or a chat with yourself. Make a new one now and then.</p>
 <div class="wrapb"><button class="btn pri" data-a="bkmake">${bkCode?'Copy again':'Copy backup code'}</button></div>${bkCode?`<div class="codebox"><textarea id="bkcode" readonly rows="4">${bkCode}</textarea></div>`:''}${bkMsg?`<p class="good" style="margin:8px 0 0">${bkMsg}</p>`:''}</div>
 ${restoreBox()}`}
function restoreBox(){return`<div class="card pad"><h3>Restore from a backup code</h3><p class="soft" style="margin:6px 0 8px">Replaces everything on this device with the account in the code.</p><div class="codebox"><textarea id="bkin" rows="4" placeholder="SMPSAVE1.…"></textarea><button class="btn pri sm" data-a="bkrestore">Restore</button></div></div>`}
// ---------- gems, sockets, Grizelda's Gem Grinder ----------
const GT=['Chipped','Flawed','','Flawless','Perfect'],GV=[1,2,3,5,8];
const GEMS={
 ruby:{n:'Ruby',c:'#e5484d',w:t=>({dmg:2*t}),a:t=>({hp:5*t}),t:t=>({brawn:t}),d:'Damage in weapons, HP in armor, Brawn in trinkets'},
 sapphire:{n:'Sapphire',c:'#4f8cff',w:t=>({spellP:3*t}),a:t=>({mp:3*t}),t:t=>({weird:t}),d:'Spell damage in weapons, MP in armor, Weird in trinkets'},
 emerald:{n:'Emerald',c:'#3fbf6f',w:t=>({crit:t}),a:t=>({dodge:t}),t:t=>({sass:t}),d:'Crit in weapons, dodge in armor, Sass in trinkets'},
 topaz:{n:'Topaz',c:'#f5b83d',w:t=>({gf:4*t}),a:t=>({mf:4*t}),t:t=>({mf:5*t}),d:'Buttons in weapons, magic find in armor and trinkets'},
 amethyst:{n:'Amethyst',c:'#a970ff',w:t=>({dmgP:2*t}),a:t=>({armor:3*t}),t:t=>({gum:t}),d:'% damage in weapons, armor in armor, Gumption in trinkets'},
 tooth:{n:'Tooth',c:'#ece4dc',w:t=>({ls:t}),a:t=>({hpr:t}),t:t=>({refl:t}),d:'Life steal in weapons, HP regen in armor, reflect in trinkets. Someone is missing it.'}
};
const RITES=[
 {id:'blood',n:'Blood Pact',g:['ruby','ruby','tooth'],s:'weapon',m:{ls:5,dmgP:15},h:'Two red, one that bites. In a weapon.'},
 {id:'moon',n:'Moonlit Sock',g:['sapphire','sapphire','amethyst'],m:{mp:30,spellP:25},h:'Two blues and a purple, anywhere.'},
 {id:'goose',n:'Goose Diplomacy',g:['emerald','topaz'],m:{dodge:6,gf:30},h:'Green and gold. Geese respect wealth.'},
 {id:'tax',n:'Tax Evasion',g:['topaz','topaz','topaz'],m:{mf:60,gf:60},h:'Gold, gold and more gold.'},
 {id:'tantrum',n:'Grumblesnatch\'s Tantrum',g:['ruby','amethyst','emerald'],s:'weapon',m:{dbl:8,crit:5},h:'Red, purple, green. In a weapon. It sulks.'},
 {id:'smile',n:'Unsettling Smile',g:['tooth','tooth','tooth'],m:{hpr:8,refl:10,sass:6},h:'A full set of something. Do not ask whose.'}
];
const gk=(t,i)=>t+':'+i,gp=k=>{const[t,i]=String(k).split(':');return GEMS[t]&&GV[+i]!=null?{t,i:+i}:null};
const gname=k=>{const g=gp(k);return g?`${GT[g.i]?GT[g.i]+' ':''}${GEMS[g.t].n}`:'?'};
const gdot=(k,s=14)=>{const g=gp(k);return`<svg width="${s}" height="${s}" viewBox="0 0 16 16" aria-hidden="true" style="flex:none;vertical-align:-2px"><path d="M4 2h8l3 4-7 9-7-9z" fill="${g?GEMS[g.t].c:'none'}" stroke="${g?'#0008':'currentColor'}" stroke-width="1.2" ${g?'':'stroke-dasharray="2 2"'}/>${g&&g.i>=3?'<path d="M4 2l4 4 4-4" fill="none" stroke="#fff8" stroke-width="1"/>':''}</svg>`};
const gslotK=sl=>sl==='weapon'?'w':JEWEL.includes(sl)?'t':'a';
const sockRoll=r=>({normal:Math.random()<.25?1:0,magic:R(0,1),rare:R(1,2),set:R(1,2),unique:R(2,3),ultra:3,raid:3}[r]||0);
function gemMods(it){const m={};if(!it||!it.gems)return m;const add=o=>{for(const k in o)m[k]=(m[k]||0)+o[k]};
 for(const k of it.gems){const g=gp(k);if(g)add(GEMS[g.t][gslotK(it.slot)](GV[g.i]))}
 const r=riteOf(it);if(r){const f=Math.max(.2,(Math.min(...it.gems.map(k=>gp(k).i))+1)/5);for(const k in r.m)m[k]=(m[k]||0)+Math.max(1,Math.round(r.m[k]*f))}
 return m}
function riteOf(it){if(!it||!it.gems||!it.gems.length)return null;const have=it.gems.map(k=>(gp(k)||{}).t).sort().join();
 return RITES.find(r=>(!r.s||r.s===it.slot)&&r.g.slice().sort().join()===have)||null}
function gemDrop(f){if(!S.gems)S.gems={};const ab=S.dun&&S.dun.id==='abyss';
 const ch=bossy(f)?1:(ab?.45:f.dun?.25:f.elite?.3:.07)*KV('d_gems',100)/100;if(Math.random()>=Math.min(1,ch))return;
 const lv=f.lv||S.lv,top=lv<6?1:lv<12?2:lv<20?3:4,lo=lv<12?0:lv<20?1:2;let i=R(lo,top);if(ab||f.boss)i=Math.min(4,i+1);if(Math.random()<.6)i=Math.max(0,i-1);
 const k=gk(pick(Object.keys(GEMS)),i);S.gems[k]=(S.gems[k]||0)+1;L.push(`<p>${gdot(k)} It drops a <b>${gname(k)}</b>.</p>`)}
const gemCount=()=>Object.values(S.gems||{}).reduce((a,b)=>a+b,0);
function riteCheck(it){const r=riteOf(it);if(!r)return'';S.rites=S.rites||[];if(!S.rites.includes(r.id)){S.rites.push(r.id);return`<p class="r-unique"><b>Gem Rite discovered: ${r.n}!</b> The gems hum in harmony. It is unsettling.</p>`}return`<p class="r-unique">${r.n} awakens.</p>`}
function sockLine(it){if(!it||!it.sock)return'';const g=it.gems||[],r=riteOf(it);
 return`<div class="socks">${Array.from({length:it.sock},(_,i)=>g[i]?`<span class="sock">${gdot(g[i])}${gname(g[i])}</span>`:`<span class="sock empty">${gdot('')}Empty socket</span>`).join('')}</div>${g.length?`<div class="props">${Object.entries(gemMods(it)).map(([k,v])=>`<span class="r-magic">${fm(k,v)}</span>`).join('')}</div>`:''}${r?`<div class="r-unique" style="font-weight:800;font-size:14px">Gem Rite: ${r.n}</div>`:''}`}
const drillCost=it=>(it.sock+1)*(60+it.ilvl*25),popCost=k=>40+gp(k).i*60,fuseCost=i=>15*(i+1)*(i+1);
function findIt(id){for(const s in S.eq)if(S.eq[s]&&S.eq[s].id===id)return S.eq[s];return S.bag.find(x=>x.id===id)}
function gemsH(){S.gems=S.gems||{};const tab=S.gemTab||'gear',sel=S.gsel&&findIt(S.gsel);
 const head=`<div class="ph"><h1>Grizelda's Gem Grinder</h1><div class="seg"><button data-a="tab" data-v="gemTab:gear" aria-pressed="${tab==='gear'}">Socket</button><button data-a="tab" data-v="gemTab:pouch" aria-pressed="${tab==='pouch'}">Gems (${gemCount()})</button><button data-a="tab" data-v="gemTab:rites" aria-pressed="${tab==='rites'}">Rites</button></div></div>
 <p class="soft" style="margin:-6px 0 14px">"I put rocks in your stuff. Sometimes the stuff survives." · Grizelda, who has eleven fingers and will not say where she got the eleventh</p>`;
 const owned=Object.keys(S.gems).filter(k=>S.gems[k]>0&&gp(k)).sort((a,b)=>gp(b).i-gp(a).i||a.localeCompare(b));
 if(tab==='pouch')return head+`<div class="card pad" style="margin-bottom:12px"><b>Combine three of a kind into one bigger gem.</b> <span class="soft">Grizelda charges a small grinding fee. She also sells Chipped gems, warm from someone's pocket.</span><div class="actbar"><button class="btn" data-a="gbuy" ${S.btn<120&&!isMod?'disabled':''}>Buy a random Chipped gem · 120 buttons</button></div></div>`+
  (owned.length?`<div class="list">${owned.map(k=>{const g=gp(k),n=S.gems[k];return`<div class="it"><div class="ith"><div class="itb">${gdot(k,22)}<span><b>${gname(k)} ×${n}</b><span class="soft">${GEMS[g.t].d}</span></span></div>${g.i<4?`<button class="btn sm" data-a="gfuse" data-v="${k}" ${n<3||(S.btn<fuseCost(g.i)&&!isMod)?'disabled':''}>3 → 1 ${GT[g.i+1]||GEMS[g.t].n} · ${fuseCost(g.i)}</button>`:''}</div></div>`}).join('')}</div>`:'<div class="card empty">No gems yet. Monsters drop them, especially elites, dungeons and the Abyss.</div>')
  +`<div class="card pad" style="margin-top:12px"><h3 style="margin-top:0">Gem strength</h3><p class="soft" style="margin:0">Chipped ×1 · Flawed ×2 · normal ×3 · Flawless ×5 · Perfect ×8. A gem does different things in a weapon, in a hat or body armor, and in a trinket.</p></div>`;
 if(tab==='rites'){S.rites=S.rites||[];return head+`<p class="soft" style="margin:-4px 0 12px">Fill one item with the right gems and they unlock a hidden Rite. Bigger gems make it stronger. You have found ${S.rites.length} of ${RITES.length}.</p><div class="list">${RITES.map(r=>{const k=S.rites.includes(r.id)||isMod;return`<div class="card pad"><div class="skh"><b class="${k?'r-unique':'soft'}">${k?r.n:'??? Unknown Rite'}</b>${r.s?`<span class="tag">Weapon only</span>`:''}</div><p style="margin:6px 0 0">${k?`${r.g.map(t=>gdot(gk(t,3))+GEMS[t].n).join(' + ')}<br><span class="r-magic">${Object.entries(r.m).map(([a,b])=>fm(a,b)).join(' · ')}</span> <span class="soft">(at Perfect)</span>`:`<span class="soft">Hint: ${r.h}</span>`}</p></div>`}).join('')}</div>`}
 // gear tab
 const items=[...Object.values(S.eq).filter(Boolean).map(x=>[x,1]),...S.bag.map(x=>[x,0])];
 const pickRow=([it,e])=>`<button class="card pad grow ${sel&&sel.id===it.id?'on':''}" data-a="gsel" data-v="${it.id}">${itemIco(it)}<span style="flex:1;text-align:left"><b class="r-${it.r}">${enm(it)}</b><span class="soft">${e?'Equipped · ':''}${it.sock?`${(it.gems||[]).length}/${it.sock} sockets`:'No sockets'}</span></span><span>${Array.from({length:it.sock||0},(_,i)=>gdot((it.gems||[])[i]||'')).join('')}</span></button>`;
 let panel='';
 if(sel){const g=sel.gems||[],free=(sel.sock||0)-g.length;
  panel=`<div class="card pad gpanel"><div class="skh"><b class="r-${sel.r}" style="font-size:18px">${enm(sel)}</b><button class="btn sm ghost" data-a="gsel" data-v="">Close</button></div>
  ${sel.sock?sockLine(sel):'<p class="soft">This item has no sockets yet.</p>'}
  ${g.length?`<div class="wrapb" style="margin-top:8px">${g.map((k,i)=>`<button class="btn sm" data-a="gpop" data-v="${i}" ${S.btn<popCost(k)&&!isMod?'disabled':''}>Pop out ${gname(k)} · ${popCost(k)} buttons (25% shatter)</button>${(S.sig||0)>=2||isMod?`<button class="btn sm" data-a="gpops" data-v="${i}">${ic('gem')}Safe removal · 2 sigils</button>`:''}`).join('')}</div>`:''}
  ${free>0?(owned.length?`<div class="drow" style="margin-top:10px"><select id="gpick" aria-label="Gem to insert">${owned.map(k=>`<option value="${k}">${gname(k)} (×${S.gems[k]}) · ${Object.entries(GEMS[gp(k).t][gslotK(sel.slot)](GV[gp(k).i])).map(([a,b])=>fm(a,b)).join(', ')}</option>`).join('')}</select><button class="btn pri" data-a="gins">Insert</button></div>`:'<p class="soft">You have no gems to insert.</p>'):''}
  ${(sel.sock||0)<3?`<div class="actbar"><button class="btn" data-a="gdrill" ${S.btn<drillCost(sel)&&!isMod?'disabled':''}>Drill a socket · ${drillCost(sel).toLocaleString()} buttons</button></div><p class="soft" style="margin:4px 0 0">8% chance the drill slips and cracks off one of the item's properties.</p>`:'<p class="soft">Three sockets is the most this item can take.</p>'}</div>`}
 return head+panel+`<h3 class="sh">Pick an item</h3>${items.length?`<div class="list">${items.map(pickRow).join('')}</div>`:'<div class="card empty">No gear.</div>'}`}
function gemAct(a,v){S.gems=S.gems||{};const sel=S.gsel&&findIt(S.gsel);
 if(a==='gsel'){S.gsel=v||null;return}
 if(a==='gbuy'&&(S.btn>=120||isMod)){if(!isMod)S.btn-=120;const k=gk(pick(Object.keys(GEMS)),0);S.gems[k]=(S.gems[k]||0)+1;toast(`<p>${gdot(k)} Grizelda hands you a ${gname(k)}. It is damp.</p>`);return}
 if(a==='gfuse'){const g=gp(v);if(!g||g.i>=4||(S.gems[v]||0)<3||(S.btn<fuseCost(g.i)&&!isMod))return;if(!isMod)S.btn-=fuseCost(g.i);S.gems[v]-=3;const k=gk(g.t,g.i+1);S.gems[k]=(S.gems[k]||0)+1;toast(`<p>${gdot(k)} Grind, grind, crunch. You get a ${gname(k)}.</p>`);return}
 if(!sel)return;
 if(a==='gins'){const k=(document.getElementById('gpick')||{}).value;sel.gems=sel.gems||[];if(!k||!S.gems[k]||sel.gems.length>=(sel.sock||0))return;S.gems[k]--;sel.gems.push(k);clamp();const rc=riteCheck(sel);toast(`<p>${gdot(k)} ${gname(k)} socketed into ${sel.name}.</p>${rc}`);return}
 if(a==='gpop'||a==='gpops'){const i=+v,k=(sel.gems||[])[i];if(!k)return;
  if(a==='gpops'){if((S.sig||0)<2&&!isMod)return;if(!isMod)S.sig-=2;S.gems[k]=(S.gems[k]||0)+1;sel.gems.splice(i,1);toast(`<p>Grizelda eases out the ${gname(k)} with a tiny spoon. Perfectly safe.</p>`)}
  else{if(S.btn<popCost(k)&&!isMod)return;if(!isMod)S.btn-=popCost(k);sel.gems.splice(i,1);if(Math.random()<.25)toast(`<p class="dmg">The ${gname(k)} shatters. Grizelda sweeps it up and keeps the dust.</p>`);else{S.gems[k]=(S.gems[k]||0)+1;toast(`<p>Pop! The ${gname(k)} is back in your pouch.</p>`)}}
  clamp();return}
 if(a==='gdrill'){if((sel.sock||0)>=3||(S.btn<drillCost(sel)&&!isMod))return;if(!isMod)S.btn-=drillCost(sel);sel.sock=(sel.sock||0)+1;let msg=`<p>Bzzzt. ${sel.name} now has ${sel.sock} socket${sel.sock>1?'s':''}.</p>`;
  const ks=Object.keys(sel.mods||{});if(ks.length&&Math.random()<.08){const k=pick(ks);delete sel.mods[k];if(sel.b0&&sel.b0.mods)delete sel.b0.mods[k];msg+='<p class="dmg">The drill slips! A property cracks off. Grizelda says that is "character".</p>'}clamp();toast(msg)}}
function gemsBack(it){for(const k of (it&&it.gems)||[])S.gems[k]=(S.gems[k]||0)+1}
// ---------- Dennis's Grim Forge: enhancement + salvage ----------
const EMAX=10,ECH=[100,100,95,85,75,65,55,45,35,25];
const eScrap=n=>2+n*2,eBtn=it=>((it.enh||0)+1)*(30+it.ilvl*10);
const salv=it=>({normal:1,magic:2,rare:5,set:8,unique:12,ultra:40,raid:30}[it.r]||1)+Math.floor(it.ilvl/10);
const enm=it=>(it.enh?`+${it.enh} `:'')+it.name;
function enhApply(it){if(!it.b0)it.b0={min:it.min,max:it.max,armor:it.armor,mods:{...it.mods}};const e=it.enh||0,b=it.b0;
 if(b.min!=null){it.min=Math.round(b.min*(1+.1*e));it.max=Math.round(b.max*(1+.1*e))}
 if(b.armor)it.armor=Math.round(b.armor*(1+.1*e));
 it.mods={};for(const k in b.mods){const v=b.mods[k];it.mods[k]=v>0?Math.round(v*(1+.04*e))||v:v}
 it.v=Math.round(it.v0||(it.v0=it.v))*(1+e*.3)|0}
const EFAIL=['The hammer bounces off and hits Dennis. He says that one is on you.','Sparks, smoke, and a noise like a goose being stepped on. Nothing improves.','It glows, then sulks. The metal has opinions.','Dennis sneezes at the worst possible moment.','The anvil cracks a little. Dennis apologizes to it, not you.'];
const EWIN=['It rings like a bell. Somewhere, a goose flinches.','Dennis wipes a tear. "Beautiful," he says. "Disgusting, but beautiful."','The edges gleam. Small animals nearby feel nervous.','It hums with menace. Good menace.'];
function forgeH(){const tab=S.forgeTab||'enh',sel=S.fsel&&findIt(S.fsel);S.scrap=S.scrap||0;
 const head=`<div class="ph"><h1>Dennis's Grim Forge</h1><div class="seg"><button data-a="tab" data-v="forgeTab:enh" aria-pressed="${tab==='enh'}">Enhance</button><button data-a="tab" data-v="forgeTab:salv" aria-pressed="${tab==='salv'}">Salvage</button></div></div>
 <p class="soft" style="margin:-6px 0 6px">"I hit things until they're better. Sometimes they're worse. That's smithing." · Dennis, who has never once worn a shirt</p>
 <div class="card pad" style="margin-bottom:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>${ic('bag')} ${S.scrap} Grim Scrap</b><span class="soft" style="flex:1 1 180px">Salvage gear you don't need to get more.</span><button class="btn sm" data-a="fbuys" ${S.btn<40&&!isMod?'disabled':''}>Buy 1 scrap · 40</button></div>`;
 if(tab==='salv'){const junk=S.bag.filter(x=>x.r==='normal'||x.r==='magic');
  return head+`<div style="margin:0 0 12px">${bulkH('salvage')}</div>`+(S.bag.length?`<div class="list">${S.bag.slice().sort((a,b)=>RORD[a.r]-RORD[b.r]).map(it=>`<div class="it"><div class="ith"><div class="itb">${itemIco(it)}<span><b class="r-${it.r}">${enm(it)}</b><span class="soft">${sumLine(it)}</span></span></div><button class="btn sm" data-a="salv" data-v="${it.id}">+${salv(it)} scrap</button></div></div>`).join('')}</div>`:'<div class="card empty">Your bag is empty.</div>')+'<p class="soft" style="margin-top:10px">Gems in salvaged gear go back to your pouch.</p>'}
 const items=[...Object.values(S.eq).filter(Boolean).map(x=>[x,1]),...S.bag.map(x=>[x,0])];
 let panel='';
 if(sel){const n=sel.enh||0;
  if(n>=EMAX)panel=`<div class="card pad gpanel"><b class="r-${sel.r}" style="font-size:18px">${enm(sel)}</b><p>Fully enhanced. Dennis refuses to touch it. He says it looks at him.</p><button class="btn sm ghost" data-a="fsel" data-v="">Close</button></div>`;
  else{const nx={...sel,mods:{...sel.mods},b0:sel.b0&&{...sel.b0,mods:{...sel.b0.mods}},enh:n+1};enhApply(nx);
   const diff=[];if(sel.slot==='weapon')diff.push(`Damage ${sel.min}–${sel.max} → <b class="good">${nx.min}–${nx.max}</b>`);if(sel.armor)diff.push(`Armor ${sel.armor} → <b class="good">${nx.armor}</b>`);for(const k in nx.mods)if(nx.mods[k]!==sel.mods[k])diff.push(`${fm(k,sel.mods[k])} → <b class="good">${fm(k,nx.mods[k])}</b>`);
   const ch=isMod&&S.mod&&S.mod.god?100:ECH[n],risk=n>=6;
   panel=`<div class="card pad gpanel"><div class="skh"><b class="r-${sel.r}" style="font-size:18px">${enm(sel)}</b><button class="btn sm ghost" data-a="fsel" data-v="">Close</button></div>
   <p style="margin:6px 0">Enhance to <b>+${n+1}</b></p><div class="props" style="flex-direction:column;align-items:flex-start;gap:2px">${diff.map(x=>`<span>${x}</span>`).join('')||'<span class="soft">Small boost to everything.</span>'}</div>
   <div class="meter" style="margin:10px 0 4px"><i style="width:${ch}%;background:${ch>=80?'#3fbf6f':ch>=50?'#f5b83d':'#e5484d'}"></i></div><div class="soft">${ch}% success · ${eScrap(n)} scrap · ${eBtn(sel).toLocaleString()} buttons${risk?' · <span class="dmg">on failure it drops to +'+(n-1)+'</span>':' · failure only costs materials'}</div>
   ${risk?`<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fbless" ${(S.sig||0)<1&&!isMod?'disabled':''}> Anvil Blessing: spend 1 Abyss Sigil on this attempt (win or lose) so a failure can't drop a level. You have ${S.sig||0}</label>`:''}
   <div class="actbar"><button class="btn pri" data-a="fenh" ${(S.scrap<eScrap(n)||S.btn<eBtn(sel))&&!isMod?'disabled':''}>Hit it with a hammer</button></div></div>`}}
 return head+panel+`<p class="soft" style="margin:0 0 10px">Each level adds 10% to base damage or armor and 4% to the item's properties. Up to +3 always works. When trying for +7 or higher, a failure knocks it down a level.</p><h3 class="sh">Pick an item</h3>${items.length?`<div class="list">${items.map(([it,e])=>`<button class="card pad grow ${sel&&sel.id===it.id?'on':''}" data-a="fsel" data-v="${it.id}">${itemIco(it)}<span style="flex:1;text-align:left"><b class="r-${it.r}">${enm(it)}</b><span class="soft">${e?'Equipped · ':''}${(it.enh||0)>=EMAX?'Maxed':'Next: '+ECH[it.enh||0]+'% chance'}</span></span>${it.enh?`<span class="enhb e${Math.min(3,Math.floor(it.enh/4))}">+${it.enh}</span>`:''}</button>`).join('')}</div>`:'<div class="card empty">No gear.</div>'}`}
function forgeAct(a,v){S.scrap=S.scrap||0;
 if(a==='fsel'){S.fsel=v||null;return}
 if(a==='fbuys'){if(S.btn<40&&!isMod)return;if(!isMod)S.btn-=40;S.scrap++;return}
 if(a==='salv'){const i=S.bag.findIndex(x=>x.id===v);if(i<0)return;const it=S.bag[i];gemsBack(it);S.scrap+=salv(it);S.bag.splice(i,1);if(S.fsel===v)S.fsel=null;toast(`<p>Dennis smashes ${it.name} into ${salv(it)} Grim Scrap. He seems happy.</p>`);return}
 if(a==='salvj'){let n=0,t=0;S.bag=S.bag.filter(x=>{if(x.r==='normal'||x.r==='magic'){gemsBack(x);t+=salv(x);n++;return false}return true});S.scrap+=t;toast(`<p>${n} items become ${t} Grim Scrap. The noise was incredible.</p>`);return}
 if(a==='fenh'){const it=S.fsel&&findIt(S.fsel);if(!it)return;const n=it.enh||0;if(n>=EMAX)return;const cs=eScrap(n),cb=eBtn(it);if((S.scrap<cs||S.btn<cb)&&!isMod)return;
  const bless=n>=6&&(document.getElementById('fbless')||{}).checked&&((S.sig||0)>=1||isMod);
  if(!isMod){S.scrap-=cs;S.btn-=cb;if(bless)S.sig--}
  if(Math.random()*100<(isMod&&S.mod&&S.mod.god?100:ECH[n])){it.enh=n+1;enhApply(it);clamp();toast(`<p class="good"><b>Success! ${enm(it)}</b></p><p>${pick(EWIN)}</p>`)}
  else if(n>=6&&!bless){it.enh=n-1;enhApply(it);clamp();toast(`<p class="dmg"><b>Failed. It drops to +${it.enh}.</b></p><p>${pick(EFAIL)}</p>`)}
  else toast(`<p class="dmg"><b>Failed.</b>${bless?' The blessing holds: no level lost.':''}</p><p>${pick(EFAIL)}</p>`)}}
// ---------- campground ----------
const HOMES=[
 {n:'Sad Bedroll',c:0,adv:0,xp:0,mf:0,d:'A bedroll on a rock. The rock is also sad.'},
 {n:'Leaky Tent',c:400,adv:3,xp:0,mf:0,d:'Keeps out about half the rain and none of the geese.'},
 {n:'Mushroom Hut',c:2500,adv:5,xp:10,mf:0,d:'A giant hollowed-out mushroom. Smells earthy. Hums at night. Do not lick the walls.'},
 {n:'Cozy Shack',c:8000,adv:7,xp:15,mf:10,d:'Four walls, a roof, a fireplace, and only one ghost.'},
 {n:'Haunted Manor',c:25000,sig:20,adv:10,xp:25,mf:25,d:'Huge, drafty, and full of previous owners. They mostly help with the dishes.'}
];
const HOMEART=[
 '<path d="M150 150h100" class="mline"/><rect x="160" y="138" width="80" height="12" rx="6" class="mcottage"/><path d="M230 138q8-10 16 0" class="mline"/>',
 '<path d="M140 152l60-70 60 70z" class="mcottage"/><path d="M200 82v70M188 152l12-30 12 30" class="mline"/><path d="M140 152h120" class="mline"/>',
 '<path d="M150 104q50-54 100 0q4 10-8 12h-84q-12-2-8-12z" class="mroof"/><circle cx="180" cy="96" r="5" class="mflower"/><circle cx="214" cy="86" r="4" class="mflower"/><circle cx="232" cy="100" r="5" class="mflower"/><rect x="176" y="116" width="48" height="36" class="mcottage"/><path d="M192 152v-20a8 8 0 0 1 16 0v20" class="mdark"/><circle cx="214" cy="128" r="4" class="mwin"/>',
 '<rect x="146" y="102" width="108" height="50" class="mcottage"/><path d="M138 104l62-40 62 40z" class="mroof"/><rect x="190" y="122" width="20" height="30" class="mdark"/><rect x="158" y="116" width="18" height="14" class="mwin"/><rect x="224" y="116" width="18" height="14" class="mwin"/><path d="M230 80v-18h12v26" class="mline"/><path d="M236 58q6-8 0-16" class="msmoke"/>',
 '<rect x="120" y="92" width="160" height="60" class="mcottage"/><path d="M110 94l90-50 90 50z" class="mroof"/><path d="M120 92v-30l14-14 14 14v30M252 92v-30l14-14 14 14v30" class="mline"/><rect x="186" y="112" width="28" height="40" class="mdark"/>'+[136,160,232,256].map(x=>`<rect x="${x}" y="106" width="14" height="18" class="mwin"/>`).join('')+'<path d="M170 70q4-6 0-12" class="mghost"/><path d="M262 40q8-4 4-12" class="mghost"/>'
];
const home=()=>HOMES[Math.min(HOMES.length-1,(S&&S.home)||0)];
const rested=()=>!!(S&&S.rest&&S.rest.day===S.day&&S.rest.h>0);
function campH(){const h=S.home||0,H=HOMES[h],nx=HOMES[h+1],r=rested();
 const art=`<svg viewBox="0 0 400 180" style="display:block;width:100%;height:auto" aria-hidden="true"><rect width="400" height="180" fill="#0c100c"/>${rep(26,i=>`<circle cx="${(i*67)%400}" cy="${(i*29)%70+6}" r="${i%3?1:1.6}" fill="#ece4dc" opacity=".7"/>`)}<circle cx="340" cy="34" r="16" class="k-sun"/><rect y="150" width="400" height="30" class="k-grass"/><path d="M0 150H400" class="mline"/>${HOMEART[h]}<g transform="translate(300 150)"><path d="M-14 0l8-8 6 4 6-6 8 10z" class="k-fire"/><path d="M-18 0h36" class="mline"/></g><g transform="translate(90 150)"><path d="M-10 0q10-30 20 0" class="mtree"/></g></svg>`;
 return`<div class="card" style="overflow:hidden;margin-bottom:14px">${art}</div>
 <div class="card pad" style="margin-bottom:12px"><div class="skh"><h2>${H.n}</h2>${r?'<span class="tag hot">Well rested</span>':''}</div><p style="margin:6px 0">${H.d}</p>
  <div class="props">${H.adv?`<span class="r-set">Well rested: +${H.adv*3}% buttons found</span>`:''}${H.xp?`<span class="good">Well rested: +${H.xp}% XP</span>`:''}${H.mf?`<span class="r-magic">Well rested: +${H.mf}% magic find</span>`:''}</div>
  <p class="soft" style="margin:8px 0 0">Sleeping here starts a new day with full HP and MP, a restocked shop and fresh bounties${H.xp?', and the Well Rested bonus for the whole day':''}.</p>
  <div class="actbar"><button class="btn pri" data-a="sleep">Rest until tomorrow</button>${S.cons.soup>=3&&!hc('nopot')?'<button class="btn" data-a="cook">Cook 3 soups into a stew</button>':''}</div></div>
 ${nx?`<div class="card pad"><h3>Upgrade: ${nx.n}</h3><p style="margin:6px 0">${nx.d}</p><div class="props">${nx.adv?`<span class="r-set">+${nx.adv*3}% buttons found when well rested</span>`:''}${nx.xp?`<span class="good">+${nx.xp}% XP when well rested</span>`:''}${nx.mf?`<span class="r-magic">+${nx.mf}% magic find when well rested</span>`:''}</div>
  <div class="actbar"><button class="btn pri" data-a="buildhome" ${S.btn<nx.c||(nx.sig&&(S.sig||0)<nx.sig&&!isMod)?'disabled':''}>Build for ${nx.c.toLocaleString()} buttons${nx.sig?` and ${nx.sig} sigils`:''}</button></div></div>`:'<div class="card pad"><b>You own the finest home in the Shire.</b> <span class="soft">The ghosts have made you tea.</span></div>'}`}
// ---------- flea market (player trading, online only) ----------
let FM={rows:[],mine:[],loading:false,err:'',watch:false,t:0,busy:false};
const FMAX=20;
const clampN=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v||0)));
function cleanItem(o){if(o&&typeof o==='object'&&o.gem)return gp(o.gem)?{gem:gk(gp(o.gem).t,gp(o.gem).i),id:'g'}:null;if(!o||typeof o!=='object'||!SLOTN[o.slot])return null;const nmx=s=>String(s==null?'':s).replace(/[^\p{L}\p{N} '.-]/gu,'').slice(0,48);
 const it={slot:o.slot,r:RL[o.r]?o.r:'normal',name:nmx(o.name)||'Mystery item',base:nmx(o.base),ilvl:clampN(o.ilvl,1,99),req:clampN(o.req,1,99),mods:{}};
 for(const k in (o.mods&&typeof o.mods==='object'?o.mods:{}))if(ML[k])it.mods[k]=Math.max(-50,Math.min(500,Math.round(+o.mods[k]||0)));
 if(it.slot==='weapon'){it.min=clampN(o.min,1,999);it.max=Math.max(it.min,clampN(o.max,1,999))}if(o.armor)it.armor=clampN(o.armor,0,999);if(o.set&&SETS[o.set])it.set=o.set;if(o.anc)it.anc=1;it.sock=clampN(o.sock,0,3);if(o.enh){it.enh=clampN(o.enh,0,EMAX);const b=o.b0&&typeof o.b0==='object'?o.b0:{};it.b0={min:b.min!=null?clampN(b.min,1,999):it.min,max:b.max!=null?clampN(b.max,1,999):it.max,armor:b.armor!=null?clampN(b.armor,0,999):it.armor,mods:{}};for(const k in (b.mods&&typeof b.mods==='object'?b.mods:it.mods))if(ML[k])it.b0.mods[k]=Math.max(-50,Math.min(500,Math.round(+(b.mods||it.mods)[k]||0)));}it.gems=(Array.isArray(o.gems)?o.gems:[]).filter(k=>gp(k)).slice(0,it.sock);const r=mk(it);if(r.enh)enhApply(r);return r}
async function fleaLoad(){const m=window.SUPA&&window.SUPA.market;if(!m)return;FM.loading=true;
 try{const got=await m.claim();if(got>0){S.btn+=got;toast(`<p class="good">Your flea market sales earned you ${got.toLocaleString()} buttons!</p>`)}FM.rows=await m.list();FM.mine=await m.mine();FM.err=''}catch(e){FM.err='The flea market is closed right now. Try again in a moment.'}
 FM.loading=false;if(!FM.watch){FM.watch=true;try{m.watch(()=>{clearTimeout(FM.t);FM.t=setTimeout(()=>{if(S&&S.view==='flea')fleaLoad()},1200)})}catch(e){}}if(S&&S.view==='flea')render()}
function fleaH(){const tab=S.fleaTab||'browse',on=!!(window.SUPA&&window.SUPA.market),me=on?window.SUPA.uid:'';
 const head=`<div class="ph"><h1>The Flea Market</h1><div class="seg"><button data-a="tab" data-v="fleaTab:browse" aria-pressed="${tab==='browse'}">Browse</button><button data-a="tab" data-v="fleaTab:sell" aria-pressed="${tab==='sell'}">Sell</button><button data-a="tab" data-v="fleaTab:mine" aria-pressed="${tab==='mine'}">My listings</button></div></div>
 <p class="soft" style="margin:-6px 0 14px">"Everything here was owned by someone else first. Some of them still want it back." · Haggle Hagglesworth, market warden</p>`;
 if(!on)return head+`<div class="card pad"><b>The flea market is only open in the online Shire.</b><p class="soft" style="margin:6px 0 0">Play at evenrg94.github.io/shire-of-minor-peril and sign in to buy and sell items with every other player.</p></div>`;
 if(FM.err)return head+`<div class="card pad"><p class="dmg" style="margin:0">${FM.err}</p><div class="actbar"><button class="btn" data-a="fleareload">Try again</button></div></div>`;
 if(FM.loading&&!FM.rows.length&&!FM.mine.length)return head+'<div class="card empty">Unpacking the stalls…</div>';
 if(tab==='browse'){const rows=FM.rows.filter(r=>r.seller!==me).map(r=>({r,it:cleanItem(r.item)})).filter(x=>x.it);
  return head+(rows.length?`<div class="list">${rows.map(({r,it})=>it.gem?`<div class="it"><div class="ith"><div class="itb">${gdot(it.gem,22)}<span><b>${gname(it.gem)}</b><span class="soft">Gem · sold by ${esc(String(r.seller_name||'Someone').slice(0,24))}</span></span></div><button class="btn sm pri" data-a="fbuy" data-v="${+r.id}" ${S.btn<r.price||hc('hardcore')?'disabled':''}>${ic('coin')}${(+r.price).toLocaleString()}</button></div></div>`:itemRow(it,{quick:`<button class="btn sm pri" data-a="fbuy" data-v="${+r.id}" ${S.btn<r.price||hc('hardcore')?'disabled':''}>${ic('coin')}${(+r.price).toLocaleString()}</button>`},`<div class="soft">Sold by ${esc(String(r.seller_name||'Someone').slice(0,24))}</div><div>${cmp(it)}</div>`).replace('data-a="exp" data-v="'+it.id+'"','data-a="exp" data-v="fm'+r.id+'"').replace('class="it ','class="it '+(openItem==='fm'+r.id?'open ':''))).join('')}</div>`:'<div class="card empty">Nothing for sale right now. Be the first: open the Sell tab.</div>')}
 if(tab==='sell'){const act=FM.mine.filter(r=>!r.buyer).length;
  const gs=Object.keys(S.gems||{}).filter(k=>S.gems[k]>0&&gp(k));return head+(gs.length?`<h3 class="sh">Gems</h3><div class="list" style="margin-bottom:14px">${gs.map(k=>`<div class="it"><div class="ith"><div class="itb">${gdot(k,22)}<span><b>${gname(k)} ×${S.gems[k]}</b></span></div><div class="drow" style="margin:0"><input type="number" class="num" id="fpg-${k.replace(':','-')}" min="1" value="${60*GV[gp(k).i]}" aria-label="Price in buttons" style="max-width:110px"><button class="btn sm pri" data-a="fsellg" data-v="${k}" ${act>=FMAX?'disabled':''}>List one</button></div></div></div>`).join('')}</div><h3 class="sh">Gear</h3>`:'')+`<p class="soft" style="margin:-4px 0 12px">Pick an item from your bag, set a price, and list it. Everyone online can buy it, and the buttons come to you automatically. You can have up to ${FMAX} items listed (now ${act}).</p>`+(S.bag.length?`<div class="list">${S.bag.map(it=>itemRow(it,{quick:''},`<div class="drow"><input type="number" class="num" id="fp-${it.id}" min="1" max="10000000" value="${Math.max(1,it.v*2)}" aria-label="Price in buttons"><button class="btn pri" data-a="fsell" data-v="${it.id}" ${act>=FMAX?'disabled':''}>List for sale</button></div>`)).join('')}</div>`:'<div class="card empty">Your bag is empty. Go hit something until it drops loot.</div>')}
 const act=FM.mine.filter(r=>!r.buyer),sold=FM.mine.filter(r=>r.buyer);
 return head+`<h3 class="sh">For sale (${act.length})</h3>${act.length?`<div class="list">${act.map(r=>{const it=cleanItem(r.item);return it?`<div class="it"><div class="ith"><div class="itb">${it.gem?gdot(it.gem,22):itemIco(it)}<span><b class="r-${it.r||'magic'}">${it.gem?gname(it.gem):enm(it)}</b><span class="soft">${(+r.price).toLocaleString()} buttons</span></span></div><button class="btn sm" data-a="fcancel" data-v="${+r.id}">Take back</button></div></div>`:''}).join('')}</div>`:'<div class="card empty">Nothing listed.</div>'}
 <h3 class="sh" style="margin-top:14px">Sold</h3>${sold.length?`<div class="list">${sold.slice(0,20).map(r=>{const it=cleanItem(r.item);return it?`<div class="it"><div class="ith"><div class="itb">${it.gem?gdot(it.gem,22):itemIco(it)}<span><b class="r-${it.r||'magic'}">${it.gem?gname(it.gem):enm(it)}</b><span class="soft">Sold for ${(+r.price).toLocaleString()} buttons</span></span></div></div></div>`:''}).join('')}</div>`:'<div class="card empty">No sales yet.</div>'}`}
async function fleaBuy(id){const m=window.SUPA&&window.SUPA.market,r=FM.rows.find(x=>+x.id===+id);if(!m||!r||FM.busy)return;if(hc('hardcore')){toast('<p>Hardcore: no trading this run.</p>');return}
 if(S.btn<r.price){toast('<p>Not enough buttons.</p>');return}if(S.bag.length>=bagMax()){toast('<p>Your bag is full.</p>');return}
 FM.busy=true;S.btn-=r.price;render();try{const raw=await m.buy(+id);const it=cleanItem(raw);if(it&&it.gem){S.gems=S.gems||{};S.gems[it.gem]=(S.gems[it.gem]||0)+1;toast(`<p class="good">Bought a ${gname(it.gem)}!</p>`)}else{if(it)addItem(it);toast(`<p class="good">Bought ${it?nm(it):'it'}!</p>`)}}catch(e){S.btn+=r.price;toast('<p>Someone else bought it first. Your buttons are back.</p>')}FM.busy=false;await fleaLoad();render()}
async function fleaSell(id){const m=window.SUPA&&window.SUPA.market,i=S.bag.findIndex(x=>x.id===id);if(!m||i<0||FM.busy)return;const p=clampN((document.getElementById('fp-'+id)||{}).value,1,10000000);
 const it=S.bag[i];FM.busy=true;S.bag.splice(i,1);render();try{const{id:_,...item}=it;await m.create(item,p,String(S.name).slice(0,24)||'Someone');toast(`<p>Listed ${nm(it)} for ${p.toLocaleString()} buttons.</p>`)}catch(e){S.bag.push(it);toast('<p>Listing failed. The item is back in your bag.</p>')}FM.busy=false;await fleaLoad();render()}
async function fleaCancel(id){const m=window.SUPA&&window.SUPA.market;if(!m||FM.busy)return;FM.busy=true;try{const raw=await m.cancel(+id);const it=cleanItem(raw);if(it&&it.gem){S.gems[it.gem]=(S.gems[it.gem]||0)+1;toast(`<p>${gname(it.gem)} is back in your pouch.</p>`)}else if(it){addItem(it);toast(`<p>${nm(it)} is back in your bag.</p>`)}else toast('<p>Too late, it already sold!</p>')}catch(e){toast('<p>That didn\'t work. Try again.</p>')}FM.busy=false;await fleaLoad();render()}
async function fleaSellGem(k){const m=window.SUPA&&window.SUPA.market;if(!m||FM.busy||!gp(k)||!(S.gems[k]>0))return;const p=clampN((document.getElementById('fpg-'+k.replace(':','-'))||{}).value,1,10000000);
 FM.busy=true;S.gems[k]--;render();try{await m.create({gem:k},p,String(S.name).slice(0,24)||'Someone');toast(`<p>Listed a ${gname(k)} for ${p.toLocaleString()} buttons.</p>`)}catch(e){S.gems[k]++;toast('<p>Listing failed. The gem is back in your pouch.</p>')}FM.busy=false;await fleaLoad();render()}
// ---------- world map + interior zones ----------
const SUBZ={
 meadow:[{id:'hills',n:'Grassy Hills',d:'Rolling hills of angry flora. A gentle place to start dying.',lv:0,w:[4,1,1]},
  {id:'pond',req:2,n:'Goose Pond',d:'Wall-to-wall geese. Champions nest here, and they remember faces.',lv:1,w:[1,4,1],ch:.22,tag:'More Champions'},
  {id:'trail',n:'Tourist Trail',d:'The tourists became slimes. Their pockets are still full.',lv:0,w:[1,1,4],btn:1.6,tag:'+60% buttons'}],
 laundry:[{id:'dryer',n:'Dryer Row',d:'Fifty dryers spinning. None of them are plugged in.',lv:0,w:[1,4,1]},
  {id:'lost',n:'Lost and Found',d:'Mountains of lint. Things glitter in it. Some of them blink.',lv:1,w:[1,1,4],mf:60,tag:'Better loot'},
  {id:'back',req:5,n:'The Back Room',d:'Employees only. Employees missing. Socks brooding.',lv:2,w:[4,1,1],ch:.2,tag:'Hard · more Champions'}],
 tax:[{id:'wait',n:'The Waiting Room',d:'Plastic chairs, flickering lights, and middle management.',lv:0,w:[1,1,4]},
  {id:'files',n:'Filing Cabinets',d:'Forms that fill themselves out. Using you.',lv:1,w:[1,4,1]},
  {id:'audit',req:7,n:'The Audit Wing',d:'Goblin Auditors patrol here, keys jangling.',lv:2,w:[5,1,1],ch:.16,tag:'Key Made of Spite'}],
 queue:[{id:'front',n:'Front of the Line',d:'So close to the counter you can smell the paperwork.',lv:0},
  {id:'mid',n:'The Middle',d:'Nobody remembers joining. Nobody remembers anything.',lv:1,ch:.16},
  {id:'rear',req:16,n:'The Very Back',d:'The oldest, angriest queuers. Some are mostly skeleton.',lv:3,ch:.24,mf:80,tag:'Hardest · best loot'}]
};
const LOCS=[
 {id:'town',n:'Pumpernickel Village',s:'Village',k:'town',x:200,y:216},
 {id:'camp',n:'The Campground',s:'Campground',k:'camp',x:132,y:262},
 {id:'meadow',n:'The Suspicious Meadow',s:'Meadow',k:'zone',x:96,y:318},
 {id:'laundry',n:'The Haunted Laundromat',s:'Laundromat',k:'zone',x:290,y:300},
 {id:'socks',n:'The Sock Catacombs',s:'Catacombs',k:'dun',x:350,y:372},
 {id:'tax',n:'The Goblin Tax Office',s:'Tax Office',k:'zone',x:300,y:140},
 {id:'vault',n:'The Audit Vaults',s:'Vaults',k:'dun',x:356,y:58},
 {id:'lair',n:'The Lair of Grumblesnatch',s:'Lair',k:'zone',x:66,y:92},
 {id:'queue',n:'The Endless Queue',s:'Queue',k:'zone',x:186,y:56},
 {id:'pantry',n:'The Bottomless Pantry',s:'Pantry',k:'dun',x:42,y:214},
 {id:'arena',n:'The Arena',s:'Arena',k:'arena',x:114,y:186},
 {id:'abyss',n:'The Abyss',s:'Abyss',k:'abyss',x:206,y:388},
 {id:'mob',n:'Gutterborough',s:'Gutterborough',k:'zone',x:44,y:358}
];
const subOf=(z,s)=>(SUBZ[z]||[]).find(x=>x.id===s)||null;
const wpick=(a,w)=>{if(!w)return pick(a);let t=w.reduce((x,y)=>x+y,0),r=Math.random()*t;for(let i=0;i<a.length;i++){r-=w[i]||0;if(r<0)return a[i]}return a[a.length-1]};
function locLock(L){if(isMod)return'';const rg=REG.find(r=>r.id===L.reg);if(rg&&regLock(rg))return regLock(rg);const z=ZN.find(x=>x.id===L.id),g=DUN.find(x=>x.id===L.id);
 if(z)return S.lv<z.lv?`Level ${z.lv}`:z.boss&&!S.key?'Needs a Key Made of Spite (Goblin Auditors in the Tax Office drop it)':z.post&&!S.won?'Beat Grumblesnatch':'';
 if(g)return S.lv<g.lv?`Level ${g.lv}`:'';if(L.k==='abyss')return S.lv<ABYLV?`Level ${ABYLV}`:'';return''}
const MAPART=(()=>{const tr=[[30,150],[48,168],[140,96],[158,110],[250,92],[262,108],[240,250],[228,266],[150,262],[140,282],[330,220],[346,236],[20,280],[34,296],[380,150],[372,170],[120,380],[300,400],[260,360],[96,414],[180,300],[320,270],[100,250]];
 const roads=LOCS.filter(l=>l.id!=='town').map(l=>`<path d="M200 216Q${(200+l.x)/2+((l.y>216)?18:-18)} ${(216+l.y)/2} ${l.x} ${l.y}" class="mroad"/>`).join('');
 return`<svg viewBox="0 0 400 430" class="wsvg" aria-hidden="true"><defs><radialGradient id="mglow" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#1b2418"/><stop offset="1" stop-color="#0a0d0a"/></radialGradient><radialGradient id="abg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="430" fill="url(#mglow)"/>
 <path d="M-10 132Q80 120 130 150T250 250T410 262" class="mriver"/><path d="M-10 132Q80 120 130 150T250 250T410 262" class="mriver2"/>
 <path d="M20 70l26-40 26 40zM40 82l30-50 30 50zM84 74l22-34 22 34z" class="mmtn"/><path d="M150 40l20-30 20 30zM196 36l16-24 16 24z" class="mmtn"/>
 ${roads}
 <g transform="translate(132 262)"><path d="M-16 6l10-16 10 16z" class="mcottage"/><path d="M4 6l7-10 4 6 4-4 3 8z" class="k-fire"/><path d="M-20 6h44" class="mline"/></g>
 <g transform="translate(44 358)"><path d="M-22 6v-10l7-6 7 6v10zM-4 6v-14l8-7 8 7v14zM14 6v-8l6-5 6 5v8z" class="mcottage"/><path d="M-26 6h56" class="mline"/><path d="M-12 -14v-6M22 -6v-6" class="mline"/><path d="M-12 -20q-3-4 0-8q3 4 0 8zM22 -12q-3-4 0-8q3 4 0 8z" class="k-fire"/></g>
 ${tr.map(([x,y])=>`<path d="M${x} ${y}l6-14 6 14z" class="mtree"/>`).join('')}
 <g transform="translate(200 216)"><rect x="-22" y="-8" width="16" height="14" class="mhouse"/><path d="M-24 -8l10-10 10 10z" class="mroof"/><rect x="2" y="-12" width="18" height="18" class="mhouse"/><path d="M0 -12l11-11 11 11z" class="mroof"/><rect x="-16" y="-3" width="4" height="4" class="mwin"/><rect x="8" y="-6" width="5" height="5" class="mwin"/><path d="M-4 6v-24M-4 -18l8 3-8 3" class="mline"/></g>
 <g transform="translate(96 318)"><path d="M-22 6q22-14 44 0" class="mhill"/><circle cx="-8" cy="-2" r="3" class="mflower"/><circle cx="6" cy="-4" r="3" class="mflower"/><path d="M12 -8q-2-10 6-14m0 0l5 1-5 3" class="mline"/><path d="M8 -6q2-6 10-4" class="mline"/></g>
 <g transform="translate(290 300)"><rect x="-18" y="-16" width="36" height="24" class="mbld"/><circle cx="-6" cy="-3" r="6" class="mglass"/><circle cx="8" cy="-3" r="6" class="mglass"/><path d="M-20 -16h40" class="mline"/><path d="M14 -26q4-6 0-10" class="mghost"/></g>
 <g transform="translate(350 372)"><path d="M-14 8v-12a14 14 0 0 1 28 0v12z" class="mcrypt"/><path d="M-6 8v-8a6 6 0 0 1 12 0v8" class="mdark"/></g>
 <g transform="translate(300 140)"><path d="M-22 -10l22-12 22 12z" class="mroof2"/><rect x="-20" y="-10" width="40" height="22" class="mbld"/><path d="M-12 -8v18M-4 -8v18M4 -8v18M12 -8v18" class="mline"/><path d="M0 -22v-10l8 3-8 3" class="mline"/></g>
 <g transform="translate(356 58)"><circle r="14" class="mvault"/><circle r="8" class="mline" fill="none"/><path d="M0 -8v16M-8 0h16" class="mline"/></g>
 <g transform="translate(66 92)"><path d="M-26 12l26-34 26 34z" class="mmtn2"/><path d="M-8 12v-8a8 8 0 0 1 16 0v8z" class="mdark"/><path d="M4 -24q6-8 0-16q-6-8 2-14" class="msmoke"/></g>
 <g transform="translate(186 56)">${rep(7,i=>`<circle cx="${-24+i*8}" cy="${-4+((i%2)*2)}" r="3" class="mppl"/><path d="M${-24+i*8} ${-1+((i%2)*2)}v8" class="mline"/>`)}<rect x="30" y="-10" width="10" height="16" class="mbld"/></g>
 <g transform="translate(42 214)"><rect x="-14" y="-8" width="28" height="18" class="mcottage"/><path d="M-17 -8l17-14 17 14z" class="mroof"/><rect x="-4" y="0" width="8" height="10" class="mdark"/><path d="M8 -16v-8" class="mline"/><path d="M8 -26q4-6 0-10" class="msmoke"/></g>
 <g transform="translate(114 186)"><ellipse rx="22" ry="12" class="marena"/><ellipse rx="13" ry="6" class="mdark"/><path d="M-22 0v6a22 12 0 0 0 44 0v-6" class="mline" fill="none"/></g>
 <g transform="translate(206 388)"><ellipse rx="40" ry="18" fill="url(#abg)"/><path d="M-30 0l10-4 6 5 8-7 7 6 9-5 6 4 12-1-10 4-7-2-9 5-8-5-7 6-6-5-9 3z" class="mcrack"/></g>
 </svg>`})();
function worldH(){return`<div class="ph"><h1>The Shire, after dark</h1><span class="soft">Tap a place to go there</span></div>
 <div class="wmap">${MAPART}${LOCS.map(L=>{const lk=locLock(L);return`<button class="mk ${lk?'lk':''} mk-${L.k}" style="left:${L.x/4}%;top:${L.y/4.3}%" data-a="loc" data-v="${L.id}" aria-label="${L.n}${lk?`, locked: ${lk}`:''}"><span class="dot"></span><span class="lbl">${lk?ic('lock'):''}${L.s}</span></button>`}).join('')}</div>
 <p class="soft" style="margin-top:12px">${pick(FACT)} Adventures are unlimited. Sleep (in the ⋯ menu) to heal up and start a new day.</p>`}
function dunCardH(g){const lock=S.lv<g.lv&&!isMod,sel=(S.dsel||{})[g.id]||0;
 return`<div class="card pad"><p style="margin-top:0">Five rooms of elite monsters, then <b>${g.b[0]}</b>, who throws a tantrum at half health. HP does not refill between rooms. Clear a difficulty to open the next. Monsters in here have extra HP based on your gear: about ×2 for a typically geared hero of your level (currently ×${dunHPM()} for you).</p><p class="soft">Monster level ${g.ml[0]}–${g.ml[1]} on Normal. Legendaries here: <span class="r-unique">${UNQ.filter(u=>u.dun===g.id).map(u=>u.name).join(', ')}</span></p>
 ${lock?`<span class="lock">${ic('lock')}Requires level ${g.lv}</span>`:`<div class="drow"><select data-c="dsel" data-v="${g.id}" aria-label="Difficulty for ${g.n}">${DIFF.map((df,i)=>{const open=i===0||isMod||(S.clears[g.id+':'+(i-1)]||0)>0,c=S.clears[g.id+':'+i]||0;return`<option value="${i}" ${open?'':'disabled'} ${+sel===i?'selected':''}>${df.n}${c?` · cleared ×${c}`:open?'':' · locked'}</option>`}).join('')}</select><button class="btn pri" data-a="dun" data-v="${g.id}">Enter</button></div><div class="actbar drun">${dunRunBtns('dun',g.id)}</div>`}</div>`}
function locH(L){const back=`<button class="btn sm ghost" data-a="locback">← ${(REG.find(r=>r.id===L.reg)||{n:'Map'}).n}</button>`,lk=locLock(L),z=ZN.find(x=>x.id===L.id),g=DUN.find(x=>x.id===L.id);
 const head=(sc,sub)=>`<div class="ph" style="margin-bottom:10px"><div>${back}<h1 style="margin-top:4px">${L.n}</h1>${sub?`<span class="soft">${sub}</span>`:''}</div></div>${sc?`<div class="card" style="overflow:hidden;margin-bottom:14px">${sc.replace('<svg','<svg style="display:block;width:100%;height:auto"')}</div>`:''}`;
 if(L.k==='town')return head(townArt(),'Population: fewer than last week')+townH();
 if(L.k==='camp')return head('','Rest, cook, and build yourself somewhere to sleep')+campH();
 if(L.k==='arena')return head('',' ')+arenaH();
 if(L.k==='abyss')return head(scene('dungeon'),'A crack in the world. It goes down forever.')+abyssCard();
 if(g)return head(scene('dungeon'),`Dungeon · level ${g.lv}+`)+dunCardH(g);
 if(!z)return head('','')+'<p>Nothing here.</p>';
 if(z.mob&&!lk)return head(mobScene(mobStage()),`Mob zone · monsters match your level (${z.lv}+)`)+mobH(z);
 const subTxt=z.ml?`Monster level ${z.ml[0]}–${z.ml[1]}`:z.boss?'Boss · level 10':'Monsters match your level';
 if(lk)return head(sceneOf(z.id),subTxt)+`<div class="card pad"><span class="lock">${ic('lock')}${lk==='Needs the key'?'Locked. Goblin Auditors in the Tax Office\'s Audit Wing carry the Key Made of Spite.':lk==='Beat Grumblesnatch'?'Opens after you defeat Grumblesnatch.':`Requires ${lk.toLowerCase()}.`}</span><p style="margin-bottom:0">${z.d}</p></div>`;
 if(z.boss)return head(sceneOf(z.id),subTxt)+`<div class="card pad"><p style="margin-top:0">${z.d}</p>${S.bossDay===today()&&!isMod?'<p class="soft">Grumblesnatch is sulking. Come back tomorrow.</p>':''}<button class="btn pri" data-a="go" data-v="lair" ${S.bossDay===today()&&!isMod?'disabled':''}>Face Grumblesnatch</button></div>`;
 const subs=SUBZ[z.id]||[];const base=z.ml||[S.lv,S.lv+2];
 return head(sceneOf(z.id),subTxt)+`<p style="margin:-4px 0 12px">${z.d}</p><div class="list">${subs.map(s=>`<div class="card pad sub"><div class="skh"><b class="hand" style="font-size:19px">${s.n}</b>${s.tag?`<span class="tag hot">${s.tag}</span>`:''}</div><div class="soft">${s.boss?`Boss · level ${base[0]+s.lv+2}–${base[1]+s.lv+2}`:`Monster level ${base[0]+s.lv}–${base[1]+s.lv}`}</div><p style="margin:6px 0 0">${s.d}</p>
  ${subLock(z,s)?`<div class="actbar"><span class="lock">${ic('lock')}${subLock(z,s)}</span></div></div>`:`<div class="actbar"><button class="btn pri" data-a="go" data-v="${z.id}:${s.id}" ${S.adv<1&&!M('inf')||S.hp<=0?'disabled':''}>${s.boss?`Fight ${s.boss[0].split(',')[0]}`:'Explore'}</button>${s.boss?'':runBtns(z.id+':'+s.id)}</div></div>`}`).join('')}</div>${keysH()}`}

const townArt=()=>`<svg viewBox="0 0 400 170" aria-hidden="true"><rect width="400" height="170" fill="#0e0b0d"/>${rep(18,i=>`<circle cx="${(i*71)%400}" cy="${(i*23)%50+6}" r="1.2" fill="#ece4dc" opacity=".6"/>`)}<rect y="140" width="400" height="30" fill="#1a1416"/><path d="M0 140H400" class="mline"/>
<g transform="translate(200 140)"><rect x="-46" y="-62" width="92" height="62" class="mcottage"/><path d="M-54 -60l54-34 54 34z" class="mroof"/><rect x="-10" y="-30" width="20" height="30" class="mdark"/><circle cy="-74" r="8" class="mvault"/><path d="M0 -74v-5M0 -74l4 2" class="mline"/>${[-34,-20,14,28].map(x=>`<rect x="${x}" y="-50" width="8" height="12" class="mwin"/>`).join('')}<path d="M0 -94v-16l12 4-12 4" class="mline"/></g>
<g transform="translate(70 140)"><path d="M-34 -36h68l-6 10h-56z" fill="#5a1820" stroke="#ece4dc" stroke-width="1.6"/><path d="M-28 -26v26M28 -26v26M-30 -12h60" class="mline"/><circle cx="-12" cy="-16" r="4" class="mflower"/><circle cx="2" cy="-16" r="4" fill="#ffcf6b"/><circle cx="16" cy="-16" r="4" class="mglass"/></g>
<g transform="translate(330 140)"><path d="M-34 -36h68l-6 10h-56z" fill="#2f4a3a" stroke="#ece4dc" stroke-width="1.6"/><path d="M-28 -26v26M28 -26v26M-30 -12h60" class="mline"/><rect x="-18" y="-22" width="10" height="8" class="mbld"/><path d="M4 -22l6 8h-12z" class="mvault"/><path d="M18 -22v8" class="mline"/></g>
<g transform="translate(130 140)">${spr('doug2',30).replace('<svg','<svg x="-8" y="-46" width="30" height="46"')}</g></svg>`;
function townH(){const sec=(t,rows)=>`<h3 class="sh" style="margin:16px 0 8px">${t}</h3><div class="people">${rows.map(([i,n,d,a,v])=>`<button class="card pad townb" data-a="${a}" data-v="${v||''}">${ic(i)}<span><b>${n}</b><span class="soft">${d}</span></span></button>`).join('')}</div>`;
 const y=story(),bn=(S.bounty&&S.bounty.list||[]).length;
 return sec('Market Square',[['shop','Gerald\'s Discount Everything','Potions and fresh gear, restocked every morning. Gerald does not blink.','view','shop'],['coin','The Flea Market','Buy and sell items with every other player in the Shire.','view','flea'],['gem','Mr. Knickknack\'s Emporium','Ultra Rare curios. Accepts only Mr. Knickknacks.','view','emporium'],['gem','Grizelda\'s Gem Grinder','Socket gems into gear, combine them, drill new sockets.','view','gems'],['skills','Dennis\'s Grim Forge','Enhance gear up to +10. Salvage junk into scrap.','view','forge']])
 +sec('Town Hall',[['story','The Mayor\'s Office',CH[y.mq.ch]?`Main quest: ${CH[y.mq.ch].t}`:'The story is finished. The Mayor still talks.','townv','story:main'],['bolt','The Bounty Board','Daily bounties and side jobs for buttons and sigils.','townv','story:bounty'],['hero','The Hall of Fame','Leaderboards: who is strongest, richest, and most dead.','view','lb'],['story','Odd Jobs','Side quests from the locals.','townv','story:side'],['hero','The Deed Poll Office','Change your name. Free. The clerk is bored.','renmgo']])
 +sec('Around town',[['bag','Morticia\'s Adoption Crypt','Pets. Mostly alive.','townpets'],['skills','The Reincarnation Office','Ascend once you reach level 35.','view','asc'],['chat','The Town Crier','News and the world chat.','view','chat'],['coin','The Campground','Rest and build a home. Just south of the village.','loc','camp']])}
// Gear screen: paper doll + inventory + auto-equip
const GSLOT={weapon:'Weapon',offhand:'Off-hand',head:'Hat',body:'Body',legs:'Pants',neck:'Necklace',ear:'Earrings',ring1:'Ring',ring2:'Ring',trinket:'Trinket'};
const GLEFT=['head','ear','neck','body','legs'],GRIGHT=['weapon','offhand','ring1','ring2','trinket'];
const k2s=k=>k==='ring1'||k==='ring2'?'ring':k;
function slotFor(it){if(it.slot!=='ring')return it.slot;if(!S.eq.ring1)return'ring1';if(!S.eq.ring2)return'ring2';return powWith('ring1',it)>=powWith('ring2',it)?'ring1':'ring2'}
// One number for "how strong is this loadout", from the derived stats.
function gearPow(d){d=d||D();
 const melee=(d.dmin+d.dmax)/2,cast=(3+Math.max(d.st.weird,d.st.sass)*.6+S.lv)*d.sp;
 const off=Math.max(melee,cast*.9)*(1+d.crit/100)*(1+d.dbl/100)*(1+d.ls/250);
 const def=d.hp/(1-d.red)/(1-d.dodge/100)*(1+d.hpr/20)*(1+d.refl/300)+d.mp*.4;
 return Math.round(Math.sqrt(off*def)*10+d.mf*.05+d.gf*.05)}
// Score the loadout as if `it` were in `slot` (it may be null).
function powWith(slot,it){const o=S.eq[slot];S.eq[slot]=it;let p;try{p=gearPow()}finally{S.eq[slot]=o}return p}
function gearDelta(it){return powWith(slotFor(it),it)-gearPow()}
function autoEquip(){const before=gearPow(),changed=[];let room=bagMax()-S.bag.length;
 for(let pass=0;pass<3;pass++){let any=false;
  for(const s in GSLOT){let best=S.eq[s],bp=powWith(s,best);
   for(const it of S.bag){if(it.slot!==k2s(s)||!canEq(it))continue;const p=powWith(s,it);if(p>bp){bp=p;best=it}}
   if(best!==S.eq[s]&&S.bag.length+(S.eq[s]?1:0)-1<=bagMax()-((S.eq[s]&&S.eq[s].mods&&S.eq[s].mods.bag)||0)+((best.mods&&best.mods.bag)||0)){const i=S.bag.indexOf(best);S.bag.splice(i,1);if(S.eq[s])S.bag.push(S.eq[s]);S.eq[s]=best;changed.push(best);any=true}}
  if(!any)break}
 const fin=changed.filter(it=>Object.values(S.eq).includes(it));clamp();
 return{before,after:gearPow(),items:[...new Set(fin)]}}
const AUTOQ=['Your hero is now dressed by an algorithm. It has no taste, only math.','Optimal. Joyless, but optimal.','Your old gear goes into the bag, quietly sobbing.','Fashion is dead. Damage numbers are forever.','The math has spoken. The math is wearing a cursed hat.'];

function dollSlot(s){const it=S.eq[s],sel=S.gearF===s;
 if(!it)return`<button class="dslot empty ${sel?'on':''}" data-a="gearf" data-v="${s}" aria-pressed="${sel}"><span class="dsl">${ico(s)}${GSLOT[s]}</span><span class="soft">Empty</span></button>`;
 const main=it.slot==='weapon'?`${it.min}–${it.max} dmg`:it.armor?`${it.armor} armor`:`${Object.keys(it.mods).length} propert${Object.keys(it.mods).length===1?"y":"ies"}`;
 return`<button class="dslot r-b-${it.r} ${sel?'on':''}" data-a="gearf" data-v="${s}" aria-pressed="${sel}"><span class="dsl">${ico(s)}${GSLOT[s]}</span><span class="dpico">${itemIco(it)}</span><b class="r-${it.r} ${it.enh>=7?'eglow':''}">${enm(it)}</b><span class="soft">${main}${it.sock?` · ${(it.gems||[]).length}/${it.sock} gems`:''}</span></button>`}
function selPanel(){const s=S.gearF;if(!s||s==='all'||!GSLOT[s])return'';const it=S.eq[s];
 if(!it)return`<div class="card pad selp"><b>${GSLOT[s]}</b> <span class="soft">· nothing equipped. Your ${SLOTN[k2s(s)].toLowerCase()} items are listed below.</span></div>`;
 return`<div class="card pad selp r-b-${it.r}"><div class="skh"><b class="r-${it.r} ${it.enh>=7?'eglow':''}">${enm(it)}</b><span class="soft">${RL[it.r]} ${GSLOT[s].toLowerCase()}</span></div>
 <div class="props">${it.slot==='weapon'?`<span>Damage ${it.min}–${it.max}</span>`:''}${it.armor?`<span>Armor ${it.armor}</span>`:''}${Object.entries(it.mods).map(([k,v])=>`<span class="r-magic">${fm(k,v)}</span>`).join('')}</div>${sockLine(it)}
 ${FL[it.name]||MFL[it.name]?`<div class="soft" style="font-style:italic">${FL[it.name]||MFL[it.name]}</div>`:''}${it.set?setPanel(it):''}
 <div class="wrapb"><button class="btn sm" data-a="uneq" data-v="${s}">Unequip</button><button class="btn sm" data-a="gopen" data-v="${it.id}">${ic('gem')}Gems</button><button class="btn sm" data-a="fopen" data-v="${it.id}">Enhance</button></div></div>`}
function gearH(){const d=D(),f=S.gearF||'all',pw=gearPow(d);
 const sets=Object.entries(d.cnt).map(([k,n])=>{const s=SETS[k];return`<div style="padding:10px 0;border-top:1px solid var(--line)"><b class="r-set">${s.n}</b> <span class="soft">${n} of ${s.items.length} worn</span>${Object.entries(s.bon).map(([q,b])=>`<div class="${n>=+q?'good':'soft'}" style="font-size:14px">${q} pieces: ${Object.entries(b).map(([k,v])=>fm(k,v)).join(', ')}</div>`).join('')}</div>`}).join('');
 const gear=S.bag.filter(x=>f==='all'||x.slot===k2s(f)).map(it=>[it,canEq(it)?gearDelta(it):-1e9]);
 gear.sort((a,b)=>b[1]-a[1]||RORD[a[0].r]-RORD[b[0].r]);
 const ups=S.bag.filter(it=>canEq(it)&&gearDelta(it)>0).length;
 const tag=(it,dl)=>!canEq(it)?`<span class="cmp down">Lv ${it.req}<span class="pwl"> needed</span></span>`:dl>0?`<span class="cmp up">▲ ${dl}<span class="pwl"> power</span></span>`:dl<0?`<span class="cmp down">▼ ${-dl}<span class="pwl"> power</span></span>`:'<span class="soft">Same<span class="pwl"> power</span></span>';
 const doll=`<div class="card pad doll">
  <div class="dhead"><div><h3 style="margin:0">${esc(S.name)}</h3><span class="soft">Level ${S.lv} ${CLS[S.cls].n}</span></div><div class="gpow"><span class="soft">Gear power</span><b>${pw.toLocaleString()}</b></div></div>
  <div class="dgrid"><div class="dcol">${GLEFT.map(dollSlot).join('')}</div>
   <div class="dmid">${heroSpr(S.cls,180,S.eq)}${auraLabel(S.eq)?`<div class="aura-l">${auraLabel(S.eq)}</div>`:''}
    <div class="dstat"><span>${d.dmin}–${d.dmax} dmg</span><span>${d.armor} armor</span><span>${d.hp} HP</span><span>${d.crit}% crit</span></div></div>
   <div class="dcol">${GRIGHT.map(dollSlot).join('')}</div></div>${selPanel()}
  <div class="actbar" style="justify-content:center"><button class="btn pri" data-a="autoeq" ${ups?'':'disabled'}>${ic('bolt')}Auto-equip strongest${ups?` · ${ups} upgrade${ups>1?'s':''}`:''}</button></div>
  ${ups?'':'<p class="soft" style="text-align:center;margin:6px 0 0">You are already wearing your strongest gear.</p>'}</div>`;
 const fl=[['all','All'],['weapon','Weapons'],['offhand','Off-hands'],['head','Hats'],['body','Body'],['legs','Pants'],['neck','Necklaces'],['ear','Earrings'],['ring1','Rings'],['trinket','Trinkets']];
 const inv=`<div class="ph" style="margin-top:18px"><h2 style="margin:0">Inventory</h2><span class="soft">${S.bag.length} / ${bagMax()} items</span></div>
  <div class="tools"><div class="chipsrow">${fl.map(([k,n])=>`<button data-a="gearf" data-v="${k}" aria-pressed="${f===k||(k==='ring1'&&f==='ring2')}">${n}</button>`).join('')}</div></div>
  ${gear.length?`<div class="list">${gear.map(([it,dl])=>itemRow(it,{quick:`${tag(it,dl)}<button class="btn sm ${dl>0?'pri':''}" data-a="eq" data-v="${it.id}" ${canEq(it)?'':'disabled'}>Equip</button>`,more:`<button class="btn sm" data-a="sell" data-v="${it.id}">Sell for ${it.v}</button><button class="btn sm" data-a="salv" data-v="${it.id}">Salvage · +${salv(it)} scrap</button><button class="btn sm" data-a="fopen" data-v="${it.id}">Enhance</button><button class="btn sm" data-a="stash" data-v="${it.id}">Move to stash</button>`},`<div>${cmp(it)}</div>`)).join('')}</div>`:`<div class="card empty">${f==='all'?'No gear in your bag. Monsters drop it, usually while dying.':`No ${SLOTN[k2s(f)].toLowerCase()} items in your bag.`}</div>`}`;
 return doll+inv+`<div class="card pad" style="margin-top:14px"><h3 style="margin-bottom:6px">Set bonuses</h3>${sets||'<p class="soft" style="margin:0">Wear two or more pieces of a green Set item to unlock its bonuses.</p>'}</div>`}

function gearAct(a,v){
 if(a==='gearf'){S.gearF=S.gearF===v&&v!=='all'?'all':v;return}
 if(a==='autoeq'){const sb0=gearFx(S.eq).setN,r=autoEquip();
  if(!r.items.length){toast('<p>Nothing in your bag beats what you are wearing.</p>');return}
  const top=r.items.slice().sort((a,b)=>RORD[a.r]-RORD[b.r])[0];
  if(top&&(top.r==='raid'||top.r==='unique'||top.r==='set'||top.enh>=4))setTimeout(()=>powerUp(top,sb0),60);
  toast(`<p><b>Equipped ${r.items.length} item${r.items.length>1?'s':''}.</b> Gear power ${r.before.toLocaleString()} → ${r.after.toLocaleString()}.</p><p class="soft">${pick(AUTOQ)}</p>`)}}

function upB(it){if(!S.bag.includes(it)||!canEq(it))return'';const dl=gearDelta(it);return dl>0?` <button class="btn sm pri upb" data-a="eq" data-v="${it.id}">Equip · ▲${dl}</button>`:''}
function dTag(it){if(!canEq(it))return`<span class="cmp down">Lv ${it.req}</span>`;const dl=gearDelta(it);return dl>0?`<span class="cmp up">▲${dl}</span>`:''}
// ---------- expansion: Gutterborough (the mob), Ultra Rares, the Emporium, new quests, renaming ----------
Object.assign(SP,{
 peasant:body+'<path d="M66 56L78 6"/><path d="M71 10l7-4 7 4M78 6V-2M72 10v-8M84 10v-8"/><path d="M42 34q8-5 16 0"/>',
 mob:'<g transform="translate(-14 14) scale(.62)">'+body+'<path d="M66 56L78 6"/><path d="M71 10l7-4 7 4M78 6V-2"/></g><g transform="translate(46 12) scale(.62)">'+body+'<path d="M66 56l6-30"/><path class="k-fire" d="M72 26q-6-8 0-16q6 8 0 16z"/></g><g transform="translate(16 2) scale(.7)">'+body+'<path d="M34 56L24 18h-14v-12h28v12h-14"/><path d="M14 12h20" stroke-width="1.5"/><path d="M42 34q8-6 16 0"/></g>',
 marge:'<path d="M30 92q-6-40 20-58q26 18 20 58z"/><circle cx="50" cy="20" r="13"/><path d="M38 14q12-14 24 0"/><path d="M44 18l4 2M56 18l-4 2"/><path d="M42 28q8-6 16 0"/><path d="M70 50l16-12"/><rect x="82" y="30" width="14" height="10" rx="2"/><path d="M30 50l-14 6"/><path d="M38 60h24" stroke-dasharray="3 3"/>',
 stranger:body+'<path d="M40 14h20M43 14V-4h14v18"/><path d="M40 -4h20" stroke-width="1.5"/><circle cx="54" cy="25" r="4"/><path d="M58 27l3 14"/><path d="M42 42l8 10 8-10"/><path d="M66 56l12 30"/><circle cx="79" cy="88" r="2" fill="currentColor"/>',
 agnes:body+'<path d="M36 22q14-16 28 0"/><path d="M34 54L22 8"/><rect x="6" y="-2" width="30" height="16" rx="1"/><path d="M11 6h20" stroke-width="1.5"/><path d="M42 33q8 4 16 0"/>'
});
Object.assign(ICO,{
 offhand:'<path class="k-metal" d="M20 5l13 5v9q0 10-13 16Q7 29 7 19v-9z"/><path d="M20 5v30M7 17h26" fill="none"/>',
 legs:'<path class="k-cloth" d="M10 6h20l2 28h-8l-4-18-4 18H8z"/><path d="M10 11h20" fill="none"/>',
 neck:'<path d="M8 6q12 22 24 0" fill="none"/><path class="k-grog" d="M20 26l5 5-5 6-5-6z"/>',
 ear:'<path d="M14 8q12-4 14 8q1 8-6 10q-4 1-4 6" fill="none"/><circle class="k-sun" cx="18" cy="34" r="3"/>',
 ring:'<circle cx="20" cy="24" r="10" fill="none" stroke-width="3"/><path class="k-grog" d="M20 6l5 5-5 4-5-4z"/>',
 ring1:'', ring2:''
});
ICO.ring1=ICO.ring;ICO.ring2=ICO.ring;
SCN.mob=`<rect width="400" height="160" fill="#120d0c" stroke="none"/><rect y="122" width="400" height="40" fill="#1c1513"/><path d="M0 122H400"/>
 ${[20,96,250,330].map((x,i)=>`<path d="M${x} 122V${70+i%2*10}l${22} -16 ${22} 16V122z" fill="#2a201c"/><rect x="${x+14}" y="${92+i%2*6}" width="9" height="9" fill="#ffcf6b" opacity=".7" stroke="none"/>`).join('')}
 <path d="M160 122V60h60v62" fill="#241b18"/><path d="M150 60h80l-40-22z" fill="#2e2320"/><rect x="176" y="70" width="28" height="10" fill="#ece4dc" opacity=".85" stroke="none"/><path d="M180 75h20" stroke="#5a1820" stroke-width="2"/>
 ${[60,140,230,300,370].map(x=>`<path d="M${x} 122V96"/><path class="k-fire" d="M${x} 96q-6-9 0-18q6 9 0 18z"/>`).join('')}
 ${[40,70,110,200,260,290,340].map((x,i)=>`<circle cx="${x}" cy="${112-i%2*3}" r="4" fill="#0a0707"/><path d="M${x} ${116-i%2*3}v8" stroke="#0a0707" stroke-width="5"/>`).join('')}`;

// ---------- Gutterborough: the mob ----------
const MOBPL={'Pitchfork Peasant':'Pitchfork Peasants','Torch Enthusiast':'Torch Enthusiasts','Very Loud Man':'Very Loud Men','Grievance Goose':'Grievance Geese'};
ZN.push({id:'mob',n:'Gutterborough',lv:8,mob:1,d:'The slum beneath the Shire, where everyone evicted for not paying the soup tax ended up. They have formed a mob. The mob has formed a committee. The committee has formed a smaller, angrier mob.',
 m:[['Pitchfork Peasant','peasant',1,1],['Torch Enthusiast','peasant',.9,1.2],['Very Loud Man','peasant',1.15,.9,'drain'],['Grievance Goose','bird',.8,1.1,'steal']]});
SUBZ.mob=[
 {id:'picket',n:'The Picket Line',d:'Signs, chants and sticks. The signs are spelled wrong. The sticks are spelled correctly.',lv:0,sz:[3,5],w:[4,1,2,1]},
 {id:'torch',st:1,n:'Torchlight Alley',d:'Where the mob keeps its torches. And its arsonists. And its arson-adjacent bake sale.',lv:1,sz:[4,6],w:[2,4,1,1],ch:.18,tag:'Bigger mobs'},
 {id:'market',st:2,n:'The Pitchfork Market',d:'A black market run entirely on grievances. Pitchforks are half off. So are fingers.',lv:2,sz:[4,7],w:[1,1,2,4],btn:1.5,mf:60,tok:2,tag:'Double tokens · better loot'},
 {id:'hall',st:3,n:'The Grievance Hall',d:'Big Marge holds court here. Every complaint ever filed in the Shire is pinned to the walls. Several are about you.',lv:3,tag:'Boss'}];
const MOBT=[40,120,250];
const mobStage=()=>{const k=(S.mob||{}).k||0;return MOBT.filter(t=>k>=t).length};
const MOBQ=['They are chanting something. It rhymes with your name, and not in a nice way.','One of them is holding a sign that just says "NO".','They seem upset about soup. They seem upset about everything, really.','Somebody in the back is eating popcorn. The popcorn has a pitchfork in it.','The mob has a leader. The leader has a mob. It is very confusing and very pointy.'];
const MOBF=['The rest get angrier.','The others step over the body and keep chanting.','Somebody picks up their sign. The sign now says "AND HIM".','The mob takes a moment of silence. It lasts half a second.','The survivors file a grievance about it.'];
Object.assign(MQ,{'Pitchfork Peasant':['Its pitchfork has a name. The name is "Gerald\'s Last Customer".'],'Big Marge, Speaker of the Grievance Committee':['She bangs her gavel. Someone in the crowd falls over from the noise alone.','She has a list of grievances. Your name is on it four times, once in blood.']});
Object.assign(CONS,{
 fund:{n:'Strike Fund Soup',d:'Restores 120 HP and 20 MP. Paid for by the union. Tastes like solidarity and onions.',p:9999,hp:120,mp:20,tok:6},
 muffin:{n:'Molotov Muffin',d:'Throw it in a fight: explodes for big damage. Do not eat. Do NOT eat.',p:9999,dmg:40,tok:10}});
SETS.rabble={dun:'mob',n:"The Rabble-Rouser's Regalia",items:[
 {slot:'weapon',base:'Picket Sign',name:'Picket Sign of Many Complaints',lv:8,min:7,max:15,mods:{sass:6,crit:5}},
 {slot:'legs',base:'Dungarees',name:'Patched Dungarees of the People',lv:8,armor:9,mods:{gum:6,hp:25}},
 {slot:'offhand',base:'Torch',name:'Union Torch',lv:8,mods:{dmgP:15,spellP:15}},
 {slot:'neck',base:'Pin',name:'Grievance Pin',lv:8,mods:{all:4,gf:25}}],
 bon:{2:{dmgP:12,dodge:5},3:{crit:8,hpP:15},4:{dbl:10,all:8,gf:60}}};
UNQ.push({dun:'mob',slot:'neck',base:'Card',name:'Union Card of the Eternal Strike',lv:8,mods:{all:6,refl:15,hpr:3}},
 {dun:'mob',slot:'weapon',base:'Gavel',name:"Big Marge's Gavel",lv:10,min:12,max:24,mods:{brawn:8,crit:8,dmgP:20}},
 {slot:'offhand',base:'Shield',name:'The Lid of the First Pot',lv:6,armor:10,mods:{hpP:15,refl:10}},
 {slot:'legs',base:'Trousers',name:'Trousers of the Last Laugh',lv:9,armor:12,mods:{sass:10,dodge:8,crit:6}},
 {slot:'ring',base:'Ring',name:'The One Ring (of Five)',lv:7,mods:{dmgP:18,all:3}},
 {slot:'ear',base:'Earring',name:'Earring of Overheard Secrets',lv:5,mods:{mf:40,crit:6,dodge:4}},
 {slot:'neck',base:'Noose',name:'The Decorative Noose',lv:12,mods:{ls:6,dmgP:20,hp:-15}});

function mobFight(z,sz){const m=S.mob=S.mob||{k:0,tok:0,cyc:0},st=mobStage();
 if(!sz||(sz.st&&st<sz.st&&!isMod))sz=SUBZ.mob[0];S.lastSub=sz.id;
 if(sz.id==='hall')return margeFight();
 const mm=wpick(z.m,sz.w),N=R(...(sz.sz||[3,5])),ml=Math.max(z.lv,S.lv)+(sz.lv||0)+Math.min(5,m.cyc),el=Math.random()<(sz.ch||.1);
 const per=Math.round((12+ml*8)*mm[2]*.42*(el?1.4:1)*MS(ml)),pa=Math.max(1,Math.round((2+ml*1.4)*mm[3]*.34*(el?1.25:1)*MA(ml)));
 const f={n:`${el?'Riled-Up ':''}Mob of ${N} ${MOBPL[mm[0]]}`,sp:'mob',lv:ml,hp:per*N,atk:pa*N,xp:Math.round((6+ml*4)*N*.55*(el?1.8:1)),b:[ml*N,ml*N*2],spc:mm[4],elite:el,mob:{n:N,per,pa,m:mm[0],alive:N}};
 if(sz.btn)f.b=f.b.map(x=>Math.round(x*sz.btn));if(sz.mf)f.mfb=sz.mf;f.sub=sz.id;
 Object.assign(f,{max:f.hp,z:'mob',over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});S.fight=f;S.view='fight';
 S.log=[`<p>A level ${f.lv} <b class="${el?'r-magic':''}">${f.n}</b> surges toward you! ${pick(MOBQ)} <span class="soft">(Mobs attack as a group. Every one you drop hits you less, but the rest get angrier.)</span></p>`]}
function margeFight(){const m=S.mob,ml=Math.max(12,S.lv)+3+Math.min(5,m.cyc);
 const f={n:'Big Marge, Speaker of the Grievance Committee',sp:'marge',lv:ml,hp:Math.round((12+ml*8)*2.6*3.2*MS(ml)),atk:Math.round((2+ml*1.4)*1.6*1.2*MA(ml)),xp:Math.round((6+ml*4)*10),b:[ml*12,ml*25],spc:'boss',boss:1,dboss:1,marge:1,aff:[]};
 Object.assign(f,{max:f.hp,z:'mob',sub:'hall',over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});S.fight=f;S.view='fight';
 S.log=[`<p><b class="r-unique">${f.n}</b> rises from behind a podium made of confiscated soup pots. ${pick(MQ[f.n])} <span class="soft">(Level ${ml}. Attacks twice, heals once, and loses her temper at half health.)</span></p>`]}
function mobRound(f){const mb=f.mob,alive=Math.max(1,Math.ceil(f.hp/mb.per));
 if(alive<mb.alive){const k=mb.alive-alive;L.push(`<p>${k>1?k+' '+MOBPL[mb.m]+' fall':'One '+mb.m+' falls'} over. ${pick(MOBF)} <span class="soft">${alive} left.</span></p>`);mb.alive=alive}
 const fury=1+(mb.n-alive)*.08,hits=Math.min(alive,3);f.atk=Math.max(1,Math.round(mb.pa*alive*fury/hits));return hits}
const giveL=it=>L.push(addItem(it)?`<p>It drops ${nm(it)}! <span class="soft">${RL[it.r]} ${SLOTN[it.slot].toLowerCase()}</span>${upB(it)}</p>`:`<p class="soft">It drops ${nm(it)} but your bag is full.</p>`);
const setPiece=(k,nm0)=>{const s=SETS[k],i=nm0?s.items.find(x=>x.name===nm0):pick(s.items);return mk({...i,set:k,r:'set',ilvl:Math.max(i.lv,S.lv),req:i.lv,mods:{...i.mods}})};
const unqPiece=n=>{const u=UNQ.find(x=>x.name===n);return mk({...u,r:'unique',ilvl:Math.max(u.lv,S.lv),req:u.lv,mods:{...u.mods}})};
function mobWin(f,d){const m=S.mob,y=story(),c=y.cnt,s0=mobStage(),inc=(k,n)=>c[k]=(c[k]||0)+n;
 if(f.marge){m.k=0;m.cyc++;inc('marge',1);const tk=40+m.cyc*5;m.tok+=tk;const th=R(1,2);S.thim=(S.thim||0)+th;
  L.push(`<p class="r-unique"><b>Big Marge is defeated!</b> The Grievance Committee is adjourned. The mob disperses, muttering. Within the hour, a new mob forms. There is always another mob.</p><p class="r-set">+${tk} Grievance Tokens · +${th} Cousin Thimble${th>1?'s':''} (glue 10 into a Mr. Knickknack at the Emporium)</p>`);
  giveL(setPiece('rabble'));if(Math.random()<DCH(KV('d_marge_union',35))||M('mf'))giveL(unqPiece('Union Card of the Eternal Strike'));if(Math.random()<DCH(KV('d_marge_gavel',20))||M('mf'))giveL(unqPiece("Big Marge's Gavel"));
  for(let i=0;i<3;i++)giveL(genItem(f.lv,d.mf+300));storyCheck();return}
 const mb=f.mob;m.k+=mb.n;inc('mobk',mb.n);inc('mobf',1);inc('m:'+mb.m,mb.n);for(let i=0;i<mb.n;i++)collectFor(mb.m);
 const sz=subOf('mob',f.sub),tk=Math.round(R(mb.n,mb.n*2)*(sz&&sz.tok||1)*(f.elite?1.5:1));m.tok+=tk;
 L.push(`<p class="r-set">+${tk} Grievance Tokens <span class="soft">· Unrest ${m.k}${s0<3?' / '+MOBT[s0]:''}</span></p>`);
 const n=(Math.random()<DCH(KV('d_mob',50))?1:0)+(mb.n>=6&&Math.random()<DCH(KV('d_mob_big',40))?1:0)+(f.elite&&Math.random()<DCH(60)?1:0);
 for(let i=0;i<n;i++)giveL(genItem(f.lv,d.mf+(f.elite?100:0)+(f.mfb||0)));
 if(Math.random()<.035+(f.elite?.04:0)||M('mf'))giveL(setPiece('rabble'));
 if(Math.random()<.15){S.cons.fund=(S.cons.fund||0)+1;L.push(`<p>Someone drops a ${CONS.fund.n}.</p>`)}
 const s1=mobStage();m.maxSt=Math.max(m.maxSt||0,s1);if(s1>s0)L.push(`<p class="r-unique"><b>${['','Torchlight Alley is open. The mob has discovered fire.','The Pitchfork Market is open. The mob has discovered capitalism.','The Grievance Hall is open. Big Marge has noticed you. Big Marge has a gavel.'][s1]}</b></p>`);
 storyCheck()}
const MOBSHOP=[['fund','Strike Fund Soup','Heals 120 HP and 20 MP.',6],['muffin','Molotov Muffin','Throw in a fight for big damage.',10],['bindle','Mystery Bindle','A Rare item at your level. Smells of feet.',30],['rabble','A Rabble Set piece','One random piece of The Rabble-Rouser\'s Regalia.',70]];
function mobScene(st){return`<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN.mob}${st>=1?[120,210,280].map(x=>`<path class="k-fire" d="M${x} 70q-8-14 0-26q8 12 0 26z"/>`).join(''):''}${st>=2?'<path d="M0 30L400 40" stroke="#ece4dc" stroke-width=".8"/>'+[30,90,150,250,310,370].map(x=>`<path d="M${x} 32l6 12h-12z" fill="#5a1820"/>`).join(''):''}${st>=3?'<circle cx="190" cy="36" r="20" fill="#ff3b3b" opacity=".18" stroke="none"/><path d="M182 30h16M190 30v14" stroke-width="2"/>':''}</svg>`}
function mobH(z){const m=S.mob=S.mob||{k:0,tok:0,cyc:0},st=mobStage(),nx=MOBT[st];
 const meter2=`<div class="card pad" style="margin-bottom:14px"><div class="row" style="display:flex;justify-content:space-between;gap:8px"><b>Unrest: stage ${st} of 3</b><span class="soft">${m.k} mob members defeated${nx?` · next stage at ${nx}`:' · Big Marge awaits'}</span></div>${meter(nx?m.k:1,nx||1,'xp')}<div class="mobst">${['The Picket Line','Torchlight Alley','The Pitchfork Market','The Grievance Hall'].map((n,i)=>`<span class="${st>=i?'good':'soft'}">${st>=i?'●':'○'} ${n}</span>`).join('')}</div>${m.cyc?`<p class="soft" style="margin:8px 0 0">Mob reformed ${m.cyc} time${m.cyc>1?'s':''}. Each new mob is a little tougher.</p>`:''}</div>`;
 const subs=SUBZ.mob.map(s=>{const lk=s.st&&st<s.st&&!isMod,ml=Math.max(z.lv,S.lv)+(s.lv||0)+Math.min(5,m.cyc);
  return`<div class="card pad sub"><div class="skh"><b class="hand" style="font-size:19px">${s.n}</b>${s.tag?`<span class="tag hot">${s.tag}</span>`:''}</div><div class="soft">${s.id==='hall'?'Boss':`Mobs of ${s.sz[0]}–${s.sz[1]}`} · level ${s.id==='hall'?Math.max(12,S.lv)+3+Math.min(5,m.cyc):ml}</div><p style="margin:6px 0 0">${s.d}</p>
  <div class="actbar">${lk?`<span class="lock">${ic('lock')}Unrest stage ${s.st} needed (${MOBT[s.st-1]} mob members defeated)</span>`:`<button class="btn pri" data-a="go" data-v="mob:${s.id}" ${S.adv<1&&!M('inf')||S.hp<=0?'disabled':''}>${s.id==='hall'?'Face Big Marge':'Explore'}</button>${s.id==='hall'?'':runBtns('mob:'+s.id)}`}</div></div>`}).join('');
 const shop=`<h3 class="sh" style="margin:18px 0 8px">The Black-Market Barrel</h3><p class="soft" style="margin:-4px 0 10px">A man inside a barrel sells things for Grievance Tokens. You have <b class="r-set">${m.tok}</b>. He does not take buttons. He has a grievance about buttons.</p><div class="list">${MOBSHOP.map(([k,n,d,c])=>`<div class="it"><div class="ith"><div class="itb">${ico(k==='bindle'||k==='rabble'?'trinket':'soup')}<span><b>${n}</b><span class="soft">${d}${CONS[k]?` You own ${S.cons[k]||0}.`:''}</span></span></div><button class="btn sm pri" data-a="mobbuy" data-v="${k}" ${m.tok<c&&!isMod?'disabled':''}>${c} tokens</button></div></div>`).join('')}</div>`;
 return`<p style="margin:-4px 0 12px">${z.d}</p>${meter2}<div class="list">${subs}</div>${shop}`}
function mobBuy(k){const m=S.mob=S.mob||{k:0,tok:0,cyc:0},o=MOBSHOP.find(x=>x[0]===k);if(!o)return;if(m.tok<o[3]&&!isMod){toast('<p>Not enough Grievance Tokens.</p>');return}
 if((k==='bindle'||k==='rabble')&&S.bag.length>=bagMax()){toast('<p>Your bag is full.</p>');return}
 if(!isMod)m.tok-=o[3];
 if(CONS[k]){S.cons[k]=(S.cons[k]||0)+1;toast(`<p>The barrel hands you a ${CONS[k].n}. It is warm. Why is it warm.</p>`);return}
 const it=k==='rabble'?setPiece('rabble'):genItem(Math.max(1,S.lv),0,'rare');addItem(it);toast(`<p>The barrel coughs up ${nm(it)}.</p>`)}

// ---------- Ultra Rares ----------
const ULTRA=[
 {w:40,fixed:1,slot:'trinket',base:'Knickknack',name:'Mr. Knickknack',mods:{all:15}},
 {w:10,slot:'ear',base:'Spectacles',name:"Mr. Gristlewick's Spectacles",mods:{gf:50,mf:30}},
 {w:10,slot:'ring',base:'Thimble',name:"Ms. Thimbleton's Thimble of Ruin",mods:{dmgP:30,crit:8}},
 {w:10,slot:'neck',base:'Talisman',name:'The Talisman of Moderate Peril',mods:{dbl:10,refl:20,all:4}},
 {w:10,slot:'legs',base:'Trousers',name:"Uncle Gristle's Lucky Trousers",armor:10,mods:{dodge:10,mf:50}},
 {w:10,slot:'weapon',base:'Pointer',name:"The Goose King's Pointing Stick",min:8,max:18,mods:{sass:10,crit:10,dbl:8}},
 {w:10,slot:'offhand',base:'Door',name:"A Shield Made of Someone Else's Door",armor:14,mods:{hpP:20,refl:15}}];
const CURIO=[
 {slot:'offhand',base:'Knickknack',name:'Knickknack Jr.',mods:{mf:80,gf:40,all:6}},
 {fixed:1,slot:'trinket',base:'Knickknack',name:'Golden Mr. Knickknack',mods:{all:30,hpP:10},cost:5},
 {slot:'legs',base:'Trousers',name:'Trousers of Infinite Pockets',armor:12,mods:{bag:20,gum:6}},
 {slot:'ear',base:'Monocle',name:'The Monocle of Retroactive Regret',mods:{mf:120,crit:6}},
 {slot:'offhand',base:'Abyss',name:'A Pocket-Sized Abyss',mods:{spellP:60,mp:40,mpr:3}},
 {slot:'ring',base:'Ring',name:'Ring of Unreasonable Confidence',mods:{sass:20,crit:15,dodge:8}}];
const MFL=({'Mr. Knickknack':'A knickknack of great distinction. Mr. Knickknack\'s Emporium accepts it as currency. Sentimental value: priceless. Actual value: also priceless.',
 "Mr. Gristlewick's Spectacles":'Mr. Gristlewick saw every person as a small pile of buttons. He was not a nice man. He was a very rich one.',
 "Ms. Thimbleton's Thimble of Ruin":'Ms. Thimbleton sewed for sixty years and stabbed for forty. Guess which one she was famous for.',
 'The Talisman of Moderate Peril':'Protects the wearer from about half of everything. The other half is your problem.',
 "Uncle Gristle's Lucky Trousers":'Uncle Gristle wore these for 31 years and never once washed them. The luck is load-bearing.',
 "The Goose King's Pointing Stick":'The Goose King used it to point at things he wanted bitten. He pointed at everything.',
 "A Shield Made of Someone Else's Door":'They want it back. They have been knocking on it, from the inside, for weeks.',
 'Knickknack Jr.':'The offspring of a Mr. Knickknack and a disappointing ceramic owl. It finds things. Mostly other people\'s things.',
 'Golden Mr. Knickknack':'Five Mr. Knickknacks, melted down and recast as one very smug Mr. Knickknack.',
 'Trousers of Infinite Pockets':'Twenty extra pockets. Nineteen are for loot. One is for a sandwich you forgot about in 2011.',
 'The Monocle of Retroactive Regret':'Look through it and you see every item you didn\'t pick up. It is a lot of items.',
 'A Pocket-Sized Abyss':'Do not put your hand in. Do not put anyone else\'s hand in. Okay, maybe Gerald\'s.',
 'Ring of Unreasonable Confidence':'Wearers report feeling like they could fight a dragon. Some of them did. Results varied.'});
function mkUltra(u,il){const k=u.fixed?1:Math.max(.6,.5+il/20),sc=v=>Math.round(v*k),mods={};for(const x in u.mods)mods[x]=x==='bag'?u.mods[x]:sc(u.mods[x]);
 const it={slot:u.slot,base:u.base,name:u.name,r:'ultra',ilvl:Math.max(1,il),req:u.fixed?1:Math.min(LVCAP,Math.max(1,il-3)),mods};if(u.min){it.min=sc(u.min);it.max=sc(u.max)}if(u.armor)it.armor=sc(u.armor);
 S.found=S.found||{};S.found[u.name]=1;return mk(it)}
const ultraRoll=()=>(S.lv>=2||isMod)&&Math.random()<(M('mf')?.25:1/Math.max(1,KV('d_ultra_1in',600)));
function ultraFight(id,sz){const z=ZN.find(x=>x.id===id)||{},ml=Math.max(S.lv,(z.ml?R(...z.ml):S.lv)+(sz?sz.lv||0:0)),y=story();y.cnt.ultra=(y.cnt.ultra||0)+1;
 const f={n:'Suspiciously Well-Dressed Stranger',sp:'stranger',lv:ml,hp:Math.round((12+ml*8)*1.6*MS(ml)),atk:Math.round((2+ml*1.4)*.8*MA(ml)),xp:Math.round((6+ml*4)*5),b:[ml*10,ml*20],ultra:1,elite:1};
 Object.assign(f,{max:f.hp,z:id,over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});S.fight=f;S.view='fight';
 S.log=[`<p class="r-ultra"><b>ULTRA RARE ENCOUNTER!</b></p><p>A <b class="r-ultra">${f.n}</b> is standing where a monster should be. He tips his hat. Something very valuable is bulging in his waistcoat. <span class="soft">(He looks ready to leave. You have 5 rounds to beat him.)</span></p>`];storyCheck()}
function ultraWin(f){let t=ULTRA.reduce((a,u)=>a+u.w,0),r=Math.random()*t,u=ULTRA[0];for(const x of ULTRA){r-=x.w;if(r<0){u=x;break}}
 const it=mkUltra(u,Math.max(f.lv,S.lv));setTimeout(()=>powerUp(it,0,'Ultra Rare found!'),200);L.push(addItem(it)?`<p class="r-ultra"><b>The stranger drops ${it.name}!</b> An Ultra Rare ${SLOTN[it.slot].toLowerCase()}. People will talk about this. Mostly with envy.</p>`:`<p class="dmg">The stranger drops ${it.name}, but your bag is full. It rolls into a drain. You will think about this for years.</p>`)}

// ---------- Mr. Knickknack's Emporium ----------
const isMrK=it=>it&&it.r==='ultra'&&it.name==='Mr. Knickknack';
const mrkPick=()=>{const c=S.bag.filter(isMrK).sort((a,b)=>((a.enh||0)+(a.gems||[]).length)-((b.enh||0)+(b.gems||[]).length))[0];if(c)gemsBack(c);return c};
const curioCost=(c,i)=>c.cost||(i===new Date().getMonth()%CURIO.length?1:2);
function emporiumH(){const mk0=S.bag.filter(isMrK).length,th=S.thim||0,found=S.found||{},mi=new Date().getMonth()%CURIO.length;
 const mon=new Date().toLocaleString('en',{month:'long'});
 const row=(c,i)=>{const cost=curioCost(c,i);return`<div class="it"><div class="ith"><div class="itb">${itemIco({...c,r:'ultra'})}<span><b class="r-ultra">${c.name}</b><span class="soft">${SLOTN[c.slot]} · ${Object.entries(c.mods).map(([k,v])=>fm(k,v)).join(', ')}${c.armor?` · ${c.armor} armor`:''}${c.fixed?'':' · scaled to your level when bought'}${i===mi&&!c.cost?` · <b class="good">Curio of the Month (${mon})</b>`:''}</span></span></div><button class="btn sm pri" data-a="emb" data-v="${i}" ${mk0<cost&&!isMod?'disabled':''}>${cost} Mr. K</button></div></div>`};
 const all=[...ULTRA,...CURIO],got=all.filter(u=>found[u.name]).length;
 return`<div class="ph"><h1>Mr. Knickknack's Emporium</h1><span class="soft">Of Unnecessary Splendor</span></div>
 <div class="card pad"><p style="margin-top:0">"Welcome. I am Reginald Knickknack, Mr. Knickknack's much less valuable brother. This is the Emporium. We do not take buttons. We do not take tokens. We take <b class="r-ultra">Mr. Knickknacks</b>, and only Mr. Knickknacks."</p><p class="soft">Mr. Knickknacks are Ultra Rare. A Suspiciously Well-Dressed Stranger turns up in roughly 1 in 600 fights and may be carrying one. Big Marge drops Cousin Thimbles, and ten Thimbles glue into a Mr. Knickknack. You can also buy and sell them on the Flea Market.</p>
 <div class="drow" style="flex-wrap:wrap;gap:8px"><span class="pill">${mk0} Mr. Knickknack${mk0===1?'':'s'} in your bag</span><span class="pill">${th} Cousin Thimble${th===1?'':'s'}</span><button class="btn sm" data-a="emsplit" ${mk0<1?'disabled':''}>Grind 1 Mr. K into 10 Thimbles</button><button class="btn sm" data-a="emglue" ${th<10||S.bag.length>=bagMax()?'disabled':''}>Glue 10 Thimbles into 1 Mr. K</button></div></div>
 <h3 class="sh" style="margin:16px 0 8px">Curios</h3><p class="soft" style="margin:-4px 0 10px">Exclusive items you can't get anywhere else. The Curio of the Month costs 1 instead of 2.</p><div class="list">${CURIO.map(row).join('')}</div>
 <h3 class="sh" style="margin:16px 0 8px">Your display case · ${got} of ${all.length}</h3>${curatorH()}<div class="dcase" style="margin-top:10px">${all.map(u=>found[u.name]?`<div class="dc on">${itemIco({...u,r:'ultra'})}<b class="r-ultra">${u.name}</b></div>`:`<div class="dc">${itemIco({...u,r:'ultra'})}<span class="soft">???</span></div>`).join('')}</div>`}
function empAct(a,v){if(a==='curator'){const all=[...ULTRA,...CURIO];if(all.every(u=>(S.found||{})[u.name])){S.curator=1;toast('<p><b>You are now Curator of the Shire.</b> Reginald hands you a tiny brass badge. It says CURATOR. It also says MADE IN GUTTERBOROUGH.</p>')}return}
 if(a==='emsplit'){const c=mrkPick();if(!c)return;S.bag.splice(S.bag.indexOf(c),1);S.thim=(S.thim||0)+10;toast('<p>You drop a Mr. Knickknack into the nearest grinder. Ten Cousin Thimbles fall out, looking ashamed.</p>');return}
 if(a==='emglue'){if((S.thim||0)<10||S.bag.length>=bagMax())return;S.thim-=10;addItem(mkUltra(ULTRA[0],S.lv));toast('<p>You glue ten Cousin Thimbles together. A Mr. Knickknack blinks into existence. It seems annoyed.</p>');return}
 if(a==='emb'){const c=CURIO[+v];if(!c)return;const cost=curioCost(c,+v);if(S.bag.length>=bagMax()){toast('<p>Your bag is full.</p>');return}
  if(!isMod){if(S.bag.filter(isMrK).length<cost)return;for(let n=0;n<cost;n++){const c=mrkPick();S.bag.splice(S.bag.indexOf(c),1)}}
  const it=mkUltra(c,S.lv);addItem(it);setTimeout(()=>powerUp(it,0),60);toast(`<p>Reginald wraps ${it.name} in tissue paper made of smaller tissue paper. "A fine choice. Tell no one what you paid."</p>`)}}

// ---------- renaming ----------
function renameH(){return`<div class="card pad rename"><b>Change your name</b><p class="soft" style="margin:4px 0 8px">The Deed Poll Office stamps it for free. Your rival Doug will still call you "Dougle".</p><div class="drow"><input id="rnm" type="text" maxlength="24" value="${esc(S.name)}" autocomplete="off" aria-label="New name"><button class="btn pri" data-a="renmok">Save</button><button class="btn" data-a="renm">Cancel</button></div></div>`}
function renameAct(a){if(a==='renm'){S.renaming=!S.renaming;return}
 if(a==='renmgo'){S.view='hero';S.heroTab='stats';S.renaming=true;return}
 if(a==='renmok'){const el=document.getElementById('rnm'),n=(el&&el.value||'').replace(/[<>]/g,'').trim().slice(0,24);if(!n){toast('<p>A name needs at least one letter. Even Doug has four.</p>');return}
  const old=S.name;S.name=n;S.renaming=false;toast(`<p>${n===old?'You fill out the form and change nothing. The clerk respects it.':`The clerk stamps your form. You are now <b>${esc(n)}</b>. Everyone will pretend they always called you that.`}</p>`)}}

// ---------- slot migration for old saves ----------
function fixItem(it){if(!it)return;if(!RL[it.r])it.r='magic';if(it.req>LVCAP)it.req=LVCAP;if(!isFinite(it.v)){delete it.v;const id=it.id;mk(it);it.id=id}}
function migrate2(s){if(!s.tips)s.tips=s.lv>3?{fight:1,sp:1,eq:1,dead:1,map:1}:{};if(!isFinite(s.btn))s.btn=0;for(const it of [...(s.bag||[]),...Object.values(s.eq||{}),...(s.mail||[])])fixItem(it);if(s.mob&&s.mob.maxSt==null)s.mob.maxSt=0;if(s.asc&&s.asc.run&&!s.asc.run.t0)s.asc.run.t0=Date.now();s.eq=s.eq||{};for(const k of ['weapon','offhand','head','body','legs','neck','ear','ring1','ring2','trinket'])if(s.eq[k]===undefined)s.eq[k]=null;s.mob=s.mob||{k:0,tok:0,cyc:0};s.thim=s.thim||0;s.found=s.found||{};s.keys=s.keys||{};s.adv=Math.max(s.adv||0,MAXADV);s.zb=s.zb||{};if(s.loc&&!s.reg)s.reg=regOf(s.loc)}
function cntInc(k,n){if(!n)return;const y=story();y.cnt[k]=(y.cnt[k]||0)+n}

// ---------- new people, chapters and side quests ----------
PPL.agnes={n:'Agnes Picket',t:'Reformed Rabble-Rouser',w:'Gutterborough',b:'Led eleven riots, two strikes and one very aggressive bake sale. Retired from mobbing. Mostly. Keeps a torch lit just in case.',idle:['A mob is just a committee that skipped the minutes.','I have a pitchfork for every occasion. Weddings. Funerals. Tuesdays.','Big Marge and I go way back. We used to riot together. Then she got ambitious.']};
CH.push(
 {t:'The Mob Has Opinions',g:'agnes',o:{t:'mobk',n:40},go:'mob',sum:'Beneath the Shire, everyone evicted for not paying the soup tax has formed a mob in Gutterborough. Agnes Picket wants you to thin it out before it reaches the surface.',
  intro:[['agnes','You. Adventurer. You saved the soup, right? Congratulations. You also bankrupted half the Shire with the soup tax.'],{c:[['There was a soup tax?','The Mayor put a tax on soup to pay for your parade. Nobody could afford lunch. They moved downstairs.'],['I didn\'t make the tax!','No. You just accepted the parade. Which had a budget. Which needed a tax.']]},['agnes','Now there\'s a mob in Gutterborough. A big one. They have torches, signs and an alarming number of geese.'],['agnes','Knock down forty of them. Gently, if you can. Mostly, you won\'t be able to.']],
  done:[['agnes','Forty! They\'re rattled. One of them dropped this agenda.'],['you','"Item one: storm the Shire. Item two: snacks. Item three: Big Marge for Mayor."'],['agnes','Big Marge. I knew it. She chairs the Grievance Committee. She has a gavel. She is not afraid to use it on faces.']],r:{xp:6000,btn:3000,tok:40,item:{r:'rare',il:24,slot:'offhand'}}},
 {t:'Points of Order',g:'agnes',o:{t:'mobstage',n:3},go:'mob',sum:'Raise the Unrest in Gutterborough high enough that Big Marge comes out of the Grievance Hall to deal with you personally.',
  intro:[['agnes','Marge never fights her own battles. She sends the mob. Then she sends a strongly worded letter.'],['agnes','Keep beating the mob until there\'s so much unrest she has to show her face. Stage three. Then she\'ll come.'],{c:[['Isn\'t this making things worse?','For the mob? Yes. For the Shire? Also yes. But faster, which is better.'],['How do I know when she\'s ready?','She opens the Grievance Hall. There\'s a fanfare. It\'s a man with a kazoo.']]}],
  done:[['agnes','I heard the kazoo from here. The Hall is open.'],['agnes','Take this. It\'s from my rioting days. Still smells of smoke and victory.']],r:{xp:8000,btn:4000,tok:60,set:['rabble','Union Torch']}},
 {t:'Down With Marge',g:'mayor',o:{t:'marge',n:1},go:'mob',sum:'Defeat Big Marge, Speaker of the Grievance Committee, and end the uprising. Or at least postpone it.',
  intro:[['mayor','I hear there\'s a woman with a gavel who wants my job. My JOB! I\'ve worked very hard to do so little!'],{c:[['Maybe repeal the soup tax?','Repeal it? And give up the parade fund? ...Fine. AFTER you deal with her.'],['She has a point, you know.','She has a GAVEL. That is a much more dangerous thing than a point.']]},['mayor','Go to the Grievance Hall. Defeat Big Marge. I will be in my office, under the desk, governing.']],
  done:[['mayor','She\'s beaten? Wonderful! And I have repealed the soup tax. Temporarily. Until the next parade.'],['agnes','The mob will be back, you know. There\'s always another mob.'],['mayor','Then I\'ll need another hero. Fortunately, I know one.'],['mayor','THE END. For real this time. Probably. The geese are still out there.']],r:{xp:12000,btn:8000,thim:5,item:{r:'unique',il:30},sp:10}});
SQ.push(
 {id:'feathers',g:'morticia',t:'Taxidermy Supplies',lv:2,o:{t:'collect',it:'Pristine Goose Feather',m:'Goose with Opinions',ch:.35,n:6},go:'meadow',
  offer:[['morticia','I\'m restoring a goose. It\'s been dead since spring, but it still has opinions.'],['morticia','I need six pristine feathers. Geese don\'t give them up willingly. Geese don\'t give anything up willingly.']],
  done:[['morticia','Perfect. He\'ll look almost alive. He\'ll ACT completely alive, which is the problem.'],['morticia','Take this necklace. The last owner won\'t miss it. The last owner is the goose.']],r:{xp:80,cons:{stew:2},item:{r:'magic',il:4,slot:'neck'}}},
 {id:'campaign',g:'mayor',t:'The Campaign Trail',lv:3,o:{t:'cnt',k:'slept',n:3,txt:'Sleep 3 times (the Mayor needs time to write his speech)'},go:'map',
  offer:[['mayor','Election season! I\'m running unopposed again, but I like to make a speech anyway.'],['mayor','Give me three nights to write it. Sleep on it. Literally. Then come back and I\'ll practice on you.']],
  done:[['mayor','"Fellow Shirefolk. Soup. Geese. Soup again. Thank you." What do you think?'],['you','It was... short.'],['mayor','Short is good! Nobody fainted! Here, take this ring. It\'s from my campaign. "Vote Bartholomew" is engraved on the inside. And the outside.']],r:{xp:120,btn:150,item:{r:'magic',il:4,slot:'ring'}}},
 {id:'shrink',g:'gerald',t:'Inventory Shrinkage',lv:4,o:{t:'cnt',k:'sold',n:15,txt:'Sell 15 items to Gerald'},go:'map',
  offer:[['gerald','My shelves are emptier than my soul. Which is a high bar.'],['gerald','Sell me fifteen items. Any items. I don\'t ask where they came from. I can smell where they came from.']],
  done:[['gerald','Fifteen items. Several of them still warm. Excellent.'],['gerald','Have an earring. It fell off a customer. The customer also fell off something.']],r:{xp:200,btn:250,item:{r:'rare',il:6,slot:'ear'}}},
 {id:'trousers',g:'baron',t:'A Matter of Trousers',lv:5,o:{t:'equip',s:'legs'},go:'map',
  offer:[['baron','I say. You\'ve been visiting my estate WITHOUT TROUSERS.'],{c:[['They\'re a new thing. Pants slots.','Nonsense. Gentlemen have always worn trousers. Since at least Tuesday.'],['It\'s my legs, Baron.','It is MY shed you\'re standing in front of. Cover yourself.']]},['baron','Come back wearing proper legwear. Any legwear. I\'m not a monster, I\'m a minor noble.']],
  done:[['baron','Trousers! Finally, a civilized adventurer.'],['baron','Take this shield, peasant hero. It was my grandfather\'s. He used it as a door.']],r:{xp:250,btn:300,item:{r:'rare',il:7,slot:'offhand'}}},
 {id:'rings',g:'nana',t:'Something Borrowed',lv:6,o:{t:'rings'},go:'map',
  offer:[['nana','Back in my day, a proper adventurer wore a ring on each hand. One for punching, one for showing off.'],['nana','Go on. Put a ring on both hands and show Nana. I want to see some sparkle before I die. Which is not soon. I\'ve been told.']],
  done:[['nana','Oh, look at you. Two rings. You look like a fancy undertaker.'],['nana','Here, eat this stew. Eat ALL of it. Rings are heavy.']],r:{xp:300,sp:3,cons:{stew:5}}},
 {id:'unlikely',g:'philo',t:'The Improbable',lv:5,o:{t:'cnt',k:'ultra',n:1,txt:'Meet a Suspiciously Well-Dressed Stranger (about 1 in 600 fights)'},go:'map',
  offer:[['philo','They say one in every six hundred encounters is not a monster at all, but a gentleman. A well-dressed one.'],['philo','I have waited three hundred years to meet him. Perhaps you will be luckier. Or more patient. No. Luckier.']],
  done:[['philo','You met him? The Stranger? Did he speak? Did he mention the queue?'],['you','He tipped his hat and left.'],['philo','Profound. Take these thimbles. Glue enough of them together and something remarkable happens. I\'m told.']],r:{xp:1000,btn:2000,thim:3}},
 {id:'forms',g:'clerk',t:'Form 27-B Strikes Back',lv:7,o:{t:'killm',m:'Form 27-B Elemental',n:12},go:'tax',
  offer:[['clerk','Form 27-B has filed a form to make more of itself. It was approved. By itself.'],['clerk','Twelve of them need to be... shredded. Permanently. Use a pen if you have to. Pens are mightier.']],
  done:[['clerk','The filing cabinets are quiet. Suspiciously quiet. I\'ll take it.'],['clerk','Here. Another skill manual from the training budget. Nobody has noticed. Nobody notices anything here.']],r:{xp:450,skp:1}},
 {id:'picket',g:'agnes',t:'Crossing the Picket Line',lv:8,o:{t:'mobf',n:5},go:'mob',
  offer:[['agnes','New to Gutterborough? The mob attacks in groups. Every one you knock down, the rest get angrier but weaker.'],['agnes','Beat five whole mobs. Then we\'ll talk about what you can do with all those Grievance Tokens.']],
  done:[['agnes','Five mobs! You\'re a natural. A natural what, I won\'t say.'],['agnes','Have some tokens and these trousers. They\'ve been through three riots. They\'re fine. They\'re fine.']],r:{xp:600,tok:20,item:{r:'rare',il:10,slot:'legs'}}},
 {id:'pamphlets',g:'agnes',t:'Read All About It',lv:9,o:{t:'collect',it:'Seditious Pamphlet',m:'Very Loud Man',ch:.35,n:5},go:'mob',
  offer:[['agnes','The Very Loud Men hand out pamphlets. "Big Marge: She Has a Gavel and She Will Use It".'],['agnes','Bring me five. I want to know what she\'s promising. Then I want to promise it better.']],
  done:[['agnes','"Free soup. Free pitchforks. Free geese." Free geese? Nobody wants free geese. Geese want free geese.'],['agnes','Thanks. Take this. It\'s a necklace. It\'s also a whistle. Don\'t blow it near the geese.']],r:{xp:700,tok:25,item:{r:'rare',il:11,slot:'neck'}}},
 {id:'sockit',g:'lint',t:'Sock It To Them',lv:10,o:{t:'clearc',d:'socks',n:2},go:'duns',
  offer:[['lint','Ooooh. The Sock Monarch has started a fashion line, darling. Unpaired socks only. It\'s an outrage.'],['lint','Clear his catacombs twice. Make him understand that nobody wants one sock. Not even ghosts.']],
  done:[['lint','He\'s crying into a laundry basket. Good. Very good.'],['lint','Take this, darling. I found it in a pocket in 1911. Still has a receipt.']],r:{xp:1100,item:{r:'set',il:12}}},
 {id:'jelly',g:'bea',t:'The Bee\'s Knees',lv:11,o:{t:'collect',it:'Royal Jelly of the Revolution',m:'Grievance Goose',ch:.3,n:3},go:'mob',
  offer:[['bea','My bees have joined the mob. They say the meadow was a toxic work environment. They\'re not wrong.'],['bea','The Grievance Geese are hoarding royal jelly to feed the revolution. Bring me three jars and maybe the bees will come home.']],
  done:[['bea','The jelly! The bees can smell it! They\'re... they\'re forming a union. But a nicer one.'],['bea','Here, an earring. It\'s a bee. It\'s a dead bee. It\'s fine, it died doing what it loved, which was stinging the Mayor.']],r:{xp:1200,cons:{stew:5},item:{r:'rare',il:13,slot:'ear'}}},
 {id:'show',g:'timmy',t:'Show and Tell',lv:12,o:{t:'champ',n:10},go:'map',
  offer:[['timmy','It\'s show and tell at school! Everyone brought a frog. I want to bring a STORY.'],['timmy','Beat ten Champions and tell me about all of them. Especially the gross parts. The teacher LOVES gross parts.']],
  done:[['timmy','TEN CHAMPIONS?! I\'m gonna win show and tell FOREVER.'],['timmy','Here! It\'s a ring! I made it out of a bottlecap and a dream. Mostly the bottlecap.']],r:{xp:1500,sp:3,item:{r:'rare',il:12,slot:'ring'}}},
 {id:'recall',g:'agnes',t:'Recall Election',lv:10,o:{t:'marge',n:1},go:'mob',
  offer:[['agnes','Big Marge has called a vote to make herself Speaker for Life. The vote is just her, shouting.'],['agnes','Raise enough unrest to open the Grievance Hall, then defeat her. Call it a recall election. A very physical one.']],
  done:[['agnes','Marge is out. For now. She\'ll be back. They always come back.'],['agnes','Here. Her torch. It never goes out. We\'ve tried. Everyone has tried.']],r:{xp:2500,tok:50,set:['rabble','Union Torch']}},
 {id:'rematch',g:'doug2',t:'Doug vs. Doug: The Rematch',lv:16,o:{t:'abyssc',n:1},go:'map',
  offer:[['doug2','Rematch! I\'ve been training. I fought a goose. I won this time. It was a small goose.'],['doug2','First to clear an Abyss tier wins the name. For REAL this time. No take-backs.']],
  done:[['doug2','You went into the Abyss?! I went to look at it and got scared of the edge.'],['doug2','Fine. You\'re Doug. I\'ll be... Doug Prime. Take this. It\'s my best thing. It was my mum\'s.']],r:{xp:3000,item:{r:'unique',il:18}}});

// ---------- bulk sell / salvage by rarity ----------
const BULKO=['normal','magic','rare','set','unique','ultra','raid'];
function bulkSel(){if(!S.bulkSel){const t=S.bulkR||'magic';S.bulkSel={};for(const r of BULKO)if(r!=='ultra'&&r!=='raid'&&RORD[r]>=RORD[t])S.bulkSel[r]=1}return S.bulkSel}
function bulkList(){const sel=bulkSel(),keep=S.bulkKeep!==false;
 return S.bag.filter(x=>sel[x.r]&&!x.lock&&!(keep&&canEq(x)&&gearDelta(x)>0))}
function bulkH(kind){const sel=bulkSel(),keep=S.bulkKeep!==false,L0=bulkList(),tot=L0.reduce((a,x)=>a+(kind==='sell'?x.v:salv(x)),0),cf=S.bulkCf===kind,cnt={};S.bag.forEach(x=>cnt[x.r]=(cnt[x.r]||0)+1);
 const pricey=BULKO.filter(r=>sel[r]&&['set','unique','ultra','raid'].includes(r)&&L0.some(x=>x.r===r));
 return`<div class="bulk"><div class="bulkr" role="group" aria-label="Rarities to ${kind}">${BULKO.map(r=>`<label class="rchk r-b-${r} ${sel[r]?'on':''}"><input type="checkbox" data-c="bulkSel" value="${r}" ${sel[r]?'checked':''}><span class="r-${r}">${RL[r]}</span><span class="soft">${cnt[r]||0}</span></label>`).join('')}</div>
 <div class="bulkb"><label class="chk"><input type="checkbox" data-c="bulkKeep" ${keep?'checked':''}> Keep upgrades</label>
 ${cf?`<span class="bulkcf"><b>${kind==='sell'?'Sell':'Salvage'} ${L0.length} item${L0.length===1?'':'s'} for ${tot.toLocaleString()} ${kind==='sell'?'buttons':'scrap'}?</b>${pricey.length?` <span class="dmg">Includes ${pricey.map(r=>RL[r]).join(', ')} items.</span>`:''} <button class="btn sm pri" data-a="bulkgo" data-v="${kind}">Yes, ${kind}</button><button class="btn sm" data-a="bulkno">Cancel</button></span>`
 :`<button class="btn sm" data-a="bulkask" data-v="${kind}" ${L0.length?'':'disabled'}>${kind==='sell'?'Sell':'Salvage'} ${L0.length} · ${tot.toLocaleString()} ${kind==='sell'?'buttons':'scrap'}</button>`}</div></div>`}
function bulkAct(a,v){if(a==='bulkask'){S.bulkCf=v;return}if(a==='bulkno'){S.bulkCf=null;return}
 if(a==='bulkgo'){const L0=new Set(bulkList());let n=0,t=0;S.bag=S.bag.filter(x=>{if(!L0.has(x))return true;gemsBack(x);if(v==='sell')t+=x.v;else t+=salv(x);n++;return false});
  if(v==='sell'){S.btn+=t;cntInc('sold',n);S.log=[`<p>Gerald buys ${n} items for ${t.toLocaleString()} buttons. He doesn't ask. He never asks.</p>`]}else{S.scrap=(S.scrap||0)+t;toast(`<p>${n} items become ${t} Grim Scrap. Dennis weeps with joy.</p>`)}
  S.bulkCf=null;openItem=null}}

// ---------- Lost & Found (overflow loot) ----------
function mailH(){const m=S.mail||[];if(!m.length)return'';const room=bagMax()-S.bag.length;
 return`<div class="card pad mail"><div class="skh"><b>Lost &amp; Found · ${m.length} item${m.length>1?'s':''}</b><span class="soft">Loot that arrived while your bag was full. Holds up to 100.</span></div>
 <div class="actbar"><button class="btn sm pri" data-a="mtakeall" ${room>0?'':'disabled'}>Take ${Math.min(room,m.length)} that fit</button><button class="btn sm" data-a="msellall">Sell all for ${m.reduce((a,x)=>a+(x.v||0),0).toLocaleString()} buttons</button></div>
 <div class="list">${m.slice(0,20).map(it=>`<div class="it"><div class="ith"><div class="itb">${itemIco(it)}<span><b class="r-${it.r}">${esc(it.name)}</b><span class="soft">${RL[it.r]} ${SLOTN[it.slot].toLowerCase()}</span></span></div><div class="wrapb"><button class="btn sm" data-a="mtake" data-v="${it.id}" ${room>0?'':'disabled'}>Take</button><button class="btn sm" data-a="msell" data-v="${it.id}">Sell ${it.v}</button></div></div></div>`).join('')}${m.length>20?`<p class="soft">…and ${m.length-20} more.</p>`:''}</div></div>`}
function mailAct(a,v){const m=S.mail=S.mail||[];S.mailNew=0;
 if(a==='mtake'){const i=m.findIndex(x=>x.id===v);if(i>=0&&S.bag.length<bagMax())S.bag.push(m.splice(i,1)[0])}
 if(a==='msell'){const i=m.findIndex(x=>x.id===v);if(i>=0){const it=m.splice(i,1)[0];gemsBack(it);S.btn+=it.v||0;cntInc('sold',1)}}
 if(a==='mtakeall'){while(m.length&&S.bag.length<bagMax())S.bag.push(m.shift())}
 if(a==='msellall'){let t=0;for(const it of m){gemsBack(it);t+=it.v||0}cntInc('sold',m.length);S.btn+=t;S.mail=[];toast(`<p>Gerald buys the whole Lost &amp; Found pile for ${t.toLocaleString()} buttons, sight unseen.</p>`)}}

// set panel shown on any set item: pieces, what you own, bonuses and which are active
function setPanel(it){const st=SETS[it.set];if(!st)return'';const eq=Object.values(S.eq||{}).filter(Boolean),on=new Set(eq.filter(x=>x.set===it.set).map(x=>x.name)),bag=new Set(S.bag.filter(x=>x.set===it.set).map(x=>x.name)),n=on.size,tot=st.items.length,cls=it.r==='raid'?'r-raid':'r-set';
 return`<div class="setp"><div class="row" style="gap:8px"><b class="${cls}">${st.n}</b><span class="soft">${n} of ${tot} equipped</span><button class="btn sm" data-a="setv" data-v="${it.set}" style="margin-left:auto">View full set ›</button></div>
 <ul class="setl">${st.items.map(i=>`<li class="${on.has(i.name)?'on':''}"><span>${on.has(i.name)?'✓':bag.has(i.name)?'•':'○'}</span>${i.name} <span class="soft">${SLOTN[i.slot]||i.slot}${!on.has(i.name)&&bag.has(i.name)?' · in your bag':''}</span></li>`).join('')}</ul>
 ${Object.entries(st.bon).map(([k,b])=>`<div class="setb ${n>=+k?'on':''}"><b>${k} pieces${n>=+k?' · active':''}</b> ${Object.entries(b).map(([m,v])=>fm(m,v)).join(', ')}</div>`).join('')}
 <div class="soft" style="font-size:12.5px">Bonuses stack: wearing ${tot} pieces gives you every bonus above.</div></div>`}

// full-screen set viewer
let setView=null;
function setSrc(k){const st=SETS[k];if(k==='raid'||st.dun==='raid')return'Drops from the World Raid boss (level 15+)';if(st.dun==='mob')return'Earned from the Gutterborough mob';const d=(typeof DUN!=='undefined'?DUN:[]).find(x=>x.id===st.dun);return d?`Drops in ${d.n} (dungeon)`:'Rare drop'}
function setTpl(k,i){const lv=Math.max(k==='raid'?RAIDLV:1,S.lv);if(k==='raid'&&typeof raidScale==='function')return raidScale(i,lv);return{...i,mods:{...i.mods}}}
function setViewH(){const k=setView,st=SETS[k];if(!st)return'';const eq=Object.values(S.eq||{}).filter(Boolean),on=new Map(eq.filter(x=>x.set===k).map(x=>[x.name,x])),bag=new Map(S.bag.filter(x=>x.set===k).map(x=>[x.name,x])),n=on.size,tot=st.items.length,rar=k==='raid'?'raid':'set';
 const piece=i=>{const own=on.get(i.name)||bag.get(i.name),t=own||setTpl(k,i),state=on.has(i.name)?'Equipped':bag.has(i.name)?'In your bag':'Not found yet';
  return`<div class="svp ${on.has(i.name)?'on':own?'own':''}">${itemIco({...t,r:rar})}<div class="svpb"><b class="r-${rar}">${i.name}</b><span class="soft">${SLOTN[i.slot]||i.slot} · <span class="${on.has(i.name)?'good':''}">${state}</span></span>
  <span class="svst">${t.min?`<span>Damage ${t.min}–${t.max}</span>`:''}${t.armor?`<span>Armor ${t.armor}</span>`:''}${Object.entries(t.mods||{}).map(([m,v])=>`<span class="r-magic">${fm(m,v)}</span>`).join('')}</span>${own?'':`<span class="soft" style="font-size:12px">${k==='raid'?`Stats at your level`:'Stats grow when it drops at a higher level'}</span>`}</div></div>`};
 return`<div class="setov"><div class="setcard" role="dialog" aria-modal="true" aria-label="${st.n}">
 <div class="row svh"><div><span class="soft">${rar==='raid'?'Raid set':'Item set'} · ${tot} pieces</span><h2 class="r-${rar}" style="margin:2px 0">${st.n}</h2><span class="soft">${setSrc(k)}</span></div><button class="btn sm ghost setx" aria-label="Close">✕</button></div>
 <div class="svprog"><span><b>${n} of ${tot}</b> equipped${bag.size?` · ${[...bag.keys()].filter(x=>!on.has(x)).length} more in your bag`:''}</span><div class="svbar"><i style="width:${n/tot*100}%"></i></div></div>
 <h3 class="sh">Set bonuses</h3><div class="svbon">${Object.entries(st.bon).map(([c,b])=>`<div class="svb ${n>=+c?'on':''}"><span class="svbn">${c}</span><div><b>${c} pieces${n>=+c?' · Active':` · ${+c-n} more needed`}</b><br>${Object.entries(b).map(([m,v])=>fm(m,v)).join(' · ')}</div></div>`).join('')}</div>
 <p class="soft" style="font-size:13px;margin:6px 0 0">Bonuses stack: wearing all ${tot} gives you every bonus above.</p>
 <h3 class="sh">Pieces</h3><div class="svps">${st.items.map(piece).join('')}</div></div></div>`}
function setOvSync(){let el=document.getElementById('setovw');if(!setView||!S){if(el)el.innerHTML='';document.body.classList.remove('noscroll');return}if(!el){el=document.createElement('div');el.id='setovw';document.body.appendChild(el)}el.innerHTML=setViewH();document.body.classList.add('noscroll')}
// ---------- the Kingdom map: regions → locations → zones → areas ----------
Object.assign(SP,{
 rat:'<ellipse cx="48" cy="66" rx="26" ry="16"/><circle cx="76" cy="56" r="10"/><circle cx="74" cy="44" r="5"/><circle cx="82" cy="46" r="5"/><path d="M22 66q-20 4-22 -14"/><path d="M84 58l12 2M84 61l11 5"/><circle cx="79" cy="54" r="1.4" fill="currentColor"/><path d="M36 80v8M58 80v8"/>',
 moth:'<path d="M50 30v50"/><path d="M50 40Q18 10 8 34q-4 18 42 14"/><path d="M50 40Q82 10 92 34q4 18-42 14"/><path d="M50 56Q22 60 20 80q12 6 30-14"/><path d="M50 56Q78 60 80 80q-12 6-30-14"/><path d="M46 28q-6-12-12-14M54 28q6-12 12-14"/><circle cx="30" cy="34" r="5"/><circle cx="70" cy="34" r="5"/>',
 skel:'<circle cx="50" cy="20" r="11"/><circle cx="45" cy="19" r="3" fill="currentColor"/><circle cx="55" cy="19" r="3" fill="currentColor"/><path d="M45 28h10M47 28v3M50 28v3M53 28v3"/><path d="M50 31v30M38 38h24M40 44h20M42 50h16"/><path d="M50 40L30 54M50 40l20 14M50 61l-12 28M50 61l12 28"/>',
 pirate:'<circle cx="50" cy="22" r="10"/><path d="M34 16q16-14 32 0z"/><path d="M42 22h6" stroke-width="3"/><circle cx="55" cy="22" r="1.2" fill="currentColor"/><path d="M50 32v28M50 40L32 52M50 40l18 10M50 60l-12 26M50 60l10 26"/><path d="M68 50q8 0 6-8"/><path d="M60 86h4" stroke-width="3"/>',
 fish:'<path d="M14 54q30-34 66 0q-36 34-66 0z"/><path d="M80 54l16-14v28z"/><circle cx="30" cy="48" r="3"/><path d="M18 58l4-4 4 4 4-4 4 4"/><path d="M44 40q6 14 0 28"/>',
 goat:'<ellipse cx="50" cy="56" rx="26" ry="14"/><path d="M30 62v24M42 66v20M60 66v20M72 62v24"/><path d="M74 50l10-14h8l-2 12z"/><path d="M84 36q-6-14 4-20M90 36q2-14 10-14"/><circle cx="88" cy="42" r="1.2" fill="currentColor"/><path d="M88 50v8"/>',
 yeti:'<path d="M26 92q-8-50 24-70q32 20 24 70z"/><circle cx="50" cy="24" r="14"/><circle cx="44" cy="22" r="2" fill="currentColor"/><circle cx="56" cy="22" r="2" fill="currentColor"/><path d="M42 31q8 5 16 0"/><path d="M28 50L10 70M72 50l18 20"/><path d="M30 34l-4 4M70 34l4 4M34 60l-4 3M66 60l4 3"/>',
 spider:'<ellipse cx="50" cy="56" rx="16" ry="13"/><circle cx="50" cy="38" r="9"/><circle cx="46" cy="36" r="1.5" fill="currentColor"/><circle cx="54" cy="36" r="1.5" fill="currentColor"/><path d="M36 50L16 36 8 50M36 56L12 56 6 70M36 62L16 74 12 88M64 50l20-14 8 14M64 56l24 0 6 14M64 62l20 12 4 14"/>',
 crab:'<ellipse cx="50" cy="60" rx="24" ry="14"/><path d="M28 54L14 38M72 54l14-16"/><path d="M8 34q6-12 12-4l-6 6zM92 34q-6-12-12-4l6 6z"/><path d="M42 48v-10M58 48v-10"/><circle cx="42" cy="36" r="3"/><circle cx="58" cy="36" r="3"/><path d="M30 70l-10 12M38 72l-6 14M62 72l6 14M70 70l10 12"/>',
 shroom:'<path d="M14 48q36-46 72 0z"/><path d="M38 48v36h24V48"/><circle cx="30" cy="34" r="4"/><circle cx="62" cy="28" r="5"/><circle cx="74" cy="40" r="3"/><circle cx="45" cy="60" r="1.6" fill="currentColor"/><circle cx="55" cy="60" r="1.6" fill="currentColor"/><path d="M44 70q6-4 12 0"/>',
 knight:'<path d="M38 30V12q12-10 24 0v18z"/><path d="M42 20h16" stroke-width="3"/><path d="M50 30v30M50 40L30 50M50 40l20 8M50 60l-12 28M50 60l12 28"/><path d="M38 36h24v18H38z"/><path d="M70 48L84 10"/><path d="M80 18h8"/>',
 tree:'<path d="M40 92V52M60 92V52"/><path d="M20 54q-12-30 12-36q8-18 26-8q22-6 24 16q14 14-4 28z"/><circle cx="42" cy="38" r="3" fill="currentColor"/><circle cx="60" cy="38" r="3" fill="currentColor"/><path d="M42 48q9 6 18 0"/><path d="M40 70L22 60M60 70l18-10"/>'
});
const KEYS={
 drawing:{n:'The Drawing Room Key',d:'Opens the Drawing Room of Gravy Manor. Slightly gravy-scented.'},
 library:{n:'The Library Key',d:'Opens the Library of Unread Books. The key has never been read either.'},
 ballroom:{n:'The Ballroom Key',d:'Opens the Ballroom. You can hear a waltz from inside the key.'},
 nursery:{n:'The Nursery Key',d:'Opens the Nursery. It is sticky. Do not think about why.'},
 cellar:{n:'The Cellar Key',d:'Opens the Wine Cellar, where Lord Gravy sulks.'},
 spikes:{n:'Leek-Climbing Spikes',d:'Strap them on and climb the Upper Stalk of the Giant Leek.'},
 lantern:{n:'A Miner\'s Lantern',d:'Lights the way to the lower levels of the Button Mine.'},
 skipass:{n:'A Ski Pass',d:'Valid for the Black Diamond Run. Not valid for refunds, dignity or survival.'},
 gear:{n:'Climbing Gear',d:'Ropes, pitons and a helmet that says "PROBABLY FINE". Opens the Icy Shelf.'},
 disguise:{n:'A Pirate Disguise',d:'An eyepatch and a parrot. Gets you onto the Deck of Pirate Cove.'},
 bell:{n:'A Rented Diving Bell',d:'Lets you reach the Deeper Bit of the Briny Shallows. Return it full of water.'},
 ferry:{n:'A Ferry Ticket',d:'One way to the Isle of Feuds. The ferryman did not mention a return trip.'},
 toast:{n:'The Relic of Toast',d:'A sacred slice. Slightly burnt. One of four Brunch relics.'},
 eggs:{n:'The Relic of Eggs',d:'A holy egg. It is warm. It is watching. One of four Brunch relics.'},
 bacon:{n:'The Relic of Bacon',d:'Crispy, glorious, eternal. One of four Brunch relics.'},
 coffee:{n:'The Relic of Coffee',d:'Bottomless. Literally. One of four Brunch relics.'},
 tower:{n:'The Question Key',d:'Shaped like a question mark. Opens the upper floors of the Tower of Unanswered Questions.'}};

// scene generator: one look per biome, varied by location
const BIOME={field:['#1b2418','#2f4a2a','#3d6b35'],woods:['#0f1a12','#1d3320','#2a4a2c'],mtn:['#141822','#3a4152','#6b7486'],coast:['#10202e','#c9a66b','#2b5b7a'],sea:['#071827','#0f3550','#1b5d7d'],manor:['#140f14','#2b1f2b','#4a3346'],cave:['#0d0b0a','#241e1a','#3a2f27'],isle:['#14211c','#2f5a3a','#d9b56c'],sewer:['#0e120f','#1f2a22','#34452f'],town:['#0e0b0d','#1a1416','#2a2024'],bad:['#1a120c','#3b2a1c','#6b4a2c'],sky:['#16203a','#3a4f7a','#e8eef8']};
function sceneGen(b,seed,extra=''){const c=BIOME[b]||BIOME.field;let s=seed*9301+49297;const rn=()=>(s=(s*9301+49297)%233280)/233280;
 const hills=`<path d="M-10 ${100+rn()*20}Q${80+rn()*60} ${50+rn()*30} ${200} ${95+rn()*15}T410 ${90+rn()*20}V170H-10z" fill="${c[1]}"/>`;
 let mid='';
 if(b==='woods')mid=Array.from({length:14},(_,i)=>{const x=i*30+rn()*16,h=40+rn()*40;return`<path d="M${x} 130l14-${h}l14 ${h}z" fill="${c[2]}"/><path d="M${x+14} 130v8" stroke="#1a120c" stroke-width="4"/>`}).join('');
 else if(b==='mtn'||b==='bad')mid=Array.from({length:6},(_,i)=>{const x=i*75-20+rn()*30,h=60+rn()*60;return`<path d="M${x} 130l${45} -${h}l${45} ${h}z" fill="${c[2]}"/>${b==='mtn'?`<path d="M${x+33} ${130-h*.75}l12-${h*.25}l12 ${h*.25}z" fill="#e8eef8"/>`:''}`}).join('');
 else if(b==='coast'||b==='sea'||b==='isle')mid=`<rect y="${b==='sea'?20:96}" width="400" height="${b==='sea'?140:40}" fill="${c[2]}"/>`+Array.from({length:8},(_,i)=>`<path d="M${i*52+rn()*20} ${b==='sea'?40+rn()*90:110+rn()*14}q8-6 16 0" stroke="#a9d3e8" fill="none" opacity=".6"/>`).join('')+(b==='isle'?`<path d="M120 130q80-40 160 0z" fill="${c[2]==='#d9b56c'?'#d9b56c':c[1]}"/><path d="M200 100v-30M200 70q-14-4-20 6M200 70q14-4 20 6" stroke="#2f5a3a" fill="none" stroke-width="3"/>`:'');
 else if(b==='manor')mid=`<path d="M110 130V50l90-36 90 36v80z" fill="${c[2]}"/>${Array.from({length:6},(_,i)=>`<rect x="${130+i*26}" y="${70+(i%2)*26}" width="12" height="18" fill="#ffcf6b" opacity="${.3+rn()*.5}"/>`).join('')}<path d="M200 130v-26h16v26" fill="#0a0708"/>`;
 else if(b==='cave'||b==='sewer')mid=Array.from({length:9},(_,i)=>`<path d="M${i*48+rn()*20} 0l8 ${20+rn()*30}l8-${20+rn()*30}z" fill="${c[2]}"/>`).join('')+`<path d="M0 130Q200 90 400 130" fill="none" stroke="${c[2]}" stroke-width="6"/>`+(b==='sewer'?`<rect y="122" width="400" height="10" fill="#3a5a2a" opacity=".6"/>`:'');
 else if(b==='sky')mid=Array.from({length:6},(_,i)=>`<ellipse cx="${i*80+rn()*30}" cy="${60+rn()*60}" rx="${40+rn()*20}" ry="14" fill="${c[2]}" opacity=".8"/>`).join('');
 else mid=Array.from({length:10},(_,i)=>`<path d="M${i*42+rn()*20} 128v-${10+rn()*12}" stroke="${c[2]}" stroke-width="2"/><circle cx="${i*42+rn()*20}" cy="${112-rn()*8}" r="3" fill="${c[2]}"/>`).join('');
 const stars=b==='sky'||b==='sea'?'':Array.from({length:10},()=>`<circle cx="${rn()*400}" cy="${rn()*50}" r="1" fill="#ece4dc" opacity=".5"/>`).join('');
 return`<g stroke="none"><rect width="400" height="160" fill="${c[0]}" stroke="none"/>${stars}<circle cx="${300+rn()*60}" cy="${26+rn()*16}" r="12" fill="#ece4dc" opacity=".8" stroke="none"/>${hills}${mid}<rect y="132" width="400" height="30" fill="${c[1]}" stroke="none"/>${extra}</g>`}

// ---------- non-combat helper ----------
function ncFx(o){if(o.cost&&o.key&&(S.keys||{})[o.key])return`You already have ${KEYS[o.key].n}. The shack keeps your buttons for once.`;if(o.cost){if(S.btn<o.cost)return`You don't have ${o.cost} buttons. Everyone pretends not to notice.`;S.btn-=o.cost}
 if(o.p!=null)o=Math.random()<o.p?o.a:o.b;const t=[];if(o.t)t.push(o.t);
 if(o.st){const n=o.n||1;S.st[o.st]+=n;t.push(`Your ${STATS[o.st]} goes up by ${n}.`)}
 if(o.btn){S.btn+=o.btn;t.push(`You gain ${o.btn} buttons.`)}
 if(o.hp){if(o.hp>0){heal(o.hp,0);t.push(`You regain ${o.hp} HP.`)}else{S.hp=Math.max(1,S.hp+o.hp);t.push(`You lose ${-o.hp} HP.`)}}
 if(o.mp){heal(0,o.mp);t.push(`You regain ${o.mp} MP.`)}
 if(o.cons){S.cons[o.cons]=(S.cons[o.cons]||0)+(o.cn||1);t.push(`You get ${o.cn||1} × ${CONS[o.cons].n}.`)}
 if(o.item){const it=genItem(Math.max(1,S.lv),o.mf||0,null,o.item==='any'?null:o.item);t.push(addItem(it)?`You find ${nm(it)}!`:'Something shiny was here, but your bag is full.')}
 if(o.key){if(S.keys[o.key])t.push('You already have one of those. You take it anyway, out of spite.');else{S.keys[o.key]=1;t.push(`<b class="r-set">You got ${KEYS[o.key].n}!</b> ${KEYS[o.key].d}`)}}
 if(o.sp){S.sp+=o.sp;t.push(`You gain ${o.sp} stat point${o.sp>1?'s':''}.`)}
 let h=t.join(' ');if(o.xp)h+=` <span class="good">You gain ${o.xp} XP.</span>`+gainXP(o.xp);return h}
const nc=(t,d,...o)=>({t,d,o:o.map(([l,fx])=>[l,()=>ncFx(fx)])});
const Z=(id,n,lv,ml,biome,d,m,subs,ncs)=>{ZN.push({id,n,lv,ml,d,m,biome});SUBZ[id]=subs;if(ncs)NC[id]=ncs;SCN[id]=sceneGen(biome,id.length*7+id.charCodeAt(0))};

// ---------- Pumpernickel Village ----------
Z('hedge','The Wrong Side of the Hedge',1,[1,3],'town','Behind the village hedge lives everything the village would rather not talk about. It is mostly rats. Some of the rats have knives.',
 [['Alley Rat','rat',.9,1],['Bin Goblin','goblin',1,1,'steal'],['Disappointed Busker','peasant',1.1,.9,'drain']],
 [{id:'bins',n:'The Bins',d:'Overflowing. Breathing. One of them is definitely a person.',lv:0,w:[3,2,1]},
  {id:'alley',n:'Knife Alley',d:'Named after what happens in it.',lv:1,w:[1,3,1],btn:1.4,tag:'+40% buttons'}],
 [nc('A Busker\'s Hat','A hat on the ground with three buttons in it and a sign: "PLEASE".',['Add a button',{cost:1,t:'You feel wholesome. It passes.',st:'sass'}],['Take the buttons',{btn:3,t:'You take three buttons. The busker, somewhere, senses it.'}])]);
Z('manor','Gravy Manor',2,[2,4],'manor','The Gravy family were the Shire\'s richest soup barons, until they drowned in their own product. The manor is locked room by room. Each room hides the key to the next.',
 [['Gravy Ghost','ghost',1,1,'drain'],['Animated Gravy Boat','blob',1.2,.9,'tank'],['Possessed Portrait','paper',.9,1.1],['Butler Who Never Left','skel',1,1.1,'double']],
 [{id:'pantry',n:'The Pantry',d:'Shelves of jars. The jars are full of gravy. Some of the gravy is full of jars.',lv:0,w:[2,3,0,1],key:{id:'drawing',ch:.12,after:6},tag:'Drawing Room Key'},
  {id:'drawing',need:'drawing',n:'The Drawing Room',d:'Somebody drew all over the walls. In gravy. It is a family portrait.',lv:3,w:[1,1,3,1],key:{id:'library',ch:.12,after:16},tag:'Library Key'},
  {id:'library',need:'library',n:'The Library of Unread Books',d:'Thousands of books, all unread. They are very angry about it.',lv:6,w:[2,0,3,1],mf:40,key:{id:'ballroom',ch:.12,after:28},tag:'Ballroom Key'},
  {id:'ballroom',need:'ballroom',n:'The Ballroom',d:'The guests are still dancing. They have been dancing since 1803. Nobody remembers the steps that stop.',lv:9,w:[3,0,1,2],key:{id:'nursery',ch:.12,after:42},tag:'Nursery Key'},
  {id:'nursery',need:'nursery',n:'The Nursery',d:'Toys line the shelves. The toys are watching. The rocking horse is still rocking.',lv:12,w:[2,1,2,1],ch:.18,key:{id:'cellar',ch:.12,after:58},tag:'Cellar Key'},
  {id:'cellar',need:'cellar',n:'The Wine Cellar',d:'Lord Gravy sits on a throne of empty bottles. He is mostly gravy now. He is very upset about it.',lv:15,boss:['Lord Gravy, Who Is Mostly Gravy','blob',1,1],tag:'Boss'}],
 [nc('The Gravy Fountain','A fountain of warm gravy bubbles in the hallway. A sign says "DO NOT DRINK". The sign is wet.',['Drink deeply',{p:.5,a:{hp:60,t:'Rich. Savoury. Possibly someone\'s ancestor.'},b:{hp:-15,t:'It was not gravy.'}}],['Pocket the coins at the bottom',{btn:40,t:'Sticky, but legal tender.'}]),
  nc('A Family Portrait','The Gravy family stares down at you. Their eyes follow you. Their hands follow you too.',['Straighten the frame',{st:'gum',t:'The family looks slightly less murderous.'}],['Look behind it',{item:'any',mf:60,t:'Behind the portrait is a safe. The safe is unlocked. The safe is sad.'}])]);

// ---------- The Suspicious Fields ----------
Z('pumpkin','The Pumpkin Patch of Regret',4,[4,6],'field','Every pumpkin here was carved by someone who later regretted it. The pumpkins remember. The pumpkins have teeth now.',
 [['Jack-o\'-Grudge','plant',1,1.1],['Scarecrow on Probation','peasant',1.1,1,'double'],['Gourd of Unusual Size','blob',1.4,.8,'tank']],
 [{id:'rows',n:'The Rows',d:'Neat lines of pumpkins. Some of the lines are moving.',lv:0},
  {id:'scare',n:'The Scarecrow\'s Post',d:'He used to scare crows. Now he scares tax inspectors. He enjoys it.',lv:1,w:[1,4,1],ch:.2,tag:'More Champions'},
  {id:'giant',n:'The Giant Gourd',d:'A pumpkin the size of a barn. Something lives inside. It pays rent.',lv:2,boss:['The Great Gourdfather','blob',1,1],tag:'Boss'}],
 [nc('A Carving Station','A table with a knife, a pumpkin and a sign: "Carve Your Feelings".',['Carve a smile',{st:'sass',t:'The pumpkin smiles back. You both feel better.'}],['Carve something honest',{st:'weird',hp:-5,t:'The pumpkin screams. You understand it.'}])]);
Z('grave','The Graveyrad',7,[7,9],'field','The sign was misspelled in 1802 and the dead refuse to let anyone fix it. They are very particular. They have time.',
 [['Restless Skeleton','skel',1,1,'double'],['Bitter Ghost','ghost',.9,1.1,'drain'],['Grave Moth','moth',.8,1.2],['Sexton\'s Lost Shovel','golem',1.3,.9,'tank']],
 [{id:'shallow',n:'Shallow Graves',d:'Dug in a hurry. Filled in a hurry. Emptying in a hurry.',lv:0},
  {id:'mauso',n:'Mausoleum Row',d:'Rich dead people. They still expect to be addressed as "sir".',lv:1,mf:40,tag:'Better loot'},
  {id:'crypt',kills:30,n:'The Crypt of Mild Discomfort',d:'Nobody dies of fright here. They die of awkwardness.',lv:2,boss:['The Count of Mild Discomfort','ghost',1,1],tag:'Boss'}],
 [nc('An Open Grave','A freshly dug grave with your name on the headstone. Spelled wrong.',['Lie down in it',{hp:40,t:'Surprisingly comfortable. You nap. Nobody buries you. This time.'}],['Correct the spelling',{st:'weird',xp:60,t:'The headstone thanks you. The headstone should not be able to do that.'}])]);
Z('moth','The Moth Hole',4,[4,6],'cave','A hole in the ground full of moths. Deeper down, the moths get bigger. At the bottom, the moths get ideas.',
 [['Lint Moth','moth',.8,1],['Cave Rat','rat',1,1],['Wardrobe Mimic','golem',1.3,1,'tank']],
 [{id:'mouth',n:'The Entrance',d:'A hole. Moths. You know what you signed up for.',lv:0},
  {id:'lint',kills:15,n:'Lint Junction',d:'A cavern carpeted in lint. It is warm. It is soft. It is a trap.',lv:2,w:[3,1,1]},
  {id:'burrow',kills:35,n:'The Moth Burrow',d:'Moths the size of dogs. Dogs the size of moths. Nobody is happy.',lv:4,w:[3,1,2],ch:.18},
  {id:'queen',kills:60,n:'The Queen Moth\'s Lair',d:'She has eaten every sweater in the Shire. She is still cold.',lv:6,boss:['The Queen Moth','moth',1,1],tag:'Boss'}],
 [nc('A Lamp in the Dark','A single lamp flickers. Every moth in the cave is staring at it, transfixed.',['Turn it off',{xp:50,t:'In the darkness, you hear a thousand tiny sighs of disappointment.'}],['Steal it',{btn:30,t:'You sell the lamp later. The moths never forgive you.'}])]);
Z('leek','The Giant Leek',10,[10,12],'sky','A leek grew so tall it pierced the clouds. Something lives at the top. It is very large and very upset about soup.',
 [['Leek Weevil','spider',.9,1.1],['Cloud Goose','bird',1,1.1,'double'],['Thundercloud With a Grudge','ghost',1.1,1.1,'drain']],
 [{id:'lower',n:'The Lower Stalk',d:'Green, fibrous and alarmingly vertical.',lv:0,w:[4,1,1],key:{id:'spikes',ch:.1,after:10},tag:'Climbing Spikes'},
  {id:'upper',need:'spikes',n:'The Upper Stalk',d:'Above the clouds, the leek gets thinner and the geese get meaner.',lv:2,w:[1,3,2]},
  {id:'castle',need:'spikes',kills:40,n:'The Leek-Top Castle',d:'A giant lives here. He eats soup. He wants yours.',lv:4,boss:['The Giant Who Wants Your Soup','yeti',1,1],tag:'Boss'}],
 [nc('A Giant\'s Sock','A sock the size of a tent dangles from a cloud.',['Climb inside',{hp:80,t:'Warm, dark and quiet. You sleep for an hour. It smelled terrible.'}],['Cut a piece off',{item:'body',mf:50,t:'You fashion it into armour. It is mostly smell.'}])]);

// ---------- The Murkwood ----------
Z('whisper','The Whispering Woods',3,[3,5],'woods','The trees here whisper. Mostly about you. Mostly unkind things. One of them knows what you did.',
 [['Gossiping Oak','tree',1.3,.9,'tank'],['Rumour Squirrel','rat',.8,1.2,'steal'],['Lost Hiker (Feral)','peasant',1,1,'double']],
 [{id:'path',n:'The Footpath',d:'A path through the woods. It goes in. It does not seem to go out.',lv:0},
  {id:'thicket',n:'The Thicket',d:'Dense and dark. The whispers get louder. Something giggles.',lv:1,ch:.18,tag:'More Champions'},
  {id:'old',n:'The Old Growth',d:'The oldest trees. They remember the first adventurer. They ate him.',lv:2,mf:40,tag:'Better loot'}],
 [nc('A Whispering Tree','A tree leans down and whispers something terrible about Gerald.',['Listen closely',{st:'weird',t:'You learn things. You cannot unlearn them.'}],['Whisper back',{st:'sass',t:'You tell it about the Mayor\'s hat. The tree gasps.'}])]);
Z('compost','The Compost Heap of Ages',5,[5,8],'woods','Every apple core, potato peel and ex-boyfriend the Shire ever threw away ended up here. It has become self-aware. It is mostly worms.',
 [['Sentient Peel','plant',.9,1.1],['Compost Golem','golem',1.4,.9,'tank'],['Worm of Unusual Ambition','blob',1,1,'heal']],
 [{id:'top',n:'The Top Layer',d:'Fresh garbage. Still recognisable. Still smells like dinner.',lv:0},
  {id:'mid',n:'The Middle Layer',d:'Things here have stopped being food and started being opinions.',lv:1,mf:30},
  {id:'core',n:'The Warm Core',d:'At the centre of the heap, it is warm and dark and something is breathing.',lv:3,ch:.2,btn:1.4,tag:'Hard · more buttons'}],
 [nc('Something Glinting','Something shiny pokes out of the compost. It might be treasure. It might be a fork.',['Dig it out',{p:.6,a:{item:'any',mf:80,t:'Treasure! Mostly.'},b:{hp:-10,t:'It was a fork. It was attached to something.'}}],['Leave it',{st:'gum',t:'You show restraint. Your Gumption grows.'}])]);
Z('tavern','The Leaky Tankard Cellar',2,[2,4],'cave','The barkeep of the Leaky Tankard has a rat problem. The rats have a barkeep problem. Everyone has a cellar problem.',
 [['Cellar Rat','rat',.9,1],['Drunken Rat','rat',1,1.1,'double'],['Barrel Mimic','golem',1.3,.9,'tank']],
 [{id:'stairs',n:'The Stairs',d:'Slippery. Something dripped on them. You hope it was ale.',lv:0},
  {id:'kegs',n:'The Keg Room',d:'Rats floating in the ale. Rats drinking the ale. Rats being the ale.',lv:1,w:[1,3,1]},
  {id:'acct',kills:20,n:'The Back Office',d:'The rats have an accountant. He is a rat. He is very good with numbers.',lv:2,boss:['The Rat Accountant','rat',1,1],tag:'Boss'}],
 [nc('An Abandoned Tankard','A full tankard sits on a barrel. Unattended. Untouched. Suspicious.',['Drink it',{p:.6,a:{mp:20,hp:20,t:'Ale! Good ale!'},b:{hp:-10,t:'It was rat. It was mostly rat.'}}],['Give it to a rat',{st:'sass',t:'The rat salutes you. You have an ally. A drunk one.'}])]);
Z('maze','The Hedge Maze',8,[8,11],'woods','The Baron\'s great-grandfather planted a hedge maze and walked in to admire it. He is still in there. He has become the maze.',
 [['Topiary Hound','plant',1,1.1,'double'],['Lost Groundskeeper','skel',1,1],['Hedge Spider','spider',.9,1.2,'drain']],
 [{id:'outer',n:'The Outer Rings',d:'Left, left, right, left, scream, left.',lv:0},
  {id:'inner',kills:20,n:'The Inner Rings',d:'The hedges are taller here. And closer. And breathing.',lv:2,ch:.2},
  {id:'centre',kills:45,n:'The Centre',d:'A fountain, a bench and a minotaur made of hedge. He is lonely. He is also hungry.',lv:3,boss:['The Topiary Minotaur','goat',1,1],tag:'Boss'}],
 [nc('A Dead End','A dead end. A real one. There is a skeleton here holding a map.',['Read the map',{xp:80,t:'The map says "YOU ARE HERE". Underneath, someone wrote "FOREVER".'}],['Take his boots',{item:'legs',t:'He won\'t be needing them. He was barefoot anyway. These were spares.'}])]);
Z('brunch','The Lost Village of Brunch',14,[14,17],'woods','Deep in the woods lies a lost village where every meal was brunch and every brunch was holy. Four shrines guard four relics. Bring all four to the Ziggurat.',
 [['Toast Acolyte','peasant',1,1],['Hollandaise Elemental','blob',1.2,1,'heal'],['Bacon Bat','moth',.8,1.2,'double'],['Mimosa Wraith','ghost',1,1.1,'drain']],
 [{id:'toast',n:'The Shrine of Toast',d:'An altar of bread. Butter candles. A strong sense of crunch.',lv:0,w:[4,1,1,1],key:{id:'toast',ch:.15,after:8},tag:'Relic of Toast'},
  {id:'eggs',n:'The Shrine of Eggs',d:'Eggs in every style. Some of the styles are illegal.',lv:1,w:[1,4,1,1],key:{id:'eggs',ch:.15,after:18},tag:'Relic of Eggs'},
  {id:'bacon',n:'The Shrine of Bacon',d:'It sizzles. Constantly. It has sizzled for four hundred years.',lv:2,w:[1,1,4,1],key:{id:'bacon',ch:.15,after:28},tag:'Relic of Bacon'},
  {id:'coffee',n:'The Shrine of Coffee',d:'Bottomless cups. Endless refills. Nobody here has slept since the Middle Ages.',lv:3,w:[1,1,1,4],key:{id:'coffee',ch:.15,after:38},tag:'Relic of Coffee'},
  {id:'zig',needAll:['toast','eggs','bacon','coffee'],n:'The Brunch Ziggurat',d:'At the top, the Brunch Lord waits. It is always 11am at the top of the Ziggurat.',lv:5,boss:['The Brunch Lord','dragon',1,1],tag:'Boss · needs all four relics'}],
 [nc('A Bottomless Mimosa','A glass that refills itself. It has been refilling since 1420.',['Drink one',{mp:30,hp:30,t:'Delicious. You feel slightly ancient.'}],['Drink seven',{p:.5,a:{xp:200,t:'You have a religious experience. It was mostly orange juice.'},b:{hp:-30,t:'You wake up in a different century. No. Same century. Worse headache.'}}])]);

// ---------- The Lumpy Mountains ----------
Z('beginner','Mt. Beginner',1,[1,2],'mtn','A gentle hill where new adventurers learn to fight. The monsters here are tiny, polite and deeply insecure.',
 [['Very Small Goblin','goblin',.6,.6],['Pebble With Ambitions','golem',.8,.5,'tank'],['Nervous Bat','moth',.5,.7]],
 [{id:'slope',n:'The Gentle Slope',d:'Barely a hill. More of an opinion about the ground.',lv:0},
  {id:'top',n:'The Little Summit',d:'You can see the whole Shire from here. It looks small. It looks tired.',lv:1}],
 [nc('A Training Dummy','A straw dummy with a sign: "HIT ME". Someone has added "PLEASE".',['Hit it',{st:'brawn',t:'Your Brawn goes up. The dummy feels seen.'}],['Talk to it',{st:'weird',t:'It has a lot to say. Mostly about straw.'}])]);
Z('goat','The Goat Ledge',6,[6,9],'mtn','A narrow ledge on a big mountain where goats go to be smug. They headbutt adventurers off the edge for sport. They keep score.',
 [['Smug Goat','goat',1,1.1],['Mountain Goat (Very Mountain)','goat',1.3,1,'tank'],['Cliff Gull','bird',.8,1.2,'steal']],
 [{id:'ledge',n:'The Ledge',d:'One foot wide. One goat wide. The goat was here first.',lv:0,key:{id:'gear',ch:.08,after:20},tag:'Climbing Gear'},
  {id:'pasture',n:'The High Pasture',d:'The goats graze here on whatever adventurers drop. And on adventurers.',lv:2,ch:.2}],
 [nc('A Goat Staring Contest','A goat stares at you. It does not blink. It has never blinked. It might be related to Gerald.',['Stare back',{p:.5,a:{st:'sass',n:2,t:'The goat blinks first. A historic victory.'},b:{hp:-12,t:'The goat headbutts you. It counts as a win for the goat.'}}],['Offer it a sandwich',{t:'It eats the sandwich and gives you climbing gear it was sitting on.',key:'gear'}])]);
Z('mine','The Abandoned Button Mine',9,[9,12],'cave','Where the Shire\'s buttons come from. The miners left in a hurry. Something down there was collecting the miners.',
 [['Button Golem','golem',1.3,1,'tank'],['Mine Rat','rat',.9,1.1,'steal'],['Ghost Miner','ghost',1,1,'drain'],['Cave Spider','spider',.9,1.2]],
 [{id:'l1',n:'Level 1',d:'Old rails, old lamps, old screams.',lv:0,btn:1.5,key:{id:'lantern',ch:.1,after:10},tag:'+50% buttons · Lantern'},
  {id:'l2',need:'lantern',n:'Level 2',d:'It is dark. The lantern helps. The things in the dark do not like the lantern.',lv:2,btn:1.8,w:[1,1,3,2],tag:'+80% buttons'},
  {id:'l3',need:'lantern',kills:40,n:'Level 3',d:'The deepest seam. The buttons here are huge. Some of them have eyes.',lv:4,btn:2.2,ch:.18,tag:'+120% buttons'},
  {id:'office',need:'lantern',kills:70,n:'The Foreman\'s Office',d:'The foreman is still here. He is still counting buttons. He is still alive. Technically.',lv:5,boss:['The Foreman, Still Counting','skel',1,1],tag:'Boss'}],
 [nc('A Seam of Buttons','The wall glitters with buttons of every colour.',['Mine them',{btn:120,hp:-10,t:'Hard work. Your back will remember this.'}],['Leave them for the next miner',{st:'gum',t:'There is no next miner. But it\'s the thought.'}])]);
Z('lodge','The Yeti\'s Ski Lodge',12,[12,15],'mtn','A ski lodge run by a yeti who used to eat skiers and now charges them instead. Some of the old habits remain.',
 [['Ski Instructor (Yeti)','yeti',1.2,1.1,'double'],['Snowboarding Goblin','goblin',1,1.1],['Avalanche Spirit','ghost',1.1,1.1,'drain']],
 [{id:'bunny',n:'The Bunny Slope',d:'Gentle, white and covered in the remains of last season\'s beginners.',lv:0,key:{id:'skipass',ch:.12,after:10},tag:'Ski Pass'},
  {id:'diamond',need:'skipass',n:'The Black Diamond Run',d:'Steep. Icy. The yeti stands at the bottom with a bib on.',lv:2,ch:.2,mf:50,tag:'Better loot'},
  {id:'bar',need:'skipass',kills:40,n:'The Après-Ski Bar',d:'The yeti\'s favourite place. He\'s off duty. He\'s still hungry.',lv:3,boss:['Big Gerald, the Yeti','yeti',1,1],tag:'Boss'}],
 [nc('A Hot Tub','A steaming hot tub in the snow. Two goblins are already in it. They wave.',['Get in',{hp:100,mp:30,t:'Bliss. The goblins steal your boots, but bliss.'}],['Steal their towels',{btn:60,st:'sass',t:'Cold, wet goblins chase you for a while. Worth it.'}])]);
Z('peak','The Peak of Mild Peril',16,[16,19],'mtn','The tallest mountain in the Shire. People climb it because it\'s there. People stay on it because it\'s cold and they died.',
 [['Frostbitten Climber','skel',1,1.1],['Snow Wraith','ghost',1,1.2,'drain'],['Ice Golem','golem',1.5,1,'tank'],['Abominable Goose','bird',1.1,1.2,'double']],
 [{id:'base',n:'Base Camp',d:'Tents, flags and the faint sound of someone regretting everything.',lv:0},
  {id:'shelf',need:'gear',n:'The Icy Shelf',d:'You need climbing gear for this. You also need courage. Mostly gear.',lv:2,ch:.2},
  {id:'summit',need:'gear',kills:45,n:'The Summit',d:'At the top lives the Abominable Landlord. He charges rent for the view.',lv:4,boss:['The Abominable Landlord','yeti',1,1],tag:'Boss'}],
 [nc('A Frozen Adventurer','An adventurer frozen mid-climb, smiling. He made it so close.',['Take his gear',{item:'any',mf:120,t:'He would want you to have it. Probably.'}],['Say a few words',{xp:150,t:'"He was brave. And now he is a popsicle." Beautiful.'}])]);

// ---------- The Soggy Coast ----------
Z('beach','Sandcastle Ruins',10,[10,12],'coast','Once the grandest sandcastle ever built. Now a ruin, ruled by crabs who think they built it. They did not build it.',
 [['Sand Crab','crab',1,1],['Beach Goblin','goblin',1,1,'steal'],['Seagull of Theft','bird',.8,1.2,'steal']],
 [{id:'shore',n:'The Shoreline',d:'Sand, shells and the bones of picnics past.',lv:0},
  {id:'keep',n:'The Sand Keep',d:'The crabs\' fortress. It falls down at high tide. They rebuild it at low tide. Every day. Forever.',lv:2,w:[4,1,1],ch:.2,tag:'More Champions'}],
 [nc('A Message in a Bottle','A bottle washes ashore. There is a note inside.',['Read it',{xp:100,t:'"Help. Stranded on an island with two feuding factions. Bring snacks." There\'s a ferry ticket stuck to the back.',key:'ferry'}],['Sell the bottle',{btn:20,t:'Gerald buys it. He says he\'s "seen worse".'}])]);
Z('light','The Lighthouse of Questionable Safety',12,[12,15],'coast','The lighthouse keeper keeps the light on. He also keeps everything else, in jars, in the basement.',
 [['Lighthouse Moth','moth',.9,1.2],['Salty Ghost','ghost',1,1.1,'drain'],['Barnacle Golem','golem',1.4,1,'tank']],
 [{id:'ground',n:'The Ground Floor',d:'Ropes, nets and an unsettling number of jars.',lv:0},
  {id:'stairs',kills:15,n:'The Spiral Stairs',d:'Three hundred steps. Most are still attached.',lv:2},
  {id:'lamp',kills:35,n:'The Lamp Room',d:'The light never goes out. The keeper never goes out either.',lv:3,boss:['The Keeper (Mostly Kept)','skel',1,1],tag:'Boss',gives:'ferry'}],
 [nc('The Keeper\'s Desk','A desk covered in logbooks and one ferry ticket.',['Take the ticket',{key:'ferry',t:'One way to the Isle of Feuds. The ticket smells of fish and regret.'}],['Read the logbook',{st:'weird',t:'"Day 4,000. The light is on. The jars are full. I am fine."'}])]);
Z('cove','Pirate Cove',13,[13,16],'coast','A cove full of pirates who retired, got bored and un-retired. They are bad at piracy. They are very good at drinking.',
 [['Pirate on a Pension','pirate',1,1],['Parrot With a Record','bird',.8,1.2,'steal'],['Swabbie Skeleton','skel',1,1,'double'],['Bilge Crab','crab',1.2,1,'tank']],
 [{id:'barrr',n:'The Barrr',d:'Grog, sea shanties and a darts game played with knives.',lv:0,w:[3,2,0,1],btn:1.4,key:{id:'disguise',ch:.12,after:10},tag:'Pirate Disguise'},
  {id:'deck',need:'disguise',n:'The Deck',d:'You blend in. Mostly. One pirate keeps asking where your parrot went.',lv:2,w:[2,1,2,1],ch:.18},
  {id:'hold',need:'disguise',kills:30,n:'The Hold',d:'Below decks. Treasure. Rats. Treasure rats.',lv:3,mf:80,btn:1.6,tag:'Best loot'},
  {id:'captain',need:'disguise',kills:50,n:'The Captain\'s Cabin',d:'Captain Barnacle Bart has sailed every sea and sunk in most of them.',lv:4,boss:['Captain Barnacle Bart','pirate',1,1],tag:'Boss'}],
 [nc('A Shanty Contest','The pirates are holding a singing contest. The prize is a hat.',['Sing',{p:.5,a:{item:'head',mf:60,t:'You win! The hat smells of the sea and something worse.'},b:{hp:-10,t:'They throw a fish at you. A big one.'}}],['Heckle',{st:'sass',n:2,t:'Your heckling is legendary. The pirates respect it.'}])]);
Z('shallows','The Briny Shallows',15,[15,18],'sea','Off the coast, the sea gets deep, then deeper, then personal. Rent a diving bell to see the deeper bits.',
 [['Angry Mackerel','fish',.9,1.2],['Sea Crab','crab',1.2,1,'tank'],['Drowned Sailor','skel',1,1.1,'drain'],['Jellyfish of Despair','blob',1,1,'heal']],
 [{id:'shallow',n:'The Shallows',d:'Waist-deep and full of opinions.',lv:0},
  {id:'deeper',need:'bell',n:'The Deeper Bit',d:'Dark water. Big fish. Smaller you.',lv:2,ch:.18,mf:40},
  {id:'deepest',need:'bell',kills:40,n:'The Deepest Bit',d:'The bottom of the sea. Things here have never seen light, and they hate it.',lv:4,mf:80,ch:.22,tag:'Best loot'},
  {id:'kraken',need:'bell',kills:70,n:'The Kraken\'s Office Hours',d:'The Kraken sees visitors on Tuesdays. Every day is Tuesday down here.',lv:5,boss:['The Kraken (Office Hours)','spider',1,1],tag:'Boss'}],
 [nc('The Diving Bell Rental Shack','A man on a raft rents diving bells. "Two hundred buttons. Deposit is your life."',['Rent one (200 buttons)',{cost:200,key:'bell',t:'He straps you in. "Bring it back," he says. "Or don\'t. Either way."'}],['Ask for a discount',{st:'sass',t:'He laughs for a full minute. You gain Sass from the experience.'}])]);
Z('reef','The Reef of Bad Decisions',18,[18,21],'sea','A coral reef made entirely of sunken ships, each one sunk by a bad decision. New ships arrive every week.',
 [['Coral Golem','golem',1.4,1,'tank'],['Regret Eel','fish',1,1.2,'drain'],['Shipwrecked Pirate','pirate',1,1.1,'double']],
 [{id:'wrecks',n:'The Wrecks',d:'Hundreds of ships. Hundreds of bad decisions. One was a dare.',lv:0,mf:40},
  {id:'garden',n:'The Coral Garden',d:'Beautiful, colourful and sharp enough to remove your feet.',lv:2,ch:.2}],
 [nc('A Sunken Chest','A treasure chest, half-buried in coral. A skeleton is hugging it.',['Pry it open',{item:'any',mf:150,hp:-15,t:'Treasure! The skeleton bites you on principle.'}],['Hug the skeleton back',{st:'gum',n:2,t:'He needed that. So did you.'}])]);

// ---------- The Isle of Feuds ----------
Z('druids','The Druid Commune',16,[16,19],'isle','The druids believe in peace, love and throwing rocks at the rugby club. They have been throwing rocks for 300 years. They are very good at it.',
 [['Peace-Loving Druid','peasant',1,1.1,'drain'],['Ent on Strike','tree',1.4,1,'tank'],['Herbal Spirit','ghost',.9,1.1,'heal']],
 [{id:'grove',n:'The Sacred Grove',d:'Very sacred. Very muddy. Somebody is drumming.',lv:0},
  {id:'circle',n:'The Stone Circle',d:'Stones stacked by ancient druids. Currently being thrown by modern druids.',lv:2,ch:.2}],
 [nc('A Drum Circle','The druids invite you to drum. They have been drumming for nine days.',['Drum',{st:'weird',n:2,t:'You enter a trance. You emerge with Weird and a headache.'}],['Steal a drum',{btn:80,t:'Gerald pays well for drums. Nobody asks why.'}])],[]);
Z('rugby','The Rugby Clubhouse',16,[16,19],'isle','The rugby club believes in tradition, brotherhood and throwing rocks back at the druids. Their tradition is mostly the rocks.',
 [['Rugby Prop Forward','knight',1.4,1,'tank'],['Clubhouse Goblin','goblin',1,1.1,'steal'],['Hooligan Ghost','ghost',1,1.1,'double']],
 [{id:'pitch',n:'The Pitch',d:'Mud, blood and mouthguards. Nobody knows the rules. Nobody asks.',lv:0},
  {id:'bar',n:'The Clubhouse Bar',d:'Trophies, pints and a portrait of every rock ever thrown at a druid.',lv:2,btn:1.6,tag:'+60% buttons'}],
 [nc('A Team Photo','The team invites you into their photo. You\'re standing at the back.',['Smile',{st:'sass',t:'You look great. The druids will see it. They will be furious.'}],['Tackle someone',{st:'brawn',n:2,hp:-10,t:'Tradition demands it. Your Brawn grows. Your ribs complain.'}])]);
Z('battle','The Battlefield of Petty Grievances',20,[20,23],'isle','Where the druids and the rugby club meet to settle their feud. It has never been settled. It never will be. That\'s not the point.',
 [['Druid Skirmisher','peasant',1.1,1.1,'drain'],['Rugby Skirmisher','knight',1.3,1.1,'double'],['War Goose','bird',1,1.2],['Feud Spirit','ghost',1,1.1,'heal']],
 [{id:'lawn',n:'No-Man\'s Lawn',d:'Neatly mowed. Thoroughly cratered.',lv:0},
  {id:'trench',kills:30,n:'The Trenches',d:'Dug by both sides. Mostly into each other.',lv:2,ch:.22,mf:60},
  {id:'peace',kills:60,n:'The Peace Talks',d:'The two chiefs have fused into one very angry chief. Nobody knows how. Everyone knows why.',lv:4,boss:['The Two Chiefs (Fused)','knight',1,1],tag:'Boss'}],
 [nc('A Peace Treaty','A treaty lies on a table. It needs one signature. Both sides refuse to sign first.',['Sign it yourself',{xp:300,t:'You are now technically in charge of the island. Nobody listens.'}],['Use it as a napkin',{st:'sass',n:2,t:'Both sides applaud. Finally, something they agree on.'}])]);
Z('volcano','The Mildly Active Volcano',22,[22,26],'bad','The island has a volcano. It is mildly active. On a good day, it only erupts a little bit, on one person.',
 [['Magma Goblin','goblin',1.1,1.2],['Lava Golem','golem',1.5,1.1,'tank'],['Fire Moth','moth',.9,1.3,'double'],['Volcano Cultist','peasant',1,1.1,'drain']],
 [{id:'tubes',n:'The Lava Tubes',d:'Hot. Dark. The walls are melting. So are you.',lv:0},
  {id:'chamber',kills:25,n:'The Magma Chamber',d:'Rivers of lava. Bridges of bone. Signs saying "MIND THE LAVA".',lv:2,mf:60,ch:.2},
  {id:'caldera',kills:55,n:'The Caldera',d:'The volcano god\'s intern runs things now. The god is on sabbatical.',lv:4,boss:['The Volcano God\'s Intern','dragon',1,1],tag:'Boss'}],
 [nc('An Offering Altar','An altar at the edge of the lava. Offerings are encouraged.',['Offer 100 buttons',{cost:100,sp:2,t:'The volcano rumbles appreciatively. You feel stronger.'}],['Offer the Mayor (in spirit)',{st:'sass',t:'The volcano laughs. It is a deep, warm, terrifying laugh.'}])]);

// ---------- The Underneath ----------
Z('sewer','The Shire Sewers',8,[8,11],'sewer','Everything the Shire flushes ends up here, including several things that are still alive and very upset about it.',
 [['Sewer Rat','rat',.9,1.1],['Fatberg Fragment','blob',1.4,.9,'tank'],['Sewer Alligator (Baby)','fish',1,1.2,'double'],['Discarded Goldfish (Huge)','fish',1.1,1]],
 [{id:'pipes',n:'The Upper Pipes',d:'Damp, dark and recently used.',lv:0},
  {id:'fatberg',kills:25,n:'The Fatberg',d:'A mountain of grease, wipes and despair. It has a heartbeat.',lv:2,w:[1,4,1,1],ch:.2},
  {id:'throne',kills:50,n:'The Rat King\'s Throne',d:'Seven rats, tails knotted, wearing one crown. They make decisions by committee. Badly.',lv:3,boss:['The Rat King (All Seven)','rat',1,1],tag:'Boss'}],
 [nc('A Lost Wedding Ring','Something glints in the sludge. It is a wedding ring. There is still a finger in it.',['Take the ring',{item:'ring',mf:80,t:'You leave the finger. You are not a monster.'}],['Return it to the surface',{xp:120,t:'Somebody, somewhere, will be very confused.'}])]);
Z('fungus','The Fungal Depths',18,[18,21],'cave','Below the sewers, mushrooms grew in the dark, became intelligent and formed a book club. They have read nothing but mould.',
 [['Thinking Mushroom','shroom',1,1.1,'drain'],['Spore Cloud','ghost',.9,1.2],['Mycelium Golem','golem',1.5,1,'tank'],['Mushroom Knight','knight',1.2,1.1,'double']],
 [{id:'glow',n:'The Glowing Caverns',d:'Bioluminescent. Beautiful. Breathing.',lv:0},
  {id:'club',n:'The Book Club',d:'They\'re discussing "Mould: A Memoir". They want your opinion. Your honest opinion.',lv:2,mf:60,ch:.2,tag:'Better loot'}],
 [nc('A Talking Mushroom','"Eat me," says the mushroom. "Go on. I dare you."',['Eat it',{p:.5,a:{st:'weird',n:3,t:'Colours. Sounds. Truths. You will never be the same.'},b:{hp:-25,t:'It was a dare. You lost.'}}],['Politely decline',{st:'gum',t:'The mushroom respects you. It tells its friends.'}])]);
Z('deepdark','The Very Deep Dark',26,[26,30],'cave','Below everything, where the light gave up. Things live here that have no names, because nobody who named them came back to say.',
 [['Nameless Thing','blob',1.3,1.2,'heal'],['Eyeless Spider','spider',1,1.3,'double'],['Echo of an Adventurer','skel',1.1,1.2,'drain'],['The Dark Itself (a Bit)','ghost',1.2,1.2]],
 [{id:'edge',n:'The Edge of the Light',d:'The last place your lantern reaches. It flickers. It is scared too.',lv:0},
  {id:'below',n:'Below the Edge',d:'Nothing to see. Plenty to hear. All of it hungry.',lv:3,mf:100,ch:.25,tag:'Hardest · best loot'}],
 [nc('A Voice in the Dark','A voice whispers your name. Your full name. Your middle name too.',['Answer it',{xp:500,hp:-40,t:'It tells you a secret. It costs you some HP. Worth it.'}],['Run',{hp:50,t:'You run. Sensible. You live a little longer.'}])]);

Z('hoard','The Magpie Hoard',24,[26,30],'cave','A cavern where the Shire\'s magpies have stashed every shiny thing anyone ever lost: rings, earrings, lockets, three wedding bands and one very confused tiara. The magpies would like you to leave. The jewelry would like to be worn.',
 [['Thieving Magpie','bird',1,1.1,'double'],['Hoard Goblin','goblin',1.15,1.1],['Jewelry Box Mimic','p_mimic',1.3,1.15,'drain'],['Crow of Ill Repute','bird',1.05,1.2],['Glitter Golem','golem',1.4,1]],
 [{id:'nests',n:'The Magpie Nests',d:'Twigs, string and about four hundred earrings. Every nest has a magpie in it, and every magpie has opinions.',lv:0,tag:'Mostly jewelry'},
  {id:'pile',n:'The Glitter Pile',d:'The heart of the hoard: a hill of rings, lockets and chains. Something enormous is sleeping under it, and it is wearing all of it.',lv:4,mf:80,ch:.25,tag:'Hardest · endgame jewelry'}],
 [nc('A Magpie Offers a Trade','A magpie lands on your shoulder, drops a ring in your hand, and points at your buttons.',['Trade 500 buttons',{cost:500,xp:300,t:'It takes the buttons and flaps off. The ring was a curtain ring. Classic magpie.'}],['Keep your buttons',{xp:120,t:'The magpie takes the ring back and sulks. You feel richer, somehow.'}])]);

// ---------- The Grim Badlands ----------
Z('ruins','The Ruins of the First Tax Office',20,[20,24],'bad','The first tax office in the Shire, abandoned when it taxed itself out of existence. The forms are still filing themselves.',
 [['Ancient Auditor','goblin',1.1,1.1,'steal'],['Paperwork Wraith','paper',1,1.2,'drain'],['Tax Golem','golem',1.5,1,'tank']],
 [{id:'lobby',n:'The Crumbling Lobby',d:'Take a number. The number is 1. It has been 1 for 300 years.',lv:0},
  {id:'archive',n:'The Archive of Unpaid Debts',d:'Every debt ever owed. Several are yours. Several are your ancestors\'.',lv:2,mf:60,btn:1.5,tag:'Better loot · buttons'}],
 [nc('A Refund','A dusty envelope addressed to you. It is a tax refund from 1702.',['Open it',{btn:300,t:'Three hundred buttons! With interest, it should be more. It is not.'}],['Frame it',{st:'sass',n:2,t:'It is the most beautiful thing you own.'}])]);
Z('wastes','The Wastes of Wasted Time',24,[24,28],'bad','A desert made of every afternoon anyone ever wasted. It stretches forever. It feels longer.',
 [['Procrastination Imp','imp',1,1.2,'double'],['Sand Wraith','ghost',1.1,1.1,'drain'],['Dune Worm','blob',1.5,1.1,'tank'],['Lost Meeting','paper',1,1.2]],
 [{id:'dunes',n:'The Dunes',d:'Sand made of Tuesday afternoons.',lv:0},
  {id:'oasis',n:'The Mirage Oasis',d:'An oasis that isn\'t there. The monsters in it definitely are.',lv:2,ch:.22,mf:80,tag:'Better loot'}],
 [nc('An Hourglass','A giant hourglass, half buried. The sand is running up.',['Flip it',{xp:400,t:'You lose an afternoon. You gain experience. Fair trade.'}],['Pocket some sand',{st:'weird',n:2,t:'The sand whispers dates at you. All of them Tuesdays.'}])]);
Z('tower','The Tower of Unanswered Questions',28,[28,32],'bad','A tower built by philosophers to ask the ultimate question. They forgot what it was halfway up. Now everything inside just asks "why?".',
 [['Philosopher Ghost','ghost',1.1,1.2,'drain'],['Living Question Mark','imp',1,1.3,'double'],['Rhetorical Golem','golem',1.6,1.1,'tank'],['Thought Moth','moth',1,1.3]],
 [{id:'f1',n:'Floor 1: Who?',d:'Everything here asks who you are. You are not sure anymore.',lv:0,key:{id:'tower',ch:.1,after:12},tag:'Question Key'},
  {id:'f2',need:'tower',n:'Floor 2: What?',d:'Everything here asks what you want. The honest answer is "soup".',lv:2},
  {id:'f3',need:'tower',kills:35,n:'Floor 3: When?',d:'Everything here asks when. Time is soft here. It sticks to your boots.',lv:3,mf:80,ch:.22},
  {id:'top',need:'tower',kills:65,n:'The Top: Why?',d:'The Question itself lives at the top. It wants an answer. Any answer. It will accept violence.',lv:5,boss:['The Question','imp',1,1],tag:'Final boss'}],
 [nc('A Philosopher\'s Note','A note pinned to the wall: "If you are reading this, why?"',['Think about it',{xp:600,t:'You think. It hurts. You learn.'}],['Write "because" underneath',{st:'sass',n:3,t:'The tower shudders. Somewhere, a philosopher weeps.'}])]);

// ---------- regions ----------
const REG=[
 {id:'village',n:'Pumpernickel Village',s:'Village',biome:'town',lv:1,x:195,y:215,d:'The heart of the Shire. Shops, quests, a manor nobody should enter, and a hedge nobody should go behind.',
  locs:[['town',200,150],['camp',90,220],['arena',315,115],['hedge',300,225],['manor',95,120]]},
 {id:'fields',n:'The Suspicious Fields',s:'Fields',biome:'field',lv:1,x:150,y:305,d:'Rolling fields around the village. The grass watches. The pumpkins remember. Something lives in a hole.',
  locs:[['meadow',55,205],['laundry',150,210],['socks',200,282],['pumpkin',140,120],['grave',245,205],['moth',230,115],['tax',320,122],['vault',340,212],['leek',50,115]]},
 {id:'woods',n:'The Murkwood',s:'Murkwood',biome:'woods',lv:3,x:55,y:205,d:'Dark, whispering woods west of the village. The trees gossip. A lost village of brunch waits in the deep.',
  locs:[['whisper',80,230],['tavern',200,258],['compost',315,225],['maze',150,145],['brunch',300,112]]},
 {id:'mtns',n:'The Lumpy Mountains',s:'Mountains',biome:'mtn',lv:1,x:225,y:62,d:'Big, lumpy and cold. Beginners train at the bottom. Goats rule the middle. Nobody rules the top.',
  locs:[['beginner',60,250],['goat',175,205],['mine',305,245],['lodge',295,125],['peak',150,112]]},
 {id:'coast',n:'The Soggy Coast',s:'Coast',biome:'coast',lv:10,x:345,y:205,d:'East of the Shire, the land gives up and the sea takes over. Crabs, pirates and a lighthouse that keeps things in jars.',
  locs:[['beach',85,240],['light',70,122],['cove',190,175],['shallows',320,235],['reef',330,120]]},
 {id:'isle',n:'The Isle of Feuds',s:'Isle',biome:'isle',lv:16,x:345,y:355,need:'ferry',d:'An island where the druids and the rugby club have feuded for 300 years. Also, a volcano. Needs a ferry ticket.',
  locs:[['druids',115,210],['rugby',300,215],['battle',205,190],['volcano',210,108]]},
 {id:'under',n:'The Underneath',s:'Underneath',biome:'sewer',lv:8,x:225,y:390,d:'Beneath the Shire: sewers, the mob, the Bottomless Pantry, the Abyss, and a dark so deep it has its own weather.',
  locs:[['sewer',80,112],['mob',230,115],['pantry',345,168],['fungus',135,212],['abyss',258,242],['deepdark',55,272],['hoard',352,270]]},
 {id:'bad',n:'The Grim Badlands',s:'Badlands',biome:'bad',lv:9,x:62,y:72,d:'North-west of everything good. Grumblesnatch\'s lair, the Endless Queue, and a tower full of questions.',
  locs:[['lair',80,232],['queue',215,242],['ruins',330,185],['wastes',110,132],['tower',245,122]]}];
const LOCMETA={town:['Pumpernickel Village','Village Square','town'],camp:['The Campground','Campground','camp'],arena:['The Arena','Arena','arena'],abyss:['The Abyss','Abyss','abyss'],socks:['The Sock Catacombs','Catacombs','dun'],vault:['The Audit Vaults','Vaults','dun'],pantry:['The Bottomless Pantry','Pantry','dun']};
const SHORT=n=>n.replace(/^The /,'').replace(/ of .*/,'').replace(/ \(.*\)/,'');
LOCS.length=0;
for(const r of REG)for(const[id,x,y]of r.locs){const z=ZN.find(q=>q.id===id),m=LOCMETA[id];LOCS.push({id,reg:r.id,n:m?m[0]:z.n,s:m?m[1]:SHORT(z.n),k:m?m[2]:'zone',x,y})}
const regOf=id=>(LOCS.find(l=>l.id===id)||{}).reg||null;
const regLock=r=>isMod?'':S.lv<r.lv?`Level ${r.lv}`:r.need&&!(S.keys||{})[r.need]?`Needs ${KEYS[r.need].n}${keySrc(r.need)}`:'';
const zoneLock=z=>{const L=LOCS.find(l=>l.id===z.id);const r=L&&REG.find(q=>q.id===L.reg);return(r&&regLock(r))||(isMod?'':S.lv<z.lv?`Level ${z.lv}`:'')};
const zk=id=>(story().cnt['z:'+id]||0);
function subLock(z,s){if(isMod)return'';const k=S.keys||{};
 if(s.req&&S.lv<s.req)return`Requires level ${s.req}`;
 if(s.need&&!k[s.need])return`Needs ${KEYS[s.need].n}${keySrc(s.need)}`;
 if(s.needAll){const miss=s.needAll.filter(x=>!k[x]);if(miss.length)return`Needs ${miss.map(x=>KEYS[x].n.replace(/^The Relic of /,'')).join(', ')} relic${miss.length>1?'s':''}`}
 if(s.kills&&zk(z.id)<s.kills)return`Defeat ${s.kills} monsters in ${z.n} (${zk(z.id)} so far)`;
 if(s.boss&&(S.zb||{})[z.id+':'+s.id]===today())return'Defeated today. Back tomorrow (real-world day).';return''}
function zoneBoss(z,s){const ml=R(...z.ml)+s.lv+(z.ml[1]<5?0:2),b=s.boss;S.zb=S.zb||{};
 const f={n:b[0],sp:b[1],lv:ml,hp:Math.round((12+ml*8)*2.4*2*b[2]*MS(ml)),atk:Math.round((2+ml*1.4)*1.5*1.05*b[3]*MA(ml)),xp:Math.round((6+ml*4)*8),b:[ml*10,ml*20],spc:'boss',dboss:1,zboss:1,aff:[]};
 Object.assign(f,{max:f.hp,z:z.id,sub:s.id,over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0});S.fight=f;S.view='fight';
 S.log=[`<p><b class="r-unique">${f.n}</b> blocks your way. ${pick(MQ[f.n]||GQ)} <span class="soft">(Level ${ml}. Attacks twice, heals once, and loses its temper at half health. Once per day.)</span></p>`]}
function zoneWin(f){if(f.dun||!f.sub)return;const s=subOf(f.z,f.sub);if(!s)return;S.keys=S.keys||{};const d=D();
 if(f.zboss){S.zb=S.zb||{};S.zb[f.z+':'+f.sub]=today();const y=story();y.cnt['b:'+f.z]=(y.cnt['b:'+f.z]||0)+1;
  L.push(`<p class="r-unique"><b>${f.n} is defeated!</b></p>`);for(let i=0;i<3;i++)giveL(genItem(f.lv,d.mf+250));
  if(Math.random()<.15||M('mf')){const p=UNQ.filter(u=>!u.dun&&u.lv<=f.lv+3);if(p.length){const u=pick(p);giveL(mk({...u,r:'unique',ilvl:f.lv,req:u.lv,mods:{...u.mods}}))}}
  if(s.gives&&!S.keys[s.gives]){S.keys[s.gives]=1;L.push(`<p class="r-set"><b>You got ${KEYS[s.gives].n}!</b></p>`)}
  S.cons.stew=(S.cons.stew||0)+2;L.push('<p>It drops 2 Hearty Stews.</p>');return}
 const kq=s.key;if(kq&&!S.keys[kq.id]&&zk(f.z)>=kq.after&&(Math.random()<kq.ch||M('mf'))){S.keys[kq.id]=1;L.push(`<p class="r-set"><b>You found ${KEYS[kq.id].n}!</b> ${KEYS[kq.id].d}</p>`)}}

// ---------- maps ----------
// ---------- map UI: context first ----------
const SVG_IC={story:'<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z"/>'};
function locRange(id){const z=ZN.find(q=>q.id===id),g=DUN.find(q=>q.id===id);if(z&&z.ml){const s=SUBZ[z.id]||[];return[z.ml[0],z.ml[1]+Math.max(0,...s.map(q=>(q.lv||0)+(q.boss?2:0)))]}if(z&&z.mob)return[Math.max(8,S.lv),Math.max(8,S.lv)+3];if(z&&z.post)return[S.lv,S.lv+2];if(z&&z.boss)return[10,10];if(g)return[g.lv,g.lv+4];if(id==='abyss')return[ABYLV,ABYLV+10];return null}
function fit(rg){if(!rg)return'';const[a,b]=rg;return b<S.lv-4?'easy':a>S.lv+2?'hard':'good'}
const FITL={easy:'Easy for you',good:'Good for your level',hard:'Tough for you'};
function locLv(L){const rg=locRange(L.id);if(!rg)return'';return L.id==='abyss'?`Lv ${rg[0]}+ · endless`:L.k==='dun'?`Lv ${rg[0]}+ · harder modes deeper`:rg[0]===rg[1]?`Lv ${rg[0]}`:`Lv ${rg[0]}–${rg[1]}`}
function goals(){const y=story(),out={};const add=(id,txt)=>{if(!id||!LOCS.find(l=>l.id===id))return;(out[id]=out[id]||[]).push(txt)};
 const mc=CH[y.mq.ch];if(mc){const o=mc.o||{};add(o.z&&o.t!=='zboss'?o.z:o.d||mc.go||o.z,`Story: ${mc.t}`)}
 for(const q of SQ){const s=y.sq[q.id];if(s&&s.state==='active')add(q.o.z||q.o.d||q.go,`Quest: ${q.t}`)}
 if(S.bounty&&S.bounty.day===today())for(const b of S.bounty.list)if(!b.claimed&&b.z)add(b.z,'Bounty');return out}
function regInfo(r){const locs=LOCS.filter(l=>l.reg===r.id),rgs=locs.filter(l=>l.k==='zone'||l.k==='dun').map(l=>locRange(l.id)).filter(Boolean),g=goals();if(!rgs.length)rgs.push([r.lv,r.lv]);
 return{locs,lo:Math.min(...rgs.map(x=>x[0])),hi:Math.max(...rgs.map(x=>x[1])),goals:locs.filter(l=>g[l.id]).length,story:locs.some(l=>(g[l.id]||[]).some(t=>t.startsWith('Story'))),good:locs.filter(l=>!locLock(l)&&fit(locRange(l.id))==='good').length}}
function nextH(){const g=goals(),recs=[];
 for(const[id,ts]of Object.entries(g)){const L=LOCS.find(l=>l.id===id);recs.push({L,why:ts[0],more:ts.length-1,pri:ts[0].startsWith('Story')?0:1})}
 recs.sort((a,b)=>a.pri-b.pri);
 if(recs.length<3){const good=LOCS.filter(l=>l.k==='zone'&&!locLock(l)&&fit(locRange(l.id))==='good'&&!g[l.id]).sort((a,b)=>locRange(b.id)[0]-locRange(a.id)[0]);for(const L of good.slice(0,3-recs.length))recs.push({L,why:'Good for your level',more:0,pri:2})}
 if(!recs.length)return'';
 return`<div class="card pad nextp"><h3 style="margin:0 0 8px">Where to next</h3><div class="nextl">${recs.slice(0,4).map(r=>{const reg=REG.find(q=>q.id===r.L.reg);return`<button class="nextb ${r.pri===0?'story':''}" data-a="loc" data-v="${r.L.id}">${r.pri===0?`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SVG_IC.story}</svg>`:ic(r.pri===1?'story':'map')}<span><b>${esc(r.L.n)}</b><span class="soft">${esc(r.why)}${r.more?` +${r.more} more`:''} · ${esc(reg?reg.s:'')} · ${locLv(r.L)}</span></span><span class="go">›</span></button>`}).join('')}</div></div>`}
const KMAP=(()=>{const P={village:'#7a5a3a',fields:'#3d6b35',woods:'#1f4a2a',mtns:'#5a6476',coast:'#2b5b7a',isle:'#2f5a3a',under:'#3a2f27',bad:'#6b4a2c'};
 return`<svg viewBox="0 0 400 430" class="wsvg" aria-hidden="true"><rect width="400" height="430" fill="#0c100c"/>
 <path d="M300 0Q280 120 300 200T260 430H400V0z" fill="#0f2434"/>${[60,140,220,300,380].map((y,i)=>`<path d="M${330+i%2*20} ${y}q8-5 16 0" stroke="#3a6f8f" fill="none" opacity=".6"/>`).join('')}
 <path d="M200 220Q120 210 60 200M200 220Q190 140 170 70M200 220Q280 230 340 230M200 220Q180 280 150 310M200 220Q210 320 220 390M200 220Q120 140 60 80M340 230Q350 300 350 360" class="mroad"/>
 ${REG.map(r=>`<circle cx="${r.x}" cy="${r.y}" r="${r.id==='village'?40:46}" fill="${P[r.id]}" opacity=".35"/><circle cx="${r.x}" cy="${r.y}" r="${r.id==='village'?40:46}" fill="none" stroke="${P[r.id]}" stroke-width="2" opacity=".8"/>`).join('')}</svg>`})();
function kingdomH(){const nreg=REG.slice().sort((a,b)=>a.lv-b.lv);
 const pins=REG.map(r=>{const lk=regLock(r),i=regInfo(r),f=lk?'':fit([i.lo,i.hi]);return`<button class="kpin ${lk?'lk':f} ${r.x<70?'el':r.x>330?'er':''}" style="left:${r.x/4}%;top:${Math.min(96,(r.y+(r.id==='village'?38:42))/4.3)}%" data-a="reg" data-v="${r.id}" aria-label="${r.n}, levels ${i.lo} to ${i.hi}${lk?', locked: '+lk:''}${i.story?', story quest here':''}">${i.story?`<svg class="ic star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SVG_IC.story}</svg>`:''}${lk?ic('lock'):''}<b>${r.s}</b><small>Lv ${i.lo}–${i.hi}</small></button>`}).join('');
 const cards=nreg.map(r=>{const lk=regLock(r),i=regInfo(r),f=lk?'':fit([i.lo,i.hi]);return`<button class="card regc ${lk?'lk':''}" data-a="reg" data-v="${r.id}">${regionPic(r.id)}<span class="regb"><b>${r.n}</b><span class="soft">Levels ${i.lo}–${i.hi} · ${i.locs.length} places</span><span class="chips">${lk?`<span class="lockc">${ic('lock')}${lk}</span>`:`<span class="fit ${f}">${FITL[f]}</span>`}${i.story?'<span class="storyc">★ Story</span>':''}${i.goals&&!i.story?`<span>${i.goals} quest${i.goals>1?'s':''}</span>`:''}</span></span></button>`}).join('');
 return`<div class="ph"><div><h1>The Kingdom of the Shire</h1><span class="soft">Pick a region, then a place. Green means good for your level (${S.lv}).</span></div></div>
 ${raidBan()}${nextH()}${recentH()}<div class="wmap kmap">${KMAP2}${pins}</div>
 <div class="legend"><span><i class="lg good"></i>Good for you</span><span><i class="lg easy"></i>Easy</span><span><i class="lg hard"></i>Tough</span><span><i class="lg lk"></i>Locked</span><span>★ Story quest</span></div>
 <h3 class="sh" style="margin:18px 0 8px">Regions</h3><div class="regl">${cards}</div>
 <p class="soft" style="margin-top:12px">${pick(FACT)} Adventures are unlimited. Sleep (in the ⋯ menu) to heal up and start a new day.</p>`}
function regionH(id){const r=REG.find(q=>q.id===id);if(!r)return kingdomH();const lk=regLock(r),i=regInfo(r),g=goals();
 const back=`<button class="btn sm ghost" data-a="regback">← Kingdom</button>`;
 const hd=`<div class="ph"><div>${back}<h1 style="margin-top:4px">${r.n}</h1><span class="soft">Levels ${i.lo}–${i.hi} · ${i.locs.length} places</span></div></div><p class="regd">${r.d}</p>`;
 if(lk)return hd+`<div class="card pad"><span class="lock">${ic('lock')}${lk}</span></div>`;
 const locs=i.locs.slice().sort((a,b)=>locMin(a)-locMin(b));
 const KT={zone:'Zone',dun:'Dungeon',town:'Town',camp:'Home',arena:'PvP',abyss:'Endless dungeon'};
 const pins=locs.map((L,n)=>{const l2=locLock(L),f=l2?'lk':fit(locRange(L.id)),st=(g[L.id]||[]).some(t=>t.startsWith('Story'));return`<button class="rpin ${f} ${L.x<60?'el':L.x>340?'er':''}" style="left:${L.x/4}%;top:${L.y/3}%" data-a="loc" data-v="${L.id}" aria-label="${n+1}. ${L.n}"><span class="num">${n+1}</span>${st?'<span class="pst">★</span>':''}<span class="pl">${L.s}</span></button>`}).join('');
 const rows=locs.map((L,n)=>{const l2=locLock(L),rg=locRange(L.id),f=l2?'':fit(rg),z=ZN.find(q=>q.id===L.id),gd=DUN.find(q=>q.id===L.id),subs=z?(SUBZ[z.id]||[]):[],open=subs.filter(s=>!subLock(z,s)).length,boss=subs.find(s=>s.boss),bossUp=boss&&!subLock(z,boss),gl=g[L.id]||[];
  const d=(z&&z.d||gd&&gd.d||'').split(/(?<=[.!?])\s/)[0];
  return`<button class="card locc ${l2?'lk':''}" data-a="loc" data-v="${L.id}"><span class="lthumb">${lmArt(L.id,r.id)}<span class="num ${f||'lk'}">${n+1}</span></span><span class="locb"><span class="loct"><b>${esc(L.n)}</b><span class="tag">${KT[L.k]||'Place'}</span></span><span class="soft">${esc(d)}</span><span class="chips">${l2?`<span class="lockc">${ic('lock')}${l2}</span>`:`${rg?`<span class="fit ${f}">${locLv(L)}</span>`:''}${subs.length>1?`<span>${open}/${subs.length} areas open</span>`:''}${bossUp?'<span class="bossc">Boss ready</span>':''}`}${gl.map(t=>`<span class="${t.startsWith('Story')?'storyc':''}">${esc(t.startsWith('Story')?'★ '+t:t)}</span>`).join('')}</span></span><span class="go">›</span></button>`}).join('');
 return hd+`<div class="wmap rmap"><svg viewBox="0 0 400 300" class="wsvg" aria-hidden="true">${regionArt(r.id)}</svg>${pins}</div>
 <div class="legend"><span><i class="lg good"></i>Good for you</span><span><i class="lg easy"></i>Easy</span><span><i class="lg hard"></i>Tough</span><span><i class="lg lk"></i>Locked</span></div>
 <div class="list" style="margin-top:10px">${rows}</div>`}
function keysH(){const k=Object.keys(S.keys||{}).filter(x=>KEYS[x]);if(!k.length)return'';return`<div class="card pad" style="margin-top:14px"><h3 style="margin:0 0 6px">Keys and relics</h3><div class="chips">${k.map(x=>`<span title="${KEYS[x].d}">${KEYS[x].n}</span>`).join('')}</div></div>`}

// non-combat stat gains are capped per real day (unlimited adventures made them farmable)
const NCCAP=6;
function ncRun(fn){const st0={...S.st},sp0=S.sp;let r=fn();const gain=Object.keys(S.st).reduce((a,k)=>a+Math.max(0,S.st[k]-st0[k]),0)+Math.max(0,S.sp-sp0);
 if(gain>0){const t=today();if(!S.ncst||S.ncst.d!==t)S.ncst={d:t,n:0};let left=Math.max(0,NCCAP-S.ncst.n),over=Math.max(0,gain-left);S.ncst.n+=gain-over;
  if(over>0){let x=Math.min(over,Math.max(0,S.sp-sp0));S.sp-=x;over-=x;for(const k of Object.keys(S.st)){const g=Math.max(0,S.st[k]-st0[k]),y=Math.min(g,over);S.st[k]-=y;over-=y}
   r+=' <span class="soft">(You\'ve learned all you can from wandering today. Stat gains from events reset tomorrow.)</span>';clamp()}}return r}

const KEYHINT={ferry:'the beach or the lighthouse on the Soggy Coast',gear:'the Goat Ledge',bell:'a rental shack in the Briny Shallows'};
function keySrc(id){if(KEYHINT[id])return` (try ${KEYHINT[id]})`;for(const z of ZN)for(const s of (SUBZ[z.id]||[]))if(s.key&&s.key.id===id)return` (found in ${s.n}, ${z.n})`;return''}
function locMin(L){const z=ZN.find(q=>q.id===L.id),g=DUN.find(q=>q.id===L.id);return z&&z.ml?z.ml[0]:z?z.lv||0:g?g.lv:L.k==='abyss'?ABYLV:0}
// ---------- content pass: endgame gear, chapters, class quests, tips, milestones, homes, streaks ----------
BASES.weapon.push(['Grim Reaping Ladle',30,[30,52]],['The Final Spoon',35,[36,62]]);
BASES.head.push(['Bucket of Destiny',30,28],['Crown of Cutlery',35,34]);
BASES.body.push(['Fridge-Door Plate',30,38],['The Last Apron',35,46]);
BASES.trinket.push(['Haunted Egg Timer',25,0],['Pocket Sundial',33,0]);
BASES.offhand.push(['Cauldron Lid of Warding',29,20],['Grimoire of Final Recipes',34,0,{spellP:40,mp:32}]);
BASES.legs.push(['Trousers of Grim Purpose',30,28],['Pantaloons of the Last Stand',35,34]);
BASES.neck.push(['Choker of Many Regrets',27,0,{hp:40,armor:6}],['Amulet of the Endless Queue',34,0,{hp:55,armor:8}]);
BASES.ear.push(['Earring of Eavesdropping',27,0,{crit:5,dodge:3}],['Dangle of Doom',34,0,{crit:6,dodge:4}]);
BASES.ring.push(['Ring of Quiet Menace',27,0,{dmg:6}],['Band of the Final Boss',34,0,{dmg:8}]);
UNQ.push(
 {slot:'weapon',base:'Ladle',name:'The Ladle That Ended Soup',lv:26,min:34,max:58,mods:{brawn:18,ls:8,crit:10,dmgP:35}},
 {slot:'weapon',base:'Quill',name:'The Quill of Final Assessment',lv:28,min:22,max:40,mods:{weird:20,spellP:60,mpr:4}},
 {slot:'body',base:'Apron',name:'The Apron of the Last Supper',lv:27,armor:44,mods:{gum:18,hpP:25,hpr:6}},
 {slot:'head',base:'Crown',name:'The Crown of Unanswered Questions',lv:30,armor:30,mods:{all:12,mf:60}},
 {slot:'offhand',base:'Lid',name:'The Pot Lid at the End of the World',lv:31,armor:26,mods:{hpP:25,refl:25,dodge:6}},
 {slot:'legs',base:'Trousers',name:'Trousers of the Long Goodbye',lv:29,armor:28,mods:{sass:16,dodge:10,gf:40}},
 {slot:'ring',base:'Ring',name:'The Ring of Encore',lv:32,mods:{dbl:15,dmgP:25,crit:8}},
 {slot:'neck',base:'Locket',name:'Locket Containing Your Own Photo',lv:33,mods:{all:10,hp:80,ls:6}},
 {slot:'ear',base:'Earring',name:'Earring of the Last Word',lv:34,mods:{crit:14,sass:14,spellP:30}},
 {slot:'trinket',base:'Hourglass',name:'The Hourglass of Borrowed Time',lv:35,mods:{all:14,hpr:8,mpr:5}});

// ---------- class starting weapons ----------
const STARTW={spoon:'Rusty Ladle',acct:'Sharpened Quill',bard:'Out-of-Tune Lute',chef:'Blunt Cleaver',goose:'Goose-Feather Wand',dance:'Ribboned Baton'};

// ---------- chapters: a level-11 interlude, and an epilogue after The Question ----------
CH.splice(5,0,{t:'The Baron\'s Minotaur',g:'baron',lv:11,o:{t:'zboss',z:'maze'},go:'maze',sum:'The Baron\'s great-grandfather planted a hedge maze, walked in, and became the maze. Now there is a Topiary Minotaur at its centre and the Baron wants his garden back.',
 intro:[['baron','I say, adventurer. You\'ve dealt with goblins and Grumblesnatch. Surely you can deal with a shrub.'],{c:[['What kind of shrub?','A shrub shaped like a bull. With horns. That eats people. It\'s a family heirloom.'],['Why not trim it yourself?','I DID. It trimmed me back.']]},['baron','The Hedge Maze is in the Murkwood. Fight your way to the centre. Defeat the Minotaur. Do not, under any circumstances, admire the topiary.']],
 done:[['baron','You defeated it? Wonderful. Was it... very hedge-like?'],['you','It had a hedge where its heart should be.'],['baron','That was great-grandfather. He always was a bit shrubby. Here, take this. A family treasure. We have far too many.']],r:{xp:2500,btn:1500,item:{r:'rare',il:14}}});
CH.push({t:'The Answer',g:'philo',lv:30,o:{t:'zboss',z:'tower'},go:'tower',sum:'At the top of the Tower of Unanswered Questions lives The Question itself. The Queue Philosopher has waited three hundred years for someone to answer it.',
 intro:[['philo','I have stood in this queue for three centuries waiting for one thing. An answer.'],['philo','At the top of the Tower of Unanswered Questions lives The Question. It asks "why?". Nobody has ever answered.'],{c:[['Why?','...That is exactly what it says. You will get on well.'],['Can I just hit it?','Historically, that is how most questions in the Shire get resolved.']]},['philo','Go. Climb. Answer. I will hold your place in line.']],
 done:[['philo','You answered The Question? What did you say?'],['you','I hit it until it stopped asking.'],['philo','...Profound. Deeply Shire. The queue moved one step. For the first time since 1704.'],['philo','THE END. Genuinely. The queue is still very long, though.']],r:{xp:30000,btn:20000,sp:10,item:{r:'unique',il:35}}});

// ---------- class side quests (one per class, level 4) ----------
SQ.push(
 {id:'cls_spoon',cls:'spoon',g:'sister',t:'A Ladle\'s Work',lv:4,o:{t:'kill',z:'meadow',n:25},go:'meadow',
  offer:[['sister','Every Ladle Reaper must reap. Twenty-five dandelions, sheep, slimes. Whatever is in the meadow.'],['sister','It is not about the killing. It is about the ladling. Mostly the killing.']],
  done:[['sister','Twenty-five! The ladle remembers. Take this. It has reaped before. It will reap again.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'weapon'}}},
 {id:'cls_acct',cls:'acct',g:'clerk',t:'Audit Season',lv:4,o:{t:'kill',z:'tax',n:20},go:'tax',
  offer:[['clerk','A Tax Warlock, here? Splendid. The goblins in the Tax Office haven\'t filed their returns.'],['clerk','Audit twenty of them. Aggressively. Bring a quill. Bring several.']],
  done:[['clerk','Twenty audits! The paperwork alone will take me a lifetime. Here, a ring from the lost property drawer. Nobody claimed it. Nobody claims anything here.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'ring'}}},
 {id:'cls_bard',cls:'bard',g:'nana',t:'A Song for the Dead',lv:4,o:{t:'kill',z:'laundry',n:20},go:'laundry',
  offer:[['nana','A Dirgemonger! Lovely. My late husband haunts the laundromat. Him and his friends.'],['nana','Sing them twenty funeral songs. With your fists, if needed. They were never musical.']],
  done:[['nana','They\'ve gone quiet. Thank you, dear. Here\'s his necklace. He won\'t need it. He hasn\'t needed it for years.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'neck'}}},
 {id:'cls_chef',cls:'chef',g:'gerald',t:'Fresh Ingredients',lv:4,o:{t:'kill',z:'meadow',n:25},go:'meadow',
  offer:[['gerald','Grave Gourmet, eh? I sell "meat". Very popular. Don\'t ask what kind.'],['gerald','Bring me twenty-five fresh... ingredients from the meadow. I\'ll know if they\'re not fresh. I can always tell.']],
  done:[['gerald','Perfect. Lovely marbling. Take this off-hand. I use it as a cutting board. And as a shield, on bad days.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'offhand'}}},
 {id:'cls_goose',cls:'goose',g:'bea',t:'Bird Business',lv:4,o:{t:'killm',m:'Goose with Opinions',n:12},go:'meadow',
  offer:[['bea','A Honkromancer. Of course. The meadow geese have unionised against the bees.'],['bea','Twelve of them need to be... reasoned with. In your language. Honking, mostly.']],
  done:[['bea','The bees are free! The geese are furious. Here, an earring. It\'s a feather. It\'s THEIR feather. They\'ll know.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'ear'}}},
 {id:'cls_dance',cls:'dance',g:'lint',t:'The Last Waltz',lv:4,o:{t:'kill',z:'laundry',n:20},go:'laundry',
  offer:[['lint','A Death Waltzer, darling! The ghosts at the laundromat haven\'t danced since 1911.'],['lint','Lead twenty of them in a final waltz. A very final waltz. Mind their feet. They don\'t have any.']],
  done:[['lint','Magnificent, darling! Twenty curtain calls. Take these trousers. They were for dancing. Now they\'re for you.']],r:{xp:250,skp:1,item:{r:'rare',il:6,slot:'legs'}}});

// ---------- homes: two more tiers to spend buttons on ----------
HOMES.push({n:'Lighthouse Annex',c:60000,adv:12,xp:30,mf:35,d:'A spare room in a lighthouse. The light keeps you up. So does the keeper.'},
 {n:'Gravy Manor (Restored)',c:150000,sig:40,adv:15,xp:40,mf:50,d:'Lord Gravy\'s old house, scrubbed clean. Mostly. The walls still smell faintly of gravy. So does the Lord.'});
HOMEART.push(HOMEART[HOMEART.length-1],HOMEART[HOMEART.length-1]);

// ---------- Abyss milestones ----------
const ABYMS={5:{sig:15,btn:3000},10:{sig:30,btn:8000},15:{sig:50,btn:20000,u:1},20:{sig:80,btn:40000,u:1},25:{sig:120,btn:80000,u:1},30:{sig:200,btn:150000,u:1}};
function abyssMilestone(t){const m=ABYMS[t];S.abyMs=S.abyMs||{};if(!m||S.abyMs[t])return'';S.abyMs[t]=1;S.sig=(S.sig||0)+m.sig;S.btn+=m.btn;let h=`<p class="r-unique"><b>Abyss milestone: tier ${t}!</b> +${m.sig} sigils, +${m.btn.toLocaleString()} buttons${m.u?', and a Legendary':''}.</p>`;
 if(m.u){const it=genItem(Math.min(35,S.lv+t/5|0),300,'unique');addItem(it);h+=`<p>The Abyss coughs up ${nm(it)}.</p>`}return h}

// ---------- tips for new players ----------
const TIPS={fight:'<p><b>Tip:</b> Tap <b>Attack</b> or a skill. <b>Auto</b> fights for you. Drink soup from <b>Items</b> when you\'re low.</p>',
 sp:'<p><b>Tip:</b> You have points to spend. Open <b>Hero</b> for stat points and <b>Skills</b> for skill points.</p>',
 eq:'<p><b>Tip:</b> You found an upgrade! Look for the green <b>▲</b> and tap <b>Equip</b>, or use <b>Hero › Gear › Auto-equip</b>.</p>',
 dead:'<p><b>Tip:</b> You were Beaten Up. Eat soup from the <b>Bag</b>, or <b>Sleep</b> in the ⋯ menu to heal fully.</p>',
 map:'<p><b>Tip:</b> The Kingdom has 8 regions. Tap one to see its places. Your story quest shows where to go next.</p>'};
function tipsCheck(){if(!S||creating||!S.tips)return;const t=S.tips;let k=null;
 if(S.view==='fight'&&S.fight&&!S.fight.over&&!t.fight)k='fight';else if(S.hp<=0&&!t.dead)k='dead';else if((S.sp||S.skp)&&S.lv>=2&&!t.sp)k='sp';else if(S.view==='map'&&!S.loc&&!S.reg&&!t.map&&S.lv<=2)k='map';else if(!t.eq&&S.lv<=8&&S.bag.some(it=>canEq(it)&&gearDelta(it)>0))k='eq';
 if(k){t[k]=1;setTimeout(()=>toast(TIPS[k]),400)}}

// ---------- daily streak ----------
function streakCheck(){if(!S||creating)return;const t=today();if(S.streakDay===t)return;const y=new Date();y.setDate(y.getDate()-1);const yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
 S.streak=S.streakDay===yd?(S.streak||0)+1:1;S.streakDay=t;const n=Math.min(7,S.streak),b=40*n*Math.max(1,Math.ceil(S.lv/5));S.btn+=b;if(n===7)S.sig=(S.sig||0)+3;
 if(S.streak>1)setTimeout(()=>toast(`<p><b>Day ${S.streak} streak!</b> Welcome back. +${b} buttons${n===7?' and 3 Abyss Sigils':''}. Come back tomorrow for more.</p>`),900)}

// ---------- recent places ----------
function recentH(){const r=(S.recent||[]).filter(x=>{const[z]=x.split(':');return ZN.find(q=>q.id===z)});if(!r.length)return'';
 return`<div class="recent"><span class="soft">Jump back in:</span>${r.map(x=>{const[z,sb]=x.split(':'),zz=ZN.find(q=>q.id===z),s=subOf(z,sb);return`<button class="btn sm" data-a="go" data-v="${x}" ${S.hp<=0?'disabled':''}>${esc(SHORT(zz.n))}${s?' · '+esc(s.n.replace(/^The /,'')):''}</button>`}).join('')}</div>`}
function noteRecent(id,sub){if(id==='lair'||id==='queue')return;const k=id+':'+(sub||'');S.recent=[k,...(S.recent||[]).filter(x=>x!==k)].slice(0,3)}

// ---------- display case reward ----------
function curatorH(){const all=[...ULTRA,...CURIO],got=all.filter(u=>(S.found||{})[u.name]).length;if(S.curator)return'<p class="good" style="margin:8px 0 0"><b>Curator of the Shire:</b> +15% magic find and +15% buttons found, forever.</p>';
 return got>=all.length?'<div class="actbar"><button class="btn pri" data-a="curator">Claim the Curator\'s reward</button></div>':`<p class="soft" style="margin:8px 0 0">Fill the whole case (${got}/${all.length}) to become Curator of the Shire: +15% magic find and +15% buttons found, forever.</p>`}
// ---------- World Raid: one shared boss for the whole Shire, raid gear ----------
const RAIDLV=15,RAIDR=8,RAIDA=3;
Object.assign(SP,{
 colossus:'<circle cx="50" cy="14" r="10"/><path d="M44 12h3M53 12h3"/><path d="M44 19q6-4 12 0"/><path d="M50 24v34"/><path d="M28 30h44"/><path d="M28 30q-12 14-14 30M72 30q12 14 14 30"/><circle cx="13" cy="62" r="5"/><circle cx="87" cy="62" r="5"/><path d="M50 58l-14 36M50 58l14 36"/><path d="M30 94h-8M70 94h8"/><path d="M40 2l4 4M60 2l-4 4M50 0v4"/><path d="M38 40l24 6M40 48l20-4" stroke-dasharray="2 3"/>',
 stockpot:'<path d="M18 40h64l-6 50H24z"/><path d="M14 40h72"/><path d="M10 46q-6 0-6 8t8 6M90 46q6 0 6 8t-8 6"/><path d="M30 40q4-16 20-16t20 16"/><circle cx="50" cy="22" r="3"/><circle cx="38" cy="60" r="4"/><circle cx="62" cy="60" r="4"/><circle cx="39" cy="61" r="1.5" fill="currentColor"/><circle cx="61" cy="61" r="1.5" fill="currentColor"/><path d="M40 76q10-6 20 0"/><path d="M30 18q-4-8 2-14M50 12q-4-8 2-12M70 18q-4-8 2-14" stroke-dasharray="3 3"/>',
 leviathan:'<path d="M6 70q14-30 34-20t30-12q16-10 24 4q-10 2-12 10q6 6 2 10q-10-2-16 6q-8 14-30 12T6 70z"/><circle cx="78" cy="42" r="3"/><path d="M84 52l6 2M82 56l6 4" /><path d="M24 62l4-8 4 8 4-8 4 8"/><path d="M70 30l-4-12h18l-4 12"/><path d="M68 30h18"/><path d="M14 80q-8 8-12 4M30 82q-2 10-8 12"/><rect x="40" y="70" width="14" height="10" rx="1"/><path d="M43 74h8M43 77h6"/>'});
const RAIDB=[
 {n:'The Grumbling Colossus',sp:'colossus',bio:'mtn',d:'A giant made of every complaint the Shire ever filed. It has been asleep under the Lumpy Mountains. It is awake now, and it has notes.',mech:'Every third round it stomps, shaking the ground for damage your armor can\'t block.',wpn:'Colossus Knuckle'},
 {n:'Big Soup, the Colossal Stockpot',sp:'stockpot',bio:'field',d:'The village soup pot, left on the stove for nine hundred years. It is now large, warm and furious. It contains at least one entire cow.',mech:'Every third round it boils over, scalding you and draining a quarter of your MP.',wpn:'The Ladle of Big Soup'},
 {n:'The Tax Leviathan',sp:'leviathan',bio:'coast',d:'Something vast rises from the Soggy Coast, wearing a visor. It is here to collect. It always collects.',mech:'Every third round it audits you, taking 12% of your max HP as a penalty fee.',wpn:"The Leviathan's Red Pen"}];

// raid gear: reference stats at level 35, scaled to your level when awarded
SETS.raid={dun:'raid',n:'The Colossal Regalia',items:[
 {slot:'head',base:'Crown',name:'Crown of the Fallen Giant',lv:15,armor:30,mods:{all:9,hpP:10}},
 {slot:'body',base:'Cardigan',name:'Colossus-Plate Cardigan',lv:15,armor:48,mods:{hp:130,refl:12}},
 {slot:'legs',base:'Trousers',name:'Trousers of Tremendous Stature',lv:15,armor:34,mods:{brawn:10,sass:10,dodge:6}},
 {slot:'offhand',base:'Pot Lid',name:'Stockpot Lid of Warding',lv:15,armor:22,mods:{dmgP:18,spellP:18}},
 {slot:'neck',base:'Pendant',name:'Leviathan Tooth Pendant',lv:15,mods:{crit:10,mf:40,gf:40}},
 {slot:'ring',base:'Signet',name:'Signet of the Raid Party',lv:15,mods:{all:7,ls:4}}],
 bon:{2:{dmgP:15,hpP:10},4:{crit:10,all:10,dbl:8},6:{dmgP:30,spellP:30,refl:15,ls:5}}};
const RAIDW={
 melee:{slot:'weapon',base:'Knuckle',name:'Colossus Knuckle',min:46,max:74,mods:{brawn:22,crit:12,dmgP:45,dbl:8}},
 spell:{slot:'weapon',base:'Ladle',name:'The Ladle of Big Soup',min:30,max:52,mods:{weird:24,spellP:70,mpr:5,hpP:10}},
 verbal:{slot:'weapon',base:'Pen',name:"The Leviathan's Red Pen",min:34,max:58,mods:{sass:24,crit:16,spellP:50,dmgP:20}}};
function raidScale(t,lv){const k=Math.max(.45,lv/35),sc=v=>Math.max(1,Math.round(v*k)),mods={};for(const x in t.mods)mods[x]=sc(t.mods[x]);
 const it={slot:t.slot,base:t.base,name:t.name,r:'raid',ilvl:lv+5,req:Math.min(LVCAP,Math.max(RAIDLV,lv)),mods};if(t.min){it.min=sc(t.min);it.max=sc(t.max)}if(t.armor)it.armor=sc(t.armor);return it}
const raidPiece=(lv,name)=>{const s=SETS.raid.items,have=new Set([...S.bag,...Object.values(S.eq||{})].filter(Boolean).map(x=>x.name)),fresh=s.filter(i=>!have.has(i.name)),i=name?s.find(x=>x.name===name):pick(fresh.length?fresh:s);return mk({...raidScale(i,lv),set:'raid'})};
const raidWeapon=lv=>mk(raidScale(RAIDW[CLS[S.cls].kind]||RAIDW.melee,lv));
const RD={cur:null,left:null,top:[],err:'',busy:false,loaded:0};
const raidOn=()=>!!(window.SUPA&&window.SUPA.raid&&window.SUPA.uid);
const raidName=()=>(S.name||'Someone').slice(0,24);
// a rough guess of what an attempt does, used to size the offline raid
function raidEst(){const d=D(),c=CLS[S.cls],per=c.kind==='melee'?(d.dmin+d.dmax)/2:(3+(c.kind==='spell'?d.st.weird:d.st.sass)*.6+S.lv)*d.sp*1.5;return Math.max(200,Math.round(per*(1+d.crit/100)*(1+d.dbl/200)*RAIDR*.9))}
function raidLocal(){let r=S.raid;const t=today();
 if(!r){const m=Math.round(raidEst()*2.5*9);r=S.raid={boss:0,gen:1,hp:m,max:m,dmg:0,day:'',hits:0,killed:''}}
 if(r.killed&&r.killed!==t){const nx=Math.round((r.avg||raidEst()*2.5)*9*(1+.1*r.gen));Object.assign(r,{boss:(r.boss+1)%RAIDB.length,gen:r.gen+1,hp:nx,max:nx,dmg:0,killed:''})}
 return r}
const raidLeft=()=>raidOn()?(RD.left==null?RAIDA:RD.left):(S.raid&&S.raid.day===today()?Math.max(0,RAIDA-S.raid.hits):RAIDA);
const raidCur=()=>raidOn()?RD.cur:raidLocal();
async function raidLoad(force){if(!raidOn()){RD.loaded=Date.now();return}if(RD.busy||(!force&&Date.now()-RD.loaded<15000))return;RD.busy=true;const R0=window.SUPA.raid;
 try{RD.cur=await R0.cur();RD.left=await R0.left(RD.cur.id);RD.top=await R0.top(RD.cur.id);RD.err='';
  const unc=await R0.unclaimed();for(const id of unc){try{const c=await R0.claim(id);raidLoot(c)}catch(e){}}}
 catch(e){RD.err='The raid board is not answering right now. Try again in a moment.'}
 RD.busy=false;RD.loaded=Date.now();if(S&&(S.view==='raid'||S.view==='map'))render()}
function raidLoot(c){// c: {dmg,rank,n,boss,gen}
 const lv=Math.max(RAIDLV,S.lv),b=RAIDB[c.boss%RAIDB.length]||RAIDB[0],top3=c.rank<=3,out=[],give=it=>{out.push(addItem(it)?nm(it):`${nm(it)} (sent to Lost & Found)`);setTimeout(()=>powerUp(it,0,'Raid gear!'),300)};
 give(raidPiece(lv));if(top3||Math.random()<KV('d_raid_wpn',20)/100||M('mf'))give(raidWeapon(lv));if(c.rank===1)give(raidPiece(lv));
 const btn=Math.round(lv*150*(top3?2:1)*(1+(c.gen-1)*.1)),sig=top3?5:3;S.btn+=btn;S.sig=(S.sig||0)+sig;cntInc('raids',1);
 S.raidLog=[`<b>${b.n}</b> (generation ${c.gen}) is down! You placed #${c.rank} of ${c.n} with ${(+c.dmg).toLocaleString()} damage.`,`You get ${out.join(', ')}, ${btn.toLocaleString()} buttons and ${sig} sigils.`];
 toast(`<p class="r-raid"><b>Raid victory!</b></p><p>${S.raidLog.join(' ')}</p>`)}
async function raidGo(){if(S.lv<RAIDLV&&!isMod){toast(`<p>The raid is for level ${RAIDLV} and up.</p>`);return}if(S.hp<=0){toast('<p>You are Beaten Up. Heal first.</p>');return}
 let hp,max,rid=0,boss,gen;
 if(raidOn()){if(RD.busy)return;await raidLoad(true);const c=RD.cur;if(!c){toast('<p>The raid board is not answering. Try again in a moment.</p>');return}
  if(c.killed){toast('<p>This boss is already down. The next one arrives soon.</p>');render();return}if(RD.left<=0&&!isMod){toast('<p>No raid attempts left today. Come back tomorrow.</p>');render();return}
  hp=+c.hp;max=+c.max;rid=c.id;boss=c.boss;gen=c.gen}
 else{const r=raidLocal();if(r.killed){toast('<p>This boss is already down. The next one arrives tomorrow.</p>');return}if(raidLeft()<=0&&!isMod){toast('<p>No raid attempts left today. Come back tomorrow.</p>');return}hp=r.hp;max=r.max;boss=r.boss;gen=r.gen}
 const B=RAIDB[boss%RAIDB.length],ml=S.lv+3,f={n:B.n,sp:B.sp,lv:ml,hp,max,hp0:hp,atk:Math.round((2+ml*1.4)*1.6*MA(ml)*(1+(gen-1)*.05)),xp:0,b:[0,0],raid:1,rid,rboss:boss%RAIDB.length,gen,z:'raid',over:false,round:0,stun:0,dot:null,weak:0,shield:0,absorb:0};
 S.fight=f;S.view='fight';S.dun=null;S.log=[`<p class="r-raid"><b>WORLD RAID</b></p><p><b class="r-raid">${f.n}</b> towers over you. ${raidOn()?'Everyone in the Shire is chipping at the same health bar.':'This is your own offline raid.'} <span class="soft">(You get ${RAIDR} rounds. Every point of damage counts. ${B.mech})</span></p>`];render()}
function raidMech(f){if(f.round%3)return;const d=D(),b=f.rboss;
 if(b===0){const x=Math.round(f.atk*.7);S.hp-=x;L.push(`<p class="dmg">${f.n} stomps! The ground hits you for <b>${x}</b>. Armor does nothing against the ground.</p>`)}
 else if(b===1){const x=Math.round(f.atk*.45),m=Math.floor(S.mp*.25);S.hp-=x;S.mp-=m;L.push(`<p class="dmg">${f.n} boils over! You are scalded for <b>${x}</b> and lose ${m} MP to the steam.</p>`)}
 else{const x=Math.round(d.hp*.12);S.hp-=x;L.push(`<p class="dmg">${f.n} audits you. Penalty fee: <b>${x}</b> HP.</p>`)}}
function raidEnd(died){const f=S.fight;if(!f||f.rdone)return;f.rdone=1;f.over=true;const dmg=Math.max(0,f.hp0-Math.max(0,f.hp));
 if(died){S.hp=1;L.push(`<p class="dmg">${f.n} flattens you. Friendly raid medics drag you out with 1 HP and no fee.</p>`)}
 L.push(`<p class="good"><b>Attempt over.</b> You dealt <b>${dmg.toLocaleString()}</b> damage to ${f.n}.</p>`);f.dealt=dmg;
 if(raidOn()){f.sending=1;window.SUPA.raid.hit(f.rid,dmg,raidName()).then(r=>{f.sending=0;f.sent=r;RD.left=r.left;if(RD.cur&&+RD.cur.id===+f.rid){RD.cur.hp=r.hp;if(r.killed)RD.cur.killed=1}
   if(r.killed)S.log.push(`<p class="r-raid"><b>You landed the final blow!</b> ${f.n} is down. Loot is on its way.</p>`);raidLoad(true);render()})
  .catch(e=>{f.sending=0;f.err=/limit/.test(e.message)?'You were out of attempts for today, so this one did not count.':/over/.test(e.message)?'Someone else finished the boss while you were swinging. Your earlier damage still counts for loot.':'The raid board did not answer, so this attempt was not recorded.';S.log.push(`<p class="soft">${f.err}</p>`);raidLoad(true);render()})}
 else{const r=raidLocal(),t=today();if(r.day!==t){r.day=t;r.hits=0}r.hits++;r.dmg+=dmg;if(!r.cal||dmg<r.hp){r.n=(r.n||0)+1;r.avg=Math.round(((r.avg||dmg)*(r.n-1)+dmg)/r.n)}
  if(!r.cal){r.cal=1;r.max=Math.max(1000,dmg*9);r.hp=r.max}r.hp=Math.max(0,r.hp-dmg);
  if(r.hp<=0){r.killed=t;L.push(`<p class="r-raid"><b>${f.n} is down!</b></p>`);setTimeout(()=>{raidLoot({dmg:r.dmg,rank:1,n:1,boss:r.boss,gen:r.gen});render()},50)}}}
function raidBar(f){return`${f.sending?'<span class="soft">Sending your damage to the raid board…</span>':''}<button class="btn pri" data-a="raidgo" ${raidLeft()<=0||S.hp<=0||f.sending?'disabled':''}>Attack again · ${raidLeft()} left today</button><button class="btn" data-a="view" data-v="raid">Raid board</button>`}
function raidBan(){if(S.lv<RAIDLV-3&&!isMod)return'';const c=raidCur(),on=raidOn();if(on&&!RD.loaded)setTimeout(()=>raidLoad(),0);
 const B=c?RAIDB[c.boss%RAIDB.length]:RAIDB[0],pct=c&&c.max?Math.max(0,Math.round(c.hp/c.max*100)):100,lk=S.lv<RAIDLV&&!isMod;
 return`<button class="card raidban" data-a="view" data-v="raid"><span class="rbspr">${spr(B.sp)}</span><span class="rbb"><span class="soft">World raid${on?' · the whole Shire':' · offline'}</span><b class="r-raid">${B.n}</b>${c&&c.killed?'<span class="good">Defeated! Claim your loot on the raid board.</span>':`${meter(pct,100)}<span class="soft">${pct}% health left${lk?` · unlocks at level ${RAIDLV}`:` · ${raidLeft()} of ${RAIDA} attempts left today`}</span>`}</span>${ic('chev')}</button>`}
function raidH(){if(raidOn()&&Date.now()-RD.loaded>15000)setTimeout(()=>raidLoad(),0);const on=raidOn(),c=raidCur(),lk=S.lv<RAIDLV&&!isMod;
 if(on&&!c)return`<div class="ph"><div><h1>World Raid</h1></div></div><div class="card pad"><p class="soft">${RD.err||'Finding the raid boss…'}</p>${RD.err?'<button class="btn" data-a="raidref">Try again</button>':''}</div>`;
 const B=RAIDB[c.boss%RAIDB.length],pct=c.max?Math.max(0,c.hp/c.max*100):100,left=raidLeft(),lv=Math.max(RAIDLV,S.lv);
 const top=on?RD.top:[{name:raidName(),dmg:S.raid?S.raid.dmg:0}],me=raidName();
 const loot=[...SETS.raid.items.map(i=>raidScale(i,lv)),raidScale(RAIDW[CLS[S.cls].kind]||RAIDW.melee,lv)].map(it=>`<div class="rloot r-b-raid">${itemIco(it)}<span><b class="r-raid">${it.name}</b><span class="soft">${SLOTN[it.slot]}${it.min?` · ${it.min}–${it.max} dmg`:''}${it.armor?` · ${it.armor} armor`:''} · ${Object.entries(it.mods).map(([k,v])=>fm(k,v)).join(', ')}</span></span></div>`).join('');
 return`<div class="ph"><div><button class="btn sm ghost" data-a="view" data-v="map">← Map</button><h1 style="margin-top:4px">World Raid</h1><span class="soft">${on?'One boss, one health bar, the whole Shire hitting it.':'Playing offline: this is your own private raid. Sign in to join the Shire-wide one.'}</span></div></div>
 <div class="card raidhero"><div class="stage">${scene('raid')}<div class="arena"><div class="fighter">${spr(B.sp)}</div></div></div>
  <div class="pad"><span class="soft">Generation ${c.gen}${c.gen>1?' · tougher than the last':''}</span><h2 class="r-raid" style="margin:2px 0 6px">${B.n}</h2><p style="margin:0 0 10px">${B.d}</p>
  ${c.killed?`<p class="good"><b>Defeated!</b> Everyone who hit it gets raid loot. The next boss arrives ${on?'about 6 hours after the kill':'tomorrow'}.</p>`:`<div class="row"><b>${Math.max(0,+c.hp).toLocaleString()} / ${(+c.max).toLocaleString()}</b><span class="soft">${pct.toFixed(1)}%</span></div>${meter(c.hp,c.max)}`}
  <p class="soft" style="margin:10px 0 0">${B.mech}</p>
  <div class="actbar" style="margin-top:12px"><button class="btn pri" data-a="raidgo" ${lk||left<=0||c.killed||S.hp<=0||RD.busy?'disabled':''}>${lk?`Unlocks at level ${RAIDLV}`:left<=0?'No attempts left today':`Attack · ${left} of ${RAIDA} attempts left`}</button>${on?'<button class="btn" data-a="raidref">Refresh</button>':''}</div>
  ${S.hp<=0?'<p class="dmg">You are Beaten Up. Heal first.</p>':''}${RD.err?`<p class="soft">${RD.err}</p>`:''}</div></div>
 ${S.raidLog?`<div class="card pad r-b-raid" style="margin-top:12px"><b class="r-raid">Last raid</b><p style="margin:4px 0 0">${S.raidLog.join(' ')}</p></div>`:''}
 <h3 class="sh" style="margin:18px 0 8px">Top damage</h3><div class="card"><ol class="rtop">${top.length?top.map((t,i)=>`<li class="${t.name===me?'me':''}"><span>${i+1}. ${esc(t.name)}</span><b>${(+t.dmg).toLocaleString()}</b></li>`).join(''):'<li class="soft">Nobody has hit it yet. Be first.</li>'}</ol></div>
 <h3 class="sh" style="margin:18px 0 8px">How it works</h3><div class="card pad"><ul class="rules">
  <li>${RAIDA} attempts a day, ${RAIDR} rounds each. You can't run, but you can't lose buttons either.</li>
  <li>Your damage is added to the boss's ${on?'shared ':''}health bar. When it hits zero, everyone who helped gets loot.</li>
  <li>Everyone gets a piece of <b class="r-raid">${SETS.raid.n}</b>, plus ${(lv*150).toLocaleString()}+ buttons and 3 sigils.</li>
  <li>Top 3 damage get a guaranteed <b class="r-raid">raid weapon</b> for your class and 5 sigils. Everyone else has a 20% chance. First place gets a bonus set piece.</li>
  <li>Raid gear scales to your level when it drops. Each boss after the first is tougher.</li></ul></div>
 <h3 class="sh" style="margin:18px 0 8px">Raid loot · at your level</h3><div class="rlootl">${loot}</div>
 <div class="card pad" style="margin-top:10px"><b class="r-raid">${SETS.raid.n}</b> set bonus<br>${Object.entries(SETS.raid.bon).map(([n,b])=>`<span class="soft">${n} pieces: ${Object.entries(b).map(([k,v])=>fm(k,v)).join(', ')}</span>`).join('<br>')}</div>`}
function raidAct(a){if(a==='raidgo')raidGo();if(a==='raidref'){RD.err='';raidLoad(true)}}
// ---------- The Magpie Hoard: a jewelry farm in the Underneath ----------
SETS.magpie={dun:'hoard',n:"The Magpie's Finery",items:[
 {slot:'neck',base:'Necklace',name:'Necklace of Borrowed Things',lv:24,mods:{all:7,mf:30,crit:5}},
 {slot:'ear',base:'Earring',name:'Earring That Was Definitely Yours',lv:24,mods:{sass:12,dodge:6,gf:30}},
 {slot:'ring',base:'Ring',name:'Ring of Finders Keepers',lv:24,mods:{mf:35,brawn:8,ls:3}},
 {slot:'ring',base:'Band',name:'Band of Shiny Distraction',lv:24,mods:{weird:10,spellP:12,dbl:4}}],
 bon:{2:{mf:40,gf:40},3:{crit:8,all:8},4:{dmgP:20,spellP:20,dbl:8,mf:40}}};
UNQ.push(
 {name:"The Magpie King's Monocle",slot:'ear',base:'Monocle',lv:28,dun:'hoard',mods:{crit:14,mf:60,sass:14,dodge:6}},
 {name:"Ring of Someone Else's Wedding",slot:'ring',base:'Ring',lv:29,dun:'hoard',mods:{all:12,hpP:12,ls:5}},
 {name:'Choker of Every Lost Button',slot:'neck',base:'Choker',lv:31,dun:'hoard',mods:{gf:120,mf:50,dmgP:18,crit:8}});
const HOARDJ=['neck','ear','ring','ring'];
// what a monster in the hoard drops: mostly jewelry, with its own set and Legendaries
function hoardItem(il,mf){const rar=rollR(mf),jewel=Math.random()<KV('d_hoard_jewel',75)/100,slot=jewel?pick(HOARDJ):null;
 if(rar==='set'&&jewel){const ps=SETS.magpie.items.filter(i=>i.slot===slot);const i=pick(ps.length?ps:SETS.magpie.items);return mk(scaleU({...i,set:'magpie',r:'set',ilvl:il,req:Math.min(LVCAP,i.lv),mods:{...i.mods}},il,i.lv))}
 if(rar==='unique'&&jewel&&Math.random()<.5){const ps=UNQ.filter(u=>u.dun==='hoard'&&u.lv<=il+3);if(ps.length){const u=pick(ps);return mk(scaleU({...u,r:'unique',ilvl:il,req:u.lv,mods:{...u.mods}},il,u.lv))}}
 return genItem(il,mf,rar,slot||undefined)}
// ---------- Monster Intelligence: combat logging, shared learning, evolving move sets ----------
// Knobs come from the server (admin Combat Lab) when online, these are the defaults.
const KN={hard:1.5,ai_on:true,target_win:.9,max_tier:3,sample:.35,move_every:3,mercy:2};
let AIMETA={},AIQ=[],AIt=0;
const aiOn=()=>!!(window.SUPA&&window.SUPA.ai&&window.SUPA.uid);
async function aiSync(){if(!aiOn())return;try{const k=await window.SUPA.ai.knobs();for(const x in k){KN[x]=k[x]}if(+KN.hard>0)HARD=+KN.hard}catch(e){}
 try{AIMETA=await window.SUPA.ai.meta()||{}}catch(e){}}
async function aiFlush(){if(!aiOn()||!AIQ.length)return;const rows=AIQ.splice(0,60);try{await window.SUPA.ai.log(rows)}catch(e){if(AIQ.length<300)AIQ.unshift(...rows)}}
setTimeout(aiSync,4000);setInterval(aiSync,10*60*1000);setInterval(aiFlush,45*1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')aiFlush()});
// ---- the move book: every trick is announced one round ahead, and a stun cancels it ----
const MV={
 potion:{n:'Suspicious Potion',tell:'uncorks a suspicious little potion',ok:f=>f.hp<f.max*.6&&!f.ai.used.potion,run:f=>{const h=Math.round(f.max*.18);f.hp=Math.min(f.max,f.hp+h);f.ai.used.potion=1;L.push(`<p class="aim">${f.n} drinks it in one gulp and heals <span class="good">${h}</span>. It burps at you, on purpose.</p>`);return 1}},
 bun:{n:'Sticky Bun',tell:'winds up to throw a sticky bun',run:f=>{f.pweak=2;L.push(`<p class="aim">A sticky bun hits you square in the face. <b>You are Sticky:</b> your damage is down 25% for 2 rounds.</p>`);return 1}},
 sand:{n:'Pocket Sand',tell:'scoops a handful of pocket sand',run:f=>{f.pblind=2;L.push(`<p class="aim">Pocket sand! <b>Sand in your eyes:</b> your next 2 attacks might miss.</p>`);return 1}},
 smoke:{n:'Smoke Bomb',tell:'fumbles with a smoke bomb',run:f=>{f.mdodge=2;L.push(`<p class="aim">Smoke everywhere. ${f.n} is hard to hit for 2 rounds.</p>`);return 0}},
 enrage:{n:'Ancient Grudge',tell:'starts muttering about its childhood',ok:f=>f.hp<f.max*.55&&!f.ai.used.enrage,run:f=>{f.atk=Math.round(f.atk*1.3);f.ai.used.enrage=1;L.push(`<p class="aim dmg">${f.n} remembers everything you ever did to its family. <b>Enraged:</b> it hits 30% harder.</p>`);return 1}},
 lid:{n:'Pot-Lid Guard',tell:'hunkers down behind a dented pot lid',run:f=>{f.mshield=Math.round(f.max*.12);L.push(`<p class="aim">${f.n} raises a pot lid. It will block the next ${f.mshield} damage.</p>`);return 1}},
 bleed:{n:'Rusty Shiv',tell:'sharpens something rusty on a rock',run:f=>{f.pbleed=3;L.push(`<p class="aim dmg">The rusty shiv finds you. <b>Bleeding</b> for 3 rounds.</p>`);return 0}},
 drain:{n:'Mana Munch',tell:'eyes your MP hungrily',ok:()=>S.mp>6,run:f=>{const m=Math.round(S.mp*.3);S.mp-=m;f.hp=Math.min(f.max,f.hp+m*2);L.push(`<p class="aim">${f.n} slurps ${m} MP straight out of your ears and heals ${m*2}.</p>`);return 1}},
 snatch:{n:'Sticky Fingers',tell:'eyes your potion belt',ok:()=>Object.keys(S.cons||{}).some(k=>S.cons[k]>0&&CONS[k]&&!CONS[k].dmg&&!CONS[k].tok),run:f=>{const k=Object.keys(S.cons).find(k=>S.cons[k]>0&&CONS[k]&&!CONS[k].dmg&&!CONS[k].tok);if(!k)return 0;S.cons[k]--;(f.ai.stolen=f.ai.stolen||[]).push(k);L.push(`<p class="aim">${f.n} slaps a ${CONS[k].n} out of your hand. It rolls under a rock. <span class="soft">(You'll find it after the fight.)</span></p>`);return 1}},
 parry:{n:'Parry Stance',tell:'watches your stance very, very carefully',run:f=>{f.parry=2;L.push(`<p class="aim">${f.n} settles into a parry stance. Your next 2 weapon hits are half blocked.</p>`);return 0}}};
const KIND_N={melee:'weapon',spell:'spell',verbal:'verbal'};
const hashS=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const famOf=f=>(f.z||'x')+':'+(f.sp||'?');
// combine the whole Shire's fights (online) with your own (offline fallback)
function famStats(fam){const g=AIMETA[fam];if(g&&g.n>=12)return g;const l=(S.cst||{})[fam];if(l&&l.n>=8)return{n:l.n,win:l.w/l.n,hp:l.hp/l.n,km:l.km,ks:l.ks,kv:l.kv,ki:l.ki};return null}
function evo(f){const fam=famOf(f),ov=KN['fam:'+fam]||{},st=famStats(fam),boss=bossy(f);if(ov.off)return null;
 let tier=0;if(st){const p=(st.win-(+KN.target_win||.9))*20+(.25-st.hp)*6;tier=Math.floor(p)}
 if(boss)tier+=1;if(ov.tier!=null)tier=+ov.tier;tier=Math.max(0,Math.min(+KN.max_tier||3,tier));
 const tot=st?(st.km||0)+(st.ks||0)+(st.kv||0):0,sh=k=>tot?(st[k]||0)/tot:0;let res=null,weak=null;
 if(tier>=1&&tot){const ks=[['melee',sh('km')],['spell',sh('ks')],['verbal',sh('kv')]].sort((a,b)=>b[1]-a[1]);if(ks[0][1]>=.55){res=ks[0][0];weak=ks[2][0]}}
 // moves: counters to how people fight it first, then a weekly shuffle of the rest
 const wk=Math.floor(Date.now()/6048e5),order=Object.keys(MV).sort((a,b)=>hashS(fam+wk+a)-hashS(fam+wk+b)),want=[];
 if(st&&tot){if(sh('km')>.5)want.push('parry','sand');if(sh('ks')>.4)want.push('drain','lid');if(sh('kv')>.4)want.push('bun','smoke');if(st.ki/(tot+st.ki)>.12)want.push('snatch')}
 const moves=[...new Set([...want,...order])].slice(0,tier);
 return{tier,res,weak,moves,fam}}
function aiInit(f){f.php0=S.hp;f.pmax=D().hp;f.kk={melee:0,spell:0,verbal:0,item:0};f.pots=0;
 if(f.pvp||f.raid||!(KN.ai_on===true||KN.ai_on==='true'))return;
 if(S.lv<4||S.lv>f.lv+4)return;// keep newcomers and easy grinding snappy
 S.aim=S.aim||{};if((S.aim[f.z]||0)>=(+KN.mercy||2))return;// mercy: after losses here, monsters hold back until you win
 const e=evo(f);if(!e||(!e.tier&&!e.res))return;
 f.ai={...e,cd:1,tel:null,used:{},usedList:[],adapt:{},last:null,streak:0};
 S.log.push(`<p class="aim"><b>${f.n}</b> has been learning from the Shire's fights${e.tier?` <span class="evo">Evolved ${'★'.repeat(e.tier)}</span>`:''}.${e.res?` It resists ${KIND_N[e.res]} attacks and is weak to ${KIND_N[e.weak]} attacks.`:''}${e.moves.length?` <span class="soft">Known tricks: ${e.moves.map(m=>MV[m].n).join(', ')}.</span>`:''}</p>`)}
// before you hit: sand in your eyes, smoke
function aiPre(f,kind){if(f.pblind>0){f.pblind--;if(Math.random()<.5){L.push(`<p class="soft">You swing at where you think ${f.n} is. Sand. So much sand.</p>`);return true}}
 if(f.mdodge>0&&Math.random()<.3){L.push(`<p class="soft">${f.n} vanishes into the smoke. You hit smoke.</p>`);return true}return false}
// your damage, after resistances, weaknesses, debuffs and shields
function aiMul(f,kind,x){if(f.pweak>0)x*=.75;const a=f.ai;
 if(a){if(a.res===kind)x*=.75;if(a.weak===kind)x*=1.3;if(a.adapt[kind])x*=.85}
 if(f.parry>0&&kind==='melee'){x*=.5;f.parry--;L.push(`<p class="soft">${f.n} parries half of it.</p>`)}
 if(f.mshield>0){const b=Math.min(f.mshield,x);f.mshield-=b;x-=b;L.push(`<p class="soft">The pot lid takes ${Math.round(b)}${f.mshield<=0?' and clangs to the floor':''}.</p>`)}
 return Math.max(0,x)}
// the monster's turn: tick effects, then either unleash last round's wind-up or start a new one
function aiTurn(f,d){if(f.pbleed>0){const b=Math.max(1,Math.round((f.pmax||d.hp)*.04));S.hp-=b;f.pbleed--;L.push(`<p class="dmg">You bleed for ${b}.</p>`)}
 if(f.pweak>0&&f.round>1)f.pweak--;if(f.mdodge>0)f.mdodge--;
 const a=f.ai;if(!a||f.over||f.hp<=0)return false;
 if(a.tel){const id=a.tel,m=MV[id];a.tel=null;a.cd=+KN.move_every||3;
  if(f.stun>0){L.push(`<p class="good">You stunned ${f.n} mid wind-up. Its ${m.n} fizzles.</p>`);return false}
  a.usedList.push(id);return!!m.run(f,d)}
 a.cd--;if(a.cd<=0&&Math.random()<.6){const ok=a.moves.filter(id=>!MV[id].ok||MV[id].ok(f));if(ok.length){const id=ok[Math.floor(Math.random()*ok.length)];a.tel=id;
  L.push(`<p class="tele">⚠ <b>${f.n}</b> ${MV[id].tell}… <span class="soft">(Next round: ${MV[id].n}. Stun it to stop it.)</span></p>`)}}
 if(!a.smelt&&S.hp<(f.pmax||d.hp)*.3){a.smelt=1;L.push(`<p class="aim">${f.n} ${pick(['smells weakness','grins. It has seen this before','cracks its knuckles','calls you a nickname you hate'])}.</p>`)}
 return false}
// in-fight learning: spam one kind of attack and it gets used to it
function aiNote(f,kind){f.kk[kind]=(f.kk[kind]||0)+1;if(kind==='item'){f.pots++;return}const a=f.ai;if(!a||a.tier<1)return;
 if(a.last===kind)a.streak++;else{a.last=kind;a.streak=1}
 if(a.streak>=3&&!a.adapt[kind]){a.adapt[kind]=1;S.log.push(`<p class="aim">${f.n} is getting used to your ${KIND_N[kind]} attacks (15% less damage from them). Mix it up!</p>`)}}
const aiKind=a=>a==='atk'?'melee':CONS[a]?'item':a==='run'?null:(CLS[S.cls]||{}).kind||'melee';
function aiChips(f){const a=f.ai,o=[];if(a){if(a.tier)o.push(`Evolved ${'★'.repeat(a.tier)}`);if(a.res)o.push(`Resists ${KIND_N[a.res]}`);if(a.weak)o.push(`Weak to ${KIND_N[a.weak]}`);if(a.tel)o.push(`Winding up: ${MV[a.tel].n}`)}
 if(f.pweak)o.push('You: Sticky');if(f.pblind)o.push('You: Sand in eyes');if(f.pbleed)o.push(`You: Bleeding ×${f.pbleed}`);if(f.mdodge)o.push('Smoke');if(f.mshield>0)o.push(`Pot lid · ${f.mshield}`);if(f.parry)o.push('Parry stance');return o}
// one record per finished fight
function aiLog(f){if(!f||f.logged||!f.over||f.pvp)return;f.logged=1;
 if(f.ai&&f.ai.stolen){for(const k of f.ai.stolen)S.cons[k]=(S.cons[k]||0)+1;S.log.push(`<p class="soft">You find ${f.ai.stolen.length>1?'your potions':'your potion'} under the rock. Mostly clean.</p>`)}
 const win=f.hp<=0&&S.hp>0,lose=S.hp<=0||(f.raid&&S.hp<=1&&f.rdone),out=f.raid?'raid':win?'win':lose?'lose':f.fled?'flee':'other';
 const kind=f.raid?'raid':f.ultra?'ultra':f.mob?'mob':(f.dboss||f.zboss||f.boss||f.marge)?'boss':f.dun?'dun':f.elite?'elite':'normal';
 const fam=famOf(f),hpl=Math.max(-1,Math.min(1,((f.php0??S.hp)-Math.max(0,S.hp))/(f.pmax||D().hp)));
 S.aim=S.aim||{};if(out==='win')S.aim[f.z]=0;else if(out==='lose')S.aim[f.z]=(S.aim[f.z]||0)+1;
 if((out==='win'||out==='lose')&&S.lv<=f.lv+4){S.cst=S.cst||{};const c=S.cst[fam]=S.cst[fam]||{n:0,w:0,hp:0,km:0,ks:0,kv:0,ki:0};for(const k in c)c[k]*=.985;c.n++;c.w+=win?1:0;c.hp+=hpl;c.km+=f.kk.melee||0;c.ks+=f.kk.spell||0;c.kv+=f.kk.verbal||0;c.ki+=f.kk.item||0;
  const ks=Object.keys(S.cst);if(ks.length>400)delete S.cst[ks[0]]}
 if(!aiOn())return;const smp=Math.max(.05,Math.min(1,+KN.sample||.35)),must=kind!=='normal'||out!=='win'||(f.ai&&f.ai.tier);
 if(!must&&Math.random()>smp)return;
 AIQ.push({cls:S.cls,lv:S.lv,gp:Math.round(typeof gearPow==='function'?gearPow():0),zone:f.z||'',fam,monster:(f.n||'').slice(0,60),mlv:f.lv,kind,outcome:out,rounds:f.round,hp_lost:+hpl.toFixed(3),dealt:Math.max(0,Math.round((f.hp0??f.max)-Math.max(0,f.hp))),pots:f.pots||0,
  km:f.kk.melee||0,ks:f.kk.spell||0,kv:f.kk.verbal||0,ki:f.kk.item||0,tier:f.ai?f.ai.tier:0,moves:f.ai?f.ai.usedList:[],res:f.ai&&f.ai.res,weak:f.ai&&f.ai.weak,hard:HARD,w:must?1:Math.round(1/smp)});
 if(AIQ.length>=25)aiFlush()}
// wrap the fight loop: note what you did, log the fight when it ends
{const _act=act;act=function(a){const f=S.fight,live=f&&!f.over;if(live)harden(f);const r0=f?f.round:0,r=_act(a);if(live&&f.round>r0){const k=aiKind(a);if(k)aiNote(f,k)}if(S.fight&&S.fight.over)aiLog(S.fight);return r}}

// ---------- drop tracking: every item that drops from a fight ----------
let DROPCTX=null,DQ=[];
function dropSrc(f){return f.raid?'raid':f.ultra?'ultra':f.marge?'marge':f.mob?'mob':f.dun?(S.dun&&S.dun.id==='abyss'?'abyss':f.boss?'dboss':'dungeon'):(f.boss||f.zboss)?'boss':f.elite?'elite':'zone'}
function dropNote(it){if(!aiOn()||!DROPCTX||!it||!it.slot)return;const hi=!['normal','magic'].includes(it.r);if(!hi&&Math.random()>.25)return;
 DQ.push({who:(S.name||'').slice(0,24),cls:S.cls,lv:S.lv,mf:Math.round(D().mf||0),src:DROPCTX.src,zone:DROPCTX.zone||'',monster:(DROPCTX.monster||'').slice(0,60),item:(it.name||it.base||'').slice(0,80),base:it.base||'',slot:it.slot,r:it.r,ilvl:it.ilvl||0,set:it.set||null,w:hi?1:4});
 if(DQ.length>=40)dropFlush()}
async function dropFlush(){if(!aiOn()||!DQ.length||!window.SUPA.ai.drops)return;const rows=DQ.splice(0,80);try{await window.SUPA.ai.drops(rows)}catch(e){if(DQ.length<400)DQ.unshift(...rows)}}
setInterval(dropFlush,45*1000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')dropFlush()});
{const _ai=addItem;addItem=function(it){const r=_ai.apply(this,arguments);try{dropNote(it)}catch(e){}return r}}
{const _act2=act;act=function(a){const f=S.fight;DROPCTX=f&&!f.over?{src:dropSrc(f),zone:f.dun&&S.dun?S.dun.id:f.z,monster:f.n}:null;try{return _act2(a)}finally{DROPCTX=null}}}
if(typeof raidLoot==='function'){const _rl=raidLoot;raidLoot=function(c){DROPCTX={src:'raid',zone:'raid',monster:(RAIDB[c.boss%RAIDB.length]||{}).n};try{return _rl(c)}finally{DROPCTX=null}}}
// ---------- illustrated world: landmarks, region terrains, kingdom medallions, zone backdrops ----------
const OL='#140e0b';
const hx=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(1+i,2),16)*(1-t)+parseInt(b.substr(1+i,2),16)*t).toString(16).padStart(2,'0')).join('');
const bands=(x,y,w,h,c0,c1,n=20)=>Array.from({length:n},(_,i)=>`<rect x="${x}" y="${(y+h*i/n).toFixed(1)}" width="${w}" height="${(h/n+.8).toFixed(1)}" fill="${hx(c0,c1,i/(n-1))}"/>`).join('');
const rngA=seed=>{let s=Math.abs(seed|0)%233280||7;return()=>(s=(s*9301+49297)%233280)/233280};
const f1=v=>typeof v==='number'?+v.toFixed(1):v;
const TG=(x,y,s,inner,cls)=>`<g transform="translate(${f1(x)} ${f1(y)})${s!==1?` scale(${f1(s)})`:''}">${cls?`<g class="${cls}">${inner}</g>`:inner}</g>`;
const OLs=`stroke="${OL}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
// ---- small props ----
const PR={
 tree:(c='#2f5a2c',t='#4a3322')=>`<path d="M-1.5 0v-8h3v8z" fill="${t}"/><circle cx="0" cy="-14" r="8" fill="${c}"/><circle cx="-5" cy="-10" r="5" fill="${c}"/><circle cx="5" cy="-10" r="5" fill="${c}"/><circle cx="-2" cy="-17" r="3" fill="#fff" opacity=".08"/>`,
 pine:(c='#1f3f26',sn)=>`<path d="M-1.5 0v-5h3v5z" fill="#3a2a1c"/><path d="M0-30L-9-10h4L-11 -4h22L5-10h4z" fill="${c}"/>${sn?'<path d="M0-30l-4 8h8z" fill="#e8eef8"/>':''}`,
 house:(w=18,roof='#7a3a2a',wall='#c8a77a',lit=1)=>`<path d="M${-w/2} 0v-${w*.7}h${w}v${w*.7}z" fill="${wall}"/><path d="M${-w/2-3} -${w*.7}L0 -${w*1.25}L${w/2+3} -${w*.7}z" fill="${roof}"/><rect x="${-w/4-2}" y="-${w*.5}" width="5" height="5" fill="${lit?'#ffd36b':'#2a2020'}" class="${lit?'a-flk':''}"/><rect x="${w/4-3}" y="-${w*.38}" width="5" height="${w*.38}" fill="#3a2418"/>`,
 rock:(c='#5a5246')=>`<path d="M-8 0q-2-7 3-10q5-4 9-1q5 3 4 11z" fill="${c}"/><path d="M-3-8q3-2 6 0" stroke="#fff" opacity=".15" fill="none"/>`,
 tuft:(c='#4f7a3a')=>`<path d="M-4 0q1-6 2-7M0 0v-8M4 0q-1-6-2-7" stroke="${c}" stroke-width="1.5" fill="none"/>`,
 shroom:(c='#7fe0c0',g=1)=>`<path d="M-1.5 0v-6h3v6z" fill="#d8d0c0"/><path d="M-6-5q6-9 12 0z" fill="${c}"${g?' class="a-glow"':''}/><circle cx="-2" cy="-7" r="1" fill="#fff" opacity=".7"/>`,
 flame:(s=1)=>`<g class="a-flk"><path d="M0 0q-6-5-2-12q1 4 3 4q-1-6 3-9q0 7 3 10q1 5-3 7z" transform="scale(${s})" fill="#ff8a2a"/><path d="M1 -1q-3-3-1-6q2 2 3 1q1 3-2 5z" transform="scale(${s})" fill="#ffe08a"/></g>`,
 torch:()=>`<path d="M0 0l2-16" stroke="#5a3a22" stroke-width="2"/>${TG(2,-16,.6,'<g>'+'<path d="M0 0q-6-5-2-12q1 4 3 4q-1-6 3-9q0 7 3 10q1 5-3 7z" fill="#ff8a2a"/></g>','a-flk')}`,
 fork:()=>`<path d="M0 0v-20" stroke="#6b4a2c" stroke-width="1.6"/><path d="M-4-26v6h8v-6M0-26v6" stroke="#b8b8c0" stroke-width="1.3" fill="none"/>`,
 bone:()=>`<path d="M-6 0h12" stroke="#e8e0cc" stroke-width="2.2"/><circle cx="-6.5" cy="-1" r="1.6" fill="#e8e0cc"/><circle cx="-6.5" cy="1" r="1.6" fill="#e8e0cc"/><circle cx="6.5" cy="-1" r="1.6" fill="#e8e0cc"/><circle cx="6.5" cy="1" r="1.6" fill="#e8e0cc"/>`,
 cactus:()=>`<path d="M-2 0v-20q2-4 4 0v20zM-2-10h-4v-6M2-13h4v-5" stroke="#2f6a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 wave:(c='#a9d3e8')=>`<path d="M-8 0q4-4 8 0t8 0" stroke="${c}" fill="none" opacity=".7"/>`,
 gull:()=>`<path d="M-5 0q2.5-3 5 0q2.5-3 5 0" stroke="#e8eef8" fill="none" stroke-width="1.2"/>`,
 eyes:(c='#ffe14a')=>`<g class="a-blink"><circle cx="-2.5" cy="0" r="1.2" fill="${c}"/><circle cx="2.5" cy="0" r="1.2" fill="${c}"/></g>`,
 crystal:(c='#9a7aff')=>`<path d="M-3 0l-1-8l3-6l3 6l-1 8z" fill="${c}" class="a-glow"/><path d="M0-14v14" stroke="#fff" opacity=".35"/>`,
 cloud:(o=.85)=>`<g opacity="${o}"><ellipse cx="0" cy="0" rx="18" ry="6" fill="#e8eef8"/><ellipse cx="-6" cy="-4" rx="8" ry="6" fill="#e8eef8"/><ellipse cx="6" cy="-5" rx="9" ry="7" fill="#e8eef8"/></g>`,
 fly:()=>`<circle r="1" fill="#e8e0cc" class="a-drift"/>`,
 grave:(t='')=>`<path d="M-6 0v-12q6-7 12 0v12z" fill="#8a8a92"/><path d="M-2-8h4M0-10v5" stroke="#4a4a52"/>`,
 sign:(txt,w=26,c='#7a5a3a')=>`<path d="M0 0v-12" stroke="#4a3322" stroke-width="2"/><rect x="${-w/2}" y="-22" width="${w}" height="10" rx="1.5" fill="${c}"/><text x="0" y="-14.5" font-size="6.5" text-anchor="middle" fill="#fff4dc" font-family="system-ui,sans-serif" font-weight="800" stroke="none">${txt}</text>`};
// ---- landmarks: base centre at 0,0, about 70 wide and 60 tall ----
const LM={
 town:()=>`${TG(-20,0,1,PR.house(18,'#8a3a2a','#d8b88a'))}${TG(20,0,1,PR.house(16,'#3a5a8a','#cfb08a'))}${TG(0,-2,1,PR.house(22,'#6a2a3a','#e0c49a'))}<path d="M0-30v-14" stroke="#4a3322" stroke-width="1.5"/><path d="M0-44l10 3l-10 3z" fill="#e05a4a" class="a-wave"/><ellipse cx="0" cy="4" rx="10" ry="3" fill="#6a7a8a"/><path d="M-6 4v-5h12v5" fill="#8a96a6"/><path d="M0-1q2-5 0-7" stroke="#a9d3e8" fill="none" class="a-flk"/>`,
 camp:()=>`<path d="M-26 0L-10 -28L6 0z" fill="#d86a3a"/><path d="M-18 0L-10 -28L-2 0" fill="#f0b05a"/><path d="M-10 0l0-10" stroke="${OL}" stroke-width="3"/><path d="M8 2l14-4M10-2l14 4" stroke="#6b4a2c" stroke-width="3"/>${TG(16,-2,1.1,PR.flame())}<circle cx="16" cy="-14" r="10" fill="#ff8a2a" opacity=".12" class="a-glow"/>${TG(-30,2,1,PR.tree('#2f5a2c'))}`,
 arena:()=>`<ellipse cx="0" cy="-2" rx="32" ry="10" fill="#7a6a58"/><path d="M-32-2v-20q32-10 64 0v20q-32 10-64 0z" fill="#b09a7a"/>${[-24,-12,0,12,24].map(x=>`<path d="M${x-4} ${-4-Math.abs(x)*.05}v-9q4-5 8 0v9z" fill="#3a2a22"/>`).join('')}<path d="M-32-22q32-10 64 0" stroke="#e8dcc0" fill="none" stroke-width="2"/>${[-26,0,26].map(x=>`<path d="M${x} -24v-12" stroke="#4a3322"/><path d="M${x} -36l8 2.5l-8 2.5z" fill="${x?'#4a8ae0':'#e04a4a'}" class="a-wave"/>`).join('')}`,
 hedge:()=>`<path d="M-34 0v-26q4-6 8-2q4-7 9-2q5-6 9 0q5-6 9 0q5-6 9 0q4-5 7 2v28z" fill="#1d3a22"/><path d="M-5 0v-18q5-4 10 0v18z" fill="#060806"/>${TG(0,-12,1,PR.eyes('#ff4a3a'))}${TG(-3,-5,.8,PR.eyes('#ff4a3a'))}<path d="M6-6l6-6" stroke="#d8dde6" stroke-width="1.5"/><path d="M14 0q4-4 8 0" stroke="#c88a8a" fill="none"/>${[-28,-18,14,24].map(x=>`<circle cx="${x}" cy="-16" r="1.2" fill="#3a6a3a"/>`).join('')}`,
 manor:()=>`<path d="M-30 0v-26h60v26z" fill="#4a3346"/><path d="M-34-26L0-44L34-26z" fill="#2b1f2b"/><path d="M14-26v-28h10v28z" fill="#3a2a3a"/><path d="M12-54l7-10l7 10z" fill="#2b1f2b"/><path d="M19-64v-6" stroke="#8a7a6a"/><path d="M15-71q4-3 8 0l-4 2z" fill="#c89a5a"/>${[-22,-10,2].map((x,i)=>`<rect x="${x}" y="-20" width="6" height="8" fill="${i===1?'#ffcf6b':'#1a1018'}" class="${i===1?'a-flk':''}"/>`).join('')}<path d="M-6 0v-10h8v10z" fill="#120a10"/><path d="M-30-26q2 8 0 14" stroke="#8a5a2a" stroke-width="2" fill="none"/><circle cx="-30" cy="-11" r="1.5" fill="#8a5a2a"/>`,
 meadow:()=>`<path d="M-34 0q34-14 68 0z" fill="#4f7a3a"/>${Array.from({length:12},(_,i)=>`<path d="M${-30+i*5.5} 0q${i%2?2:-2}-14 ${i%2?-1:1}-20" stroke="#6fa04a" stroke-width="2" fill="none"/>`).join('')}${[[-16,-10],[4,-14],[20,-8]].map(([x,y])=>TG(x,y,1.3,PR.eyes('#fff6c0'))).join('')}${[[-24,-6,'#e85a8a'],[10,-4,'#ffe14a'],[26,-3,'#8ab0ff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${c}"/>`).join('')}`,
 laundry:()=>`<path d="M-28 0v-28h56v28z" fill="#6a8aa0"/><path d="M-30-28h60v-6h-60z" fill="#3a5a72"/><text x="0" y="-29.5" font-size="5" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="800" stroke="none">SUDS</text>${[-16,0,16].map(x=>`<circle cx="${x}" cy="-12" r="6" fill="#cfe4ee"/><circle cx="${x}" cy="-12" r="4" fill="#5a8ab0" class="a-spin"/>`).join('')}<g class="a-bob"><path d="M14-36q0-14 10-14t10 14l-3-3l-3 3l-4-3l-3 3z" fill="#f2f2f6" opacity=".92"/><circle cx="21" cy="-44" r="1.2" fill="${OL}"/><circle cx="27" cy="-44" r="1.2" fill="${OL}"/></g>`,
 socks:()=>`<path d="M-26 0v-22q26-22 52 0v22z" fill="#6a6a72"/><path d="M-14 0v-14q14-14 28 0v14z" fill="#0a0e0a"/><path d="M-14 0v-14q14-14 28 0v14z" fill="#4aff8a" opacity=".12" class="a-glow"/><path d="M-30-30q30 8 60 0" stroke="#d8d0c0" fill="none"/>${[[-22,'#e05a5a'],[-8,'#5a8ae0'],[8,'#f0c040'],[22,'#5ad08a']].map(([x,c])=>`<path d="M${x}-28v8h4l2 3h-6z" fill="${c}"/>`).join('')}<path d="M-26 0h52" stroke="#3a3a42" stroke-width="2"/>`,
 pumpkin:()=>`${[[-18,0,1],[4,-2,1.25],[22,1,.9]].map(([x,y,s])=>TG(x,y,s,`<ellipse cx="0" cy="-8" rx="10" ry="8" fill="#e07a1a"/><path d="M-4-15q4 8 0 14M4-15q-4 8 0 14" stroke="#b05a10" fill="none"/><path d="M0-16v-4" stroke="#3a6a2a" stroke-width="2.5"/><path d="M-6-10l2-3l2 3zM2-10l2-3l2 3z" fill="#ffe08a" class="a-flk"/><path d="M-6-5l2 2l2-2l2 2l2-2l2 2l2-2q-6 6-12 0z" fill="#ffe08a" class="a-flk"/>`)).join('')}<path d="M-34 2q20-8 30 0t34-2" stroke="#3a6a2a" stroke-width="1.5" fill="none"/>`,
 grave:()=>`${[[-22,0,1],[-6,-4,1.2],[14,0,1],[28,2,.8]].map(([x,y,s])=>TG(x,y,s,PR.grave())).join('')}${TG(0,8,1,PR.sign('GRAVEYRAD',40,'#5a4a3a'))}<path d="M24 2l-1-6l-2 1M23-4l1-3M23-4l3-2" stroke="#c8d0b0" stroke-width="1.5" fill="none"/><path d="M-34-30q-4-6 0-12q6 2 6 8z" fill="#1a1a22"/><path d="M-28-36h4" stroke="#1a1a22"/>`,
 moth:()=>`<ellipse cx="0" cy="-2" rx="22" ry="7" fill="#2a2018"/><ellipse cx="0" cy="-2" rx="16" ry="4.5" fill="#050403"/>${[[-14,-18,1],[8,-28,.8],[18,-14,.7],[-2,-40,1.5]].map(([x,y,s],i)=>TG(x,y,s,`<g class="a-flap" style="animation-delay:${i*.3}s"><path d="M0 0q-8-8-10 0q2 6 10 0q8 6 10 0q-2-8-10 0" fill="${i===3?'#c8b88a':'#a8987a'}"/><circle cx="-5" cy="-1" r="1.5" fill="#6a4a2a"/><circle cx="5" cy="-1" r="1.5" fill="#6a4a2a"/></g>`)).join('')}`,
 tax:()=>`<path d="M-24 0v-26h48v26z" fill="#6a7a5a"/><path d="M-28-26h56l-6-10h-44z" fill="#3a4a2a"/><rect x="-14" y="-40" width="28" height="8" fill="#c8b070"/><text x="0" y="-34" font-size="6" text-anchor="middle" fill="#2a2010" font-family="system-ui" font-weight="900" stroke="none">TAXES</text><path d="M-5 0v-12h10v12z" fill="#2a1a10"/>${[-17,10].map(x=>`<rect x="${x}" y="-20" width="7" height="7" fill="#ffd36b"/>`).join('')}${[30,38,46].map((x,i)=>TG(x,0,.5,`<circle cx="0" cy="-26" r="5" fill="#6aa04a"/><path d="M0-21v12M0-9l-4 9M0-9l4 9M-5-16h10" stroke="#6aa04a" stroke-width="2.4"/>`)).join('')}`,
 vault:()=>`<path d="M-34 0q2-30 34-34q32 4 34 34z" fill="#4a3a2a"/><circle cx="0" cy="-14" r="13" fill="#9aa0aa"/><circle cx="0" cy="-14" r="10" fill="#c8ccd4"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return`<circle cx="${(Math.cos(a)*11.5).toFixed(1)}" cy="${(-14+Math.sin(a)*11.5).toFixed(1)}" r="1" fill="#5a5f6a"/>`}).join('')}<g class="a-spin"><path d="M-6-14h12M0-20v12" stroke="#5a5f6a" stroke-width="2"/></g><circle cx="0" cy="-14" r="2.5" fill="#5a5f6a"/><path d="M20-4l4-2l4 2l-4 2z" fill="#ffd84a" class="a-glow"/><path d="M-26-2l3-1.5l3 1.5l-3 1.5z" fill="#ffd84a"/>`,
 leek:()=>`<path d="M-4 0q-6 4-8 6M-1 0v7M2 0q5 4 8 6" stroke="#d8d0b0" fill="none"/><path d="M-6 0q-2-6 0-10h12q2 4 0 10z" fill="#f2ecd8"/><path d="M-5-10l1-40h8l1 40z" fill="#e8f0d0"/><path d="M-4-50q-14-18-6-40q4 20 8 36M4-50q16-14 10-38q-6 20-10 34M0-50q2-20 0-40" fill="#3f8a3a" stroke="#2a6a2a"/>${TG(4,-84,.9,PR.cloud(.9))}`,
 whisper:()=>`<path d="M-4 0q-2-20-14-30q10 4 14 10q0-16-6-24q12 8 10 24q8-10 18-12q-12 10-14 22q2 6 2 10z" fill="#3a2a22"/><circle cx="0" cy="-36" r="18" fill="#2a3a2a"/><circle cx="-12" cy="-30" r="11" fill="#2a3a2a"/><circle cx="12" cy="-32" r="12" fill="#304a30"/><circle cx="-2" cy="-14" r="1.5" fill="#ffe14a" class="a-blink"/><circle cx="4" cy="-14" r="1.5" fill="#ffe14a" class="a-blink"/><path d="M-2-9q3 2 6 0" stroke="#ffe14a" fill="none"/><g class="a-drift"><path d="M18-40q8-6 14-2q-2 6-10 4l-4 4z" fill="#e8e0f0"/><text x="25" y="-38" font-size="5" text-anchor="middle" fill="${OL}" stroke="none" font-weight="900">psst</text></g><path d="M-24-20q-6-4-4-10M-30-18q-6-6-2-12" stroke="#b090e0" fill="none" opacity=".7" class="a-flk"/>`,
 tavern:()=>`<path d="M-26 0v-24h46v24z" fill="#8a5a3a"/><path d="M-30-24L-3-42L24-24z" fill="#5a2a1a"/><path d="M-26-12h46" stroke="#5a3a22"/><rect x="-18" y="-20" width="7" height="6" fill="#ffd36b" class="a-flk"/><rect x="5" y="-20" width="7" height="6" fill="#ffd36b"/><path d="M-6 0v-10h8v10z" fill="#2a1a10"/><path d="M20-30h12M30-30v4" stroke="#4a3322" stroke-width="1.5"/><path d="M26-26h8v9h-8zM34-24q3 0 3 3t-3 3" fill="#d8a040"/><path d="M27-24h6" stroke="#fff" stroke-width="2"/><circle cx="30" cy="-12" r="1.2" fill="#c8a040" class="a-drip"/><path d="M-30 0q2-4 6-2q2 0 4 2" fill="#6a6a72"/><path d="M-20 0q4 2 6-2" stroke="#c88a8a" fill="none"/>`,
 compost:()=>`<path d="M-32 0q8-30 32-32q26 2 32 32z" fill="#5a3a22"/><path d="M-20-14q8-6 14 0M2-20q8-4 14 2M-8-6q8-4 14 0" stroke="#3a2416" fill="none" stroke-width="2"/><path d="M-12-22q2-4 4 0q-2 2-4 0zM14-10q2-4 4 0q-2 2-4 0z" fill="#c8b070"/><circle cx="6" cy="-26" r="2.5" fill="#c84a3a"/><path d="M4-14q4-4 8 0" stroke="#e88a9a" stroke-width="2" fill="none" class="a-wig"/><path d="M-6-34q-4-6 0-12M2-36q-4-6 0-12M10-34q-4-6 0-12" stroke="#8ad04a" fill="none" opacity=".7" class="a-flk"/>${TG(-18,-40,1,PR.fly())}${TG(18,-44,1,PR.fly())}`,
 maze:()=>`<path d="M-34-4l34-14l34 14l-34 14z" fill="#2a5a2a"/><path d="M-34-4v-6l34-14l34 14v6" fill="none" stroke="#1d3a22" stroke-width="2"/><g stroke="#4a8a3a" stroke-width="3" fill="none"><path d="M-24-8l24-10l24 10M-14-4l14-6l14 6M-24-8l10 4M24-8l-10 4M0-18v4M-6-2l6 2"/></g><path d="M0-6v-14" stroke="#c8c0b0" stroke-width="3"/><circle cx="0" cy="-22" r="3" fill="#c8c0b0"/><path d="M-3-26l3-4l3 4" fill="#e8c040"/>`,
 brunch:()=>`<path d="M-30 0v-6h60v6z" fill="#b8a888"/><path d="M-22-6v-16M22-6v-16" stroke="#d8c8a8" stroke-width="4"/><path d="M-26-22h52l-26-12z" fill="#c8b898"/>${[0,1,2,3].map(i=>`<ellipse cx="0" cy="${-8-i*3.5}" rx="${11-i}" ry="2.5" fill="#e0a850"/>`).join('')}<path d="M-6-21h12l-6 3z" fill="#ffe08a"/><path d="M-2-22q2-4 4 0" fill="#c86a2a"/><circle cx="0" cy="-30" r="3" fill="#ffd84a" class="a-glow"/><circle cx="0" cy="-30" r="1.5" fill="#fff8e0"/>${TG(-30,0,.8,PR.tree('#3a5a2a'))}<path d="M24 0q2-8 0-10q6 0 6 6" fill="#6a4a3a"/>`,
 beginner:()=>`<path d="M-34 0q34-26 68 0z" fill="#5a9a4a"/><path d="M-6-13v-16" stroke="#6b4a2c" stroke-width="2"/><path d="M-6-29l12 3l-12 3z" fill="#5ad08a" class="a-wave"/><path d="M12-8v-12M8-16h8" stroke="#8a6a4a" stroke-width="2"/><circle cx="12" cy="-23" r="3.5" fill="#d8b070"/><path d="M10-23h4" stroke="${OL}" stroke-width=".8"/>${TG(-18,-4,.7,PR.sign('START',22,'#3a6a3a'))}<circle cx="24" cy="-4" r="3" fill="#a8d0ff"/><circle cx="23" cy="-5" r=".7" fill="${OL}"/><circle cx="25" cy="-5" r=".7" fill="${OL}"/>`,
 goat:()=>`<path d="M-34 0v-8h20l6-20h40v28z" fill="#6b7486"/><path d="M-8-28h40" stroke="#e8eef8" stroke-width="2"/>${[[2,-28],[16,-28]].map(([x,y])=>TG(x,y,1,`<ellipse cx="0" cy="-5" rx="6" ry="3.5" fill="#f2f2ee"/><path d="M-4-2v4M4-2v4" stroke="#f2f2ee" stroke-width="1.5"/><circle cx="6" cy="-8" r="2.5" fill="#f2f2ee"/><path d="M6-10q-2-4 1-5M7-10q2-4 4-3" stroke="#8a7a6a" fill="none"/><path d="M7-6l1 3" stroke="#f2f2ee"/>`)).join('')}<rect x="-30" y="-30" width="18" height="14" fill="#2a2a30"/><text x="-21" y="-24" font-size="4.5" text-anchor="middle" fill="#ffe14a" stroke="none" font-weight="900">GOATS</text><text x="-21" y="-18.5" font-size="5" text-anchor="middle" fill="#fff" stroke="none" font-weight="900">47-0</text>`,
 mine:()=>`<path d="M-34 0q4-32 34-36q30 4 34 36z" fill="#4a4036"/><path d="M-14 0v-24h28v24" fill="#0a0806"/><path d="M-16 0v-26h32v26M-18-26h36" stroke="#8a6a3a" stroke-width="3.5" fill="none"/><path d="M-30 2h60M-24 4l4-6M-8 4l4-6M8 4l4-6M24 4l4-6" stroke="#6a5a4a" stroke-width="1.2"/><path d="M14-2l2-8h16l2 8z" fill="#6a5a4a"/><circle cx="17" cy="0" r="2" fill="#2a2a2a"/><circle cx="31" cy="0" r="2" fill="#2a2a2a"/>${[18,23,28,21,26].map((x,i)=>`<circle cx="${x}" cy="${i<3?-11:-13.5}" r="2.2" fill="${['#e05a5a','#f0c040','#5a8ae0','#5ad08a','#e0a0e0'][i]}"/>`).join('')}<path d="M-4-14l-1 2h2z" fill="#ffe08a" class="a-flk"/>`,
 lodge:()=>`<path d="M-28 0v-20h48v20z" fill="#7a4a2a"/>${[-16,-10,-4].map(y=>`<path d="M-28 ${y}h48" stroke="#5a3418"/>`).join('')}<path d="M-34-20L-4-40L26-20z" fill="#e8eef8"/><path d="M-34-20l30-20l30 20" stroke="#a8b8c8" fill="none" stroke-width="2"/><path d="M12-30v-10h6v6" fill="#5a3418"/><g class="a-drift"><circle cx="16" cy="-46" r="3" fill="#cfd4dc" opacity=".6"/><circle cx="20" cy="-52" r="4" fill="#cfd4dc" opacity=".4"/></g><rect x="-20" y="-14" width="7" height="6" fill="#ffd36b" class="a-flk"/><path d="M0 0v-10h8v10z" fill="#3a1a0a"/><path d="M26 0l6-22M30 0l6-22" stroke="#e05a4a" stroke-width="1.5"/><path d="M-32-2q2-12 6-10t4 10" fill="#e8eef8"/><circle cx="-29" cy="-8" r=".9" fill="${OL}"/><circle cx="-26" cy="-8" r=".9" fill="${OL}"/>${[[-14,6],[-6,8],[2,6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="1" fill="#a8b8c8"/>`).join('')}`,
 peak:()=>`<path d="M-36 0L-6-56L6-44L36 0z" fill="#6b7486"/><path d="M-6-56L-16-36q6-4 8 2q4-6 6 0q4-4 8 0L6-44z" fill="#f2f6fc"/><path d="M-6-56v-12" stroke="#4a3322" stroke-width="1.5"/><path d="M-6-68l10 3l-10 3z" fill="#e05a4a" class="a-wave"/><path d="M14-14l14 14" stroke="#fff" opacity=".15" stroke-width="3"/>${TG(22,2,.6,PR.sign('MILD',22,'#8a5a2a'))}`,
 beach:()=>`<path d="M-34 0q34-8 68 0z" fill="#e0c088"/><path d="M-22 0v-14h6v-4h4v4h6v-4h4v4h6v14z" fill="#d8b070"/><path d="M-12-18v-10h10v10" fill="#d8b070"/><path d="M-12-28h2v-2h2v2h2v-2h2v2" stroke="#d8b070" stroke-width="2" fill="none"/><path d="M-4 0q2-6 4-2q2 4-2 2" fill="#c8a060"/><path d="M-26-6l6-4" stroke="#b8904a"/>${TG(18,-2,1,`<ellipse cx="0" cy="-4" rx="7" ry="4.5" fill="#e0503a"/><circle cx="-2" cy="-9" r="1.2" fill="${OL}"/><circle cx="2" cy="-9" r="1.2" fill="${OL}"/><path d="M-7-6q-6-4-4-8q3 1 1 4M7-6q6-4 4-8q-3 1-1 4" stroke="#e0503a" stroke-width="2" fill="none"/><path d="M-3-12l1-3l2 2l2-2l1 3z" fill="#ffd84a"/>`)}`,
 light:()=>`<path d="M-30 2q30-14 60 0z" fill="#5a5246"/><path d="M-8 0l3-42h10l3 42z" fill="#f2ece4"/>${[-8,-20,-32].map(y=>`<path d="M${-7.6+(y+8)*-.07} ${y}h${15.2+(y+8)*.14}v-6h${-15.2-(y+8)*.14}z" fill="#d83a3a"/>`).join('')}<path d="M-7-42h14v-8h-14z" fill="#3a3a42"/><rect x="-5" y="-49" width="10" height="6" fill="#ffe8a0" class="a-glow"/><path d="M-9-50l9-6l9 6z" fill="#d83a3a"/><g class="a-beam"><path d="M5-46L60-60v20z" fill="#fff2b0" opacity=".25"/></g>${[[-22,-2],[-16,-1],[14,-1]].map(([x,y],i)=>`<path d="M${x-3} ${y}v-6h6v6z" fill="${['#8ad0a0','#d0a0e0','#a0c8e8'][i]}" opacity=".9"/><path d="M${x-3} ${y-6}h6" stroke="#8a6a4a" stroke-width="1.5"/>`).join('')}`,
 cove:()=>`<path d="M-36 0q-2-32 26-38q30-2 40 24q4 8 6 14z" fill="#5a5246"/><path d="M-22 0q0-22 18-24q20 0 24 24z" fill="#0f2a3a"/>${TG(0,-2,1,`<g class="a-bob"><path d="M-14 0h26l-4 6h-18z" fill="#6a3a1a"/><path d="M0 0v-20" stroke="#4a2a12" stroke-width="1.5"/><path d="M1-20q10 6 0 14z" fill="#e8e0cc"/><path d="M0-22h-7v5h7z" fill="#1a1a1a"/><circle cx="-3.5" cy="-19.5" r="1.2" fill="#fff"/></g>`)}${[[28,-2,'#3a8a4a'],[32,-1,'#8a5a2a']].map(([x,y,c])=>`<path d="M${x-2} ${y}v-6h4v6zM${x-1} ${y-6}v-3h2v3z" fill="${c}"/>`).join('')}${TG(-30,2,1,PR.wave())}`,
 shallows:()=>`<path d="M-36 0h72v-14q-36-4-72 0z" fill="#1b5d7d" opacity=".9"/>${[-24,0,20].map(x=>TG(x,-12,1,PR.wave())).join('')}<path d="M-6-18q6-14 12 0v8h-12z" fill="#b8902a"/><circle cx="0" cy="-16" r="3.5" fill="#a9d3e8"/><path d="M0-32v-14" stroke="#8a8a92"/><g class="a-rise">${[[4,-22],[-3,-30],[6,-38]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${1.5+i*.4}" fill="none" stroke="#cfe8f4"/>`).join('')}</g><path d="M20-6q4-16 10-14q-6 4-4 12q2 6 6 4" stroke="#8a4aa0" stroke-width="3" fill="none" class="a-wig"/>`,
 reef:()=>`<path d="M-34 0h68v-10q-34-6-68 0z" fill="#1b5d7d"/><path d="M-24-4l4-14h30l6 14z" fill="#4a3018" transform="rotate(-12)"/><path d="M-8-16v-18" stroke="#4a3018" stroke-width="2" transform="rotate(-12)"/>${[[-22,'#f06a8a'],[16,'#f0a040'],[26,'#e0507a'],[-30,'#c070e0']].map(([x,c])=>`<path d="M${x} 0q-2-8 0-14M${x} -6q4-4 4-10M${x} -6q-4-4-6-8" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')}<g class="a-drift">${[[0,-28],[10,-22]].map(([x,y])=>`<path d="M${x} ${y}q4-3 8 0q-4 3-8 0l-3-2v4z" fill="#ffd84a"/>`).join('')}</g>`,
 druids:()=>`<path d="M-34 0q34-6 68 0z" fill="#4a7a4a"/>${[[-26,-18],[-14,-22],[0,-24],[14,-22],[26,-18]].map(([x,h])=>`<path d="M${x-3.5} 0v${h}h7v${-h}z" fill="#8a8a8a"/>`).join('')}<path d="M-18-22h36v-4h-36z" fill="#9a9a9a"/><circle cx="0" cy="-10" r="4" fill="#8ad0a0" class="a-glow"/><path d="M-2 0l2-4l2 4" fill="#5a3a22"/>${[[22,2],[26,0],[30,2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#7a7a7a"/>`).join('')}`,
 rugby:()=>`<path d="M-30 0v-18h36v18z" fill="#2a4a8a"/><path d="M-34-18L-12-30L10-18z" fill="#e0e0e0"/><path d="M-30-10h36" stroke="#e0e0e0" stroke-width="2"/><rect x="-22" y="-16" width="6" height="5" fill="#ffd36b" class="a-flk"/><path d="M-4 0v-8h6v8z" fill="#1a1a2a"/><path d="M16 0v-32M30 0v-32M16-12h14" stroke="#f2f2f2" stroke-width="2"/><g class="a-arc"><ellipse cx="23" cy="-26" rx="4" ry="2.6" fill="#8a4a2a" transform="rotate(-30 23 -26)"/></g>`,
 battle:()=>`<path d="M-34 0q34-6 68 0z" fill="#6a5a3a"/><ellipse cx="0" cy="-2" rx="9" ry="3" fill="#3a2a1a"/><path d="M-26 0v-28" stroke="#4a3322" stroke-width="1.5"/><path d="M-26-28l12 3l-12 4z" fill="#5ad08a" class="a-wave"/><path d="M26 0v-28" stroke="#4a3322" stroke-width="1.5"/><path d="M26-28l-12 3l12 4z" fill="#2a4a8a" class="a-wave"/><g class="a-arc">${[[-10,-30],[6,-36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#8a8a8a"/>`).join('')}</g>${[[-14,-1],[12,0]].map(([x,y])=>TG(x,y,.6,PR.bone())).join('')}`,
 volcano:()=>`<path d="M-38 0L-10-40h20L38 0z" fill="#4a3022"/><path d="M-10-40h20l-3 6q-4-3-7 2q-4-5-7-2z" fill="#ff6a1a" class="a-glow"/><path d="M-4-34q-4 12-12 18q4 2 2 8M4-34q2 10 10 16" stroke="#ff6a1a" stroke-width="2.5" fill="none" class="a-flk"/><g class="a-drift">${[[0,-48,6],[-6,-58,7],[4,-68,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#6a6a6a" opacity=".55"/>`).join('')}</g>`,
 sewer:()=>`<path d="M-36 0v-34h72v34z" fill="#4a3a30"/>${[-28,-20,-12,-4].map((y,i)=>`<path d="M-36 ${y}h72" stroke="#2a201a"/>${[0,1,2,3,4].map(j=>`<path d="M${-30+j*16+(i%2)*8} ${y}v-8" stroke="#2a201a"/>`).join('')}`).join('')}<circle cx="0" cy="-16" r="13" fill="#5a5a5a"/><circle cx="0" cy="-16" r="10" fill="#0a0806"/><path d="M-8-8q8 6 8 8h-12q0-6 4-8z" fill="#7ad04a" opacity=".85"/><path d="M-12 0q12 4 24 0q8 0 16 3h-48z" fill="#6ab03a" class="a-flk"/>${TG(-3,-18,1,PR.eyes('#ff4a3a'))}`,
 mob:()=>`${[[-22,0,'#6a5a4a','#3a2a1a'],[0,-2,'#7a6a5a','#4a3020'],[22,0,'#5a4a3a','#3a2a1a']].map(([x,y,w,r])=>TG(x,y,1,`<path d="M-9 0v-14h18v14z" fill="${w}"/><path d="M-11-14l11-8l11 8z" fill="${r}"/><path d="M-3 0v-7h6v7z" fill="#1a120c"/>`)).join('')}${[-30,-14,8,30].map((x,i)=>TG(x,-18,.7,i%2?PR.fork():PR.torch())).join('')}${TG(0,-28,.6,PR.sign('NO!',20,'#c84a3a'))}`,
 pantry:()=>`<path d="M-30 0v-46h60v46z" fill="#6a4a2a"/><path d="M-26 0v-42h52v42z" fill="#1a0f08"/>${[-30,-18,-6].map(y=>`<path d="M-26 ${y}h52" stroke="#8a6a3a" stroke-width="2"/>`).join('')}${[[-20,-30,'#e05a5a'],[-12,-30,'#f0c040'],[8,-30,'#8ad04a'],[16,-30,'#c070e0'],[-16,-18,'#f0a040'],[2,-18,'#e05a5a'],[14,-18,'#a0c8e8']].map(([x,y,c])=>`<path d="M${x-3} ${y}v-7h6v7z" fill="${c}"/><path d="M${x-3} ${y-7}h6" stroke="#d8c8a8" stroke-width="1.5"/>`).join('')}<path d="M-8-6l10-6l6 6z" fill="#f2d050"/><path d="M-26-42l-8 4v38l8 0M26-42l8 4v38" fill="#7a5a32"/><path d="M-10 0q10-6 20 0" fill="#000" opacity=".6"/>`,
 fungus:()=>`${[[-20,0,1.8,'#7fe0c0'],[4,-2,2.6,'#c07fe0'],[24,0,1.4,'#7fb0ff'],[-30,2,.9,'#e0e07f'],[14,2,1,'#7fe0c0']].map(([x,y,s,c])=>TG(x,y,s,PR.shroom(c))).join('')}<path d="M-6-3h8v-3h-8z" fill="#c84a3a"/><path d="M-6-4.5h8" stroke="#fff" stroke-width=".6"/>`,
 abyss:()=>`<ellipse cx="0" cy="-8" rx="32" ry="12" fill="#2a1a3a"/>${[26,20,14,8].map((r,i)=>`<ellipse cx="0" cy="-8" rx="${r}" ry="${r*.38}" fill="none" stroke="${['#6a3aa0','#8a4ad0','#b070ff','#e0b0ff'][i]}" stroke-width="2.5" stroke-dasharray="${r} ${r*.6}" class="a-flow" style="animation-duration:${2+i}s"/>`).join('')}<ellipse cx="0" cy="-8" rx="5" ry="2" fill="#000"/>${[-30,30].map(x=>`<path d="M${x} -4l${x<0?4:-4} 4h${x<0?6:-6}" stroke="#8a7a9a" fill="none"/>`).join('')}`,
 deepdark:()=>`<path d="M-36 0q-4-30 20-40q20-8 40 4q18 14 12 36z" fill="#030304"/>${[[-18,-24],[6,-30],[18,-14],[-6,-12],[-24,-8],[12,-22]].map(([x,y],i)=>`<g class="a-blink" style="animation-delay:${i*.7}s">${TG(x,y,1,PR.eyes(i%2?'#ff4a3a':'#e0e0ff'))}</g>`).join('')}`,
 lair:()=>`<path d="M-38 0q0-40 38-44q36 4 38 44z" fill="#4a3a2a"/><path d="M-20 0q0-26 20-28q20 2 20 28z" fill="#0a0604"/><path d="M-10-14q4-3 8 0q-4 3-8 0zM4-14q4-3 8 0q-4 3-8 0z" fill="#ff8a1a" class="a-glow"/><g class="a-drift"><circle cx="-4" cy="-32" r="4" fill="#6a6a6a" opacity=".5"/><circle cx="2" cy="-40" r="5" fill="#6a6a6a" opacity=".35"/></g>${[[-26,-2],[-22,-1],[24,-1],[28,-2],[26,-4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#ffd84a"/>`).join('')}${TG(-32,2,.6,PR.bone())}`,
 queue:()=>`<path d="M22 0v-22h12v22z" fill="#5a4a3a"/><path d="M24 0v-18h8v18z" fill="#1a120c"/>${TG(28,-22,.55,PR.sign('WAIT',24,'#8a3a2a'))}${[-34,-26,-18,-10,-2,6,14].map((x,i)=>TG(x,0,.45,i===2?`<circle cx="0" cy="-26" r="5" fill="#e8e0cc"/><path d="M0-21v12M0-9l-4 9M0-9l4 9M-5-16h10" stroke="#e8e0cc" stroke-width="2"/><circle cx="-2" cy="-27" r="1.2" fill="${OL}"/><circle cx="2" cy="-27" r="1.2" fill="${OL}"/>`:`<circle cx="0" cy="-26" r="5" fill="${['#d8b090','#c09070','#a07050'][i%3]}"/><path d="M0-21v12M0-9l-4 9M0-9l4 9M-5-16h10" stroke="${['#5a8ae0','#c84a3a','#5ad08a','#e0c040'][i%4]}" stroke-width="2.4"/>`)).join('')}`,
 ruins:()=>`<path d="M-34 0h68v-4h-68z" fill="#a89a80"/>${[[-26,-30],[-10,-18],[6,-34],[22,-12]].map(([x,h])=>`<path d="M${x-4} -4v${h}h8v${-h}z" fill="#c8bca0"/><path d="M${x-2}-4v${h}M${x+2}-4v${h}" stroke="#a89a80"/>`).join('')}<path d="M-30-34h20l-2-4h-16z" fill="#c8bca0"/><path d="M8-12l20 10l-4 4l-20-10z" fill="#b8aa90"/><text x="16" y="-4" font-size="5" fill="#6a5a40" stroke="none" font-weight="900" transform="rotate(26 16 -4)">TAX</text><g class="a-drift">${[[-14,-42],[12,-48],[26,-38]].map(([x,y])=>`<path d="M${x} ${y}l6-2l1 7l-6 2z" fill="#f2ecd8"/>`).join('')}</g>`,
 wastes:()=>`<path d="M-36 0q36-12 72 0z" fill="#c8945a"/><path d="M-10-2h20M-10-30h20" stroke="#8a5a2a" stroke-width="3"/><path d="M-8-30q8 12 0 14q8 2 8 14M8-30q-8 12 0 14q-8 2-8 14" fill="#f2e8d0" opacity=".9"/><path d="M-3-6q3-4 6 0z" fill="#e0b070"/><path d="M0-14v6" stroke="#e0b070" class="a-flk"/>${TG(-24,-2,1,`<path d="M0 0q-2-10 4-12q8 0 6 8q-2 6-10 4z" fill="#f2ecd8"/><path d="M3-8v3l2 1" stroke="${OL}" fill="none"/>`)}${TG(24,0,.7,PR.bone())}${TG(30,0,.9,PR.cactus())}`,
 tower:()=>`<path d="M-12 0l2-56h20l2 56z" fill="#5a4a6a" transform="rotate(4)"/>${[-14,-28,-42].map(y=>`<rect x="-3" y="${y}" width="6" height="7" rx="3" fill="#ffd36b" opacity=".85" class="a-flk" transform="rotate(4)"/>`).join('')}<path d="M-14-56h28l-14-12z" fill="#3a2a4a" transform="rotate(4)"/><text x="5" y="-72" font-size="18" text-anchor="middle" fill="#ffd84a" stroke="${OL}" stroke-width="1" font-weight="900" class="a-glow" font-family="Georgia,serif">?</text><g class="a-drift"><text x="-22" y="-40" font-size="9" fill="#d0b0ff" stroke="none" font-weight="900">?</text><text x="22" y="-28" font-size="7" fill="#d0b0ff" stroke="none" font-weight="900">?</text></g>`};
LM.hoard=()=>`<path d="M-34 0q6-26 34-30q28 4 34 30z" fill="#c8962a"/><path d="M-26 0q4-18 26-21q22 3 26 21" fill="#e0b040"/>${[[-20,-6,'#d83a3a'],[-8,-14,'#3a8ae0'],[6,-18,'#3ad07a'],[18,-8,'#c070e0'],[-2,-6,'#ffd84a'],[12,-2,'#ff7ad9']].map(([x,y,c])=>`<path d="M${x} ${y-3}l3 3l-3 3l-3-3z" fill="${c}"/>`).join('')}${[[-14,-12],[2,-10],[16,-14]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="none" stroke="#fff2a8" stroke-width="1.6"/>`).join('')}<path d="M-30-2q8-8 14-2" stroke="#e8e0cc" stroke-width="1.5" fill="none"/>${TG(4,-30,1,`<path d="M-8 0q0-10 10-10q8 0 10 6l8 1l-8 3q-2 6-10 6q-10 0-10-6z" fill="#1d1d2a"/><path d="M-2-6q6-2 12 2q-6 4-12 2z" fill="#f2f2f6"/><path d="M-8 0l-10 6l8-1z" fill="#2a3a6a"/><circle cx="10" cy="-6" r="1.4" fill="#ffd84a"/><path d="M0 6l-2 4M4 6l1 4" stroke="#3a3a42" stroke-width="1.5"/><path d="M18-4l4-1" stroke="#d8a040" stroke-width="1.6"/>`)}<g class="a-glow">${[[-24,-16],[10,-26],[26,-10]].map(([x,y])=>`<path d="M${x} ${y-4}v8M${x-4} ${y}h8" stroke="#fffbe0" stroke-width="1.4"/>`).join('')}</g>`;
// ---- region terrains, 400 x 300 ----
const TER={
 village:r=>{let s=bands(0,0,400,90,'#2a1838','#c8704a')+`<circle cx="330" cy="70" r="20" fill="#ffb060" opacity=".9"/>`+Array.from({length:14},()=>`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*40).toFixed(0)}" r=".9" fill="#fff" opacity=".6"/>`).join('');
  s+=`<path d="M0 80q100-20 200 0t200-6V300H0z" fill="#3a4a2a"/>`+bands(0,110,400,190,'#3f5a2e','#2a3a20',6).replace(/<rect/g,'<rect opacity=".55"');
  s+=`<path d="M-10 120q80 30 120 90t60 100" stroke="#2b5b7a" stroke-width="14" fill="none"/><path d="M-10 120q80 30 120 90t60 100" stroke="#5a9ac0" stroke-width="3" fill="none" stroke-dasharray="6 10" class="a-flow"/>`;
  s+=`<ellipse cx="200" cy="150" rx="70" ry="38" fill="#8a7a62" opacity=".55"/>`;return s},
 fields:r=>{let s=bands(0,0,400,70,'#3a5a8a','#e8b070')+`<circle cx="60" cy="50" r="16" fill="#fff0b0"/>`+TG(250,35,1,PR.cloud(.7))+TG(150,25,.7,PR.cloud(.6));
  s+=`<rect y="55" width="400" height="245" fill="#3a5a2a"/>`;const cols=['#5a8a3a','#7aa04a','#c8a84a','#4a7a32','#9ab050','#b8903a'];
  for(let i=0;i<5;i++)for(let j=0;j<6;j++){const x=j*72-20+(i%2)*30,y=60+i*50,c=cols[(i*3+j)%6];s+=`<path d="M${x} ${y}l70 ${4-r()*8}l4 ${50}l-72 ${-2}z" fill="${c}"/>`+Array.from({length:4},(_,k)=>`<path d="M${x+6} ${y+10+k*10}h60" stroke="#000" opacity=".1"/>`).join('')}
  s+=Array.from({length:6},(_,i)=>`<path d="M0 ${70+i*50}q200 ${-8+r()*16} 400 0" stroke="#2a4a22" stroke-width="5" fill="none" opacity=".8"/>`).join('');return s},
 woods:r=>bands(0,0,400,300,'#0d1a12','#1a2c1a')+Array.from({length:8},(_,i)=>`<ellipse cx="${r()*400}" cy="${40+r()*240}" rx="${60+r()*40}" ry="10" fill="#8ab0a0" opacity=".07" class="a-drift"/>`).join(''),
 mtns:r=>{let s=bands(0,0,400,140,'#1a2440','#7a8aa8')+bands(0,135,400,165,'#4a5266','#2a3242',5)+TG(80,40,1,PR.cloud(.5))+TG(300,60,.8,PR.cloud(.4));
  for(let k=0;k<3;k++)s+=Array.from({length:6},(_,i)=>{const x=i*80-40+r()*40,h=70+r()*60-k*15,y=120+k*50,c=['#3a4152','#4a5266','#5a6276'][k];return`<path d="M${x} ${y}l55-${h}l55 ${h}z" fill="${c}"/><path d="M${x+40} ${y-h*.72}l15-${h*.28}l15 ${h*.28}l-8 4l-7-5l-7 5z" fill="#eef2f8"/>`}).join('');
  s+=`<path d="M0 230q200-30 400 0V300H0z" fill="#3a4a3a"/>`;return s},
 coast:r=>{let s=bands(0,0,400,300,'#1d3a54','#0f2a3a')+`<path d="M0 0h180q-30 60 10 120t-20 180H0z" fill="#3a5a32"/><path d="M180 0q-30 60 10 120t-20 180h-24q30-90-10-180t20-120z" fill="#e0c088"/>`;
  s+=Array.from({length:14},()=>TG(220+r()*170,20+r()*270,1,PR.wave(),'a-drift')).join('')+[[260,40],[300,60],[340,30]].map(([x,y])=>TG(x,y,1,PR.gull(),'a-drift')).join('');return s},
 isle:r=>{let s=bands(0,0,400,300,'#0f3550','#071827')+Array.from({length:16},()=>TG(r()*400,r()*300,1,PR.wave(),'a-drift')).join('');
  s+=`<path d="M60 250q-40-80 30-150q60-80 150-60q120 20 120 120q0 90-110 110q-120 20-190-20z" fill="#e0c088"/><path d="M75 240q-30-70 25-130q55-70 140-52q105 20 105 112q-4 76-100 96q-110 18-170-26z" fill="#3f6a3a"/>`;return s},
 under:r=>{let s=bands(0,0,400,300,'#120e0c','#1e1814')+`<path d="M0 0v24${Array.from({length:16},(_,i)=>`l12 ${10+r()*24}l13-${10+r()*24}`).join('')}V0z" fill="#2a221c"/>`;
  s+=`<path d="M-10 130q90-20 150 30t130 30t140 10" stroke="#2a4a22" stroke-width="18" fill="none"/><path d="M-10 130q90-20 150 30t130 30t140 10" stroke="#7ad04a" stroke-width="3" fill="none" opacity=".5" stroke-dasharray="8 12" class="a-flow"/>`;
  s+=Array.from({length:8},()=>TG(r()*400,40+r()*250,.8+r()*.6,PR.crystal(['#9a7aff','#5ad0c0','#e07aff'][Math.floor(r()*3)]))).join('')+Array.from({length:10},()=>`<circle cx="${r()*400}" cy="${30+r()*20}" r="1" fill="#7ab0c0" class="a-drip" style="animation-delay:${(r()*3).toFixed(1)}s"/>`).join('');return s},
 bad:r=>{let s=bands(0,0,400,110,'#3a1a1a','#d8703a')+`<circle cx="320" cy="70" r="26" fill="#ff8a4a" opacity=".85"/>`;
  s+=`<path d="M0 100h40v-30h50v30h120v-20h40v20h150V300H0z" fill="#7a4a2a"/>`+bands(0,100,400,200,'#a8683a','#6b4a2c',6).replace(/<rect/g,'<rect opacity=".6"');
  s+=Array.from({length:12},()=>{const x=r()*400,y=120+r()*170;return`<path d="M${x} ${y}l${8+r()*10} ${r()*6-3}l${6+r()*8} ${r()*8-4}" stroke="#4a2a14" fill="none" opacity=".7"/>`}).join('')+Array.from({length:4},()=>`<ellipse cx="${r()*400}" cy="${130+r()*150}" rx="50" ry="6" fill="#f0c080" opacity=".1" class="a-drift"/>`).join('');return s}};
// decoration scattered around a region, avoiding its places
const DECO={village:r=>[PR.tree('#2f5a2c'),PR.tree('#3a6a30'),PR.tuft()][Math.floor(r()*3)],fields:r=>[PR.tuft('#2f5a22'),PR.tree('#2f5a2c')][Math.floor(r()*2)],woods:r=>[PR.pine('#1d3a22'),PR.pine('#2a4a2a'),PR.tree('#213a22','#2a1c14'),PR.shroom('#e05a5a',0)][Math.floor(r()*4)],mtns:r=>[PR.pine('#1f3f26',1),PR.pine('#2a4a32',1),PR.rock('#6b7486')][Math.floor(r()*3)],
 coast:r=>[PR.rock(),PR.tuft('#6a8a4a')][Math.floor(r()*2)],isle:r=>[`<path d="M0 0q-2-14 2-24" stroke="#6a4a2a" stroke-width="2.5" fill="none"/><path d="M2-24q-12-4-16 4M2-24q12-4 16 4M2-24q-6-10-12-8M2-24q8-10 12-6" stroke="#3a8a3a" stroke-width="2" fill="none"/>`,PR.rock('#6a6a5a')][Math.floor(r()*2)],
 under:r=>[PR.shroom(['#7fe0c0','#c07fe0'][Math.floor(r()*2)]),PR.rock('#3a2f27'),PR.bone()][Math.floor(r()*3)],bad:r=>[PR.cactus(),PR.rock('#8a5a3a'),PR.bone()][Math.floor(r()*3)]};
const DECON={village:22,fields:18,woods:70,mtns:26,coast:10,isle:14,under:16,bad:14};
// roads: join every place to its nearest already-joined neighbour
function rdPaths(pts,col){if(pts.length<2)return'';const done=[pts[0]],out=[];const left=pts.slice(1);
 while(left.length){let bi=0,bj=0,bd=1e9;left.forEach((p,i)=>done.forEach((q,j)=>{const d=(p.x-q.x)**2+(p.y-q.y)**2;if(d<bd){bd=d;bi=i;bj=j}}));const p=left.splice(bi,1)[0],q=done[bj];done.push(p);
  const mx=(p.x+q.x)/2+(p.y-q.y)*.18,my=(p.y+q.y)/2-(p.x-q.x)*.18;out.push(`<path d="M${q.x} ${q.y}Q${mx.toFixed(0)} ${my.toFixed(0)} ${p.x} ${p.y}" stroke="${col}" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/><path d="M${q.x} ${q.y}Q${mx.toFixed(0)} ${my.toFixed(0)} ${p.x} ${p.y}" stroke="#e8d8b0" stroke-width="1.2" fill="none" opacity=".35" stroke-dasharray="4 6"/>`)}return out.join('')}
const ROADC={village:'#8a7a62',fields:'#a8905a',woods:'#4a3a2a',mtns:'#8a8a92',coast:'#c8a870',isle:'#c8a870',under:'#3a2f27',bad:'#c89a6a'};
const LMS=.82;// landmark scale on maps
const RMCACHE={};
function regionArt(id){if(RMCACHE[id])return RMCACHE[id];const R0=REG.find(q=>q.id===id);if(!R0)return'';const r=rngA(id.length*977+id.charCodeAt(0)*31),pts=R0.locs.map(([i,x,y])=>({i,x,y}));
 let s=`<g stroke="none">${(TER[id]||TER.fields)(r)}</g>`+rdPaths(pts,ROADC[id]||'#8a7a62');
 const dec=[];for(let n=0;n<(DECON[id]||16)*3&&dec.length<(DECON[id]||16);n++){const x=r()*400,y=(id==='under'?60:id==='mtns'?200:id==='woods'?20:90)+r()*(id==='woods'?290:id==='mtns'?95:200);if(pts.some(p=>Math.abs(p.x-x)<(id==='woods'?34:30)&&y>p.y-62&&y<p.y+22))continue;if(id==='coast'&&x>175)continue;if(id==='isle'&&((x-215)**2/150**2+(y-160)**2/110**2>1))continue;dec.push([x,y])}
 dec.sort((a,b)=>a[1]-b[1]);s+=dec.map(([x,y])=>TG(x,y,id==='woods'?1+r()*.5:.9+r()*.3,(DECO[id]||DECO.fields)(r))).join('');
 s+=pts.slice().sort((a,b)=>a.y-b.y).map(p=>TG(p.x,p.y-15,LMS,`<g ${OLs}><ellipse cx="0" cy="2" rx="30" ry="5" fill="#000" opacity=".3" stroke="none"/>${LM[p.i]?LM[p.i]():''}</g>`)).join('');
 return RMCACHE[id]=s}
// a single place as a small picture
const lmArt=(id,bio)=>`<svg viewBox="-42 -78 84 88" aria-hidden="true"><g stroke="none">${bands(-42,-78,84,88,...(LMBG[bio]||LMBG.field))}</g><ellipse cx="0" cy="2" rx="34" ry="6" fill="#000" opacity=".25"/><g ${OLs}>${LM[id]?LM[id]():''}</g></svg>`;
const LMBG={village:['#3a2848','#4a5a32'],fields:['#5a7aa0','#5a8a3a'],woods:['#0d1a12','#24402a'],mtns:['#2a3450','#5a6276'],coast:['#1d3a54','#c8a870'],isle:['#0f3550','#3f6a3a'],under:['#0e0b0a','#2a221c'],bad:['#5a2a1a','#a8683a'],field:['#3a4a3a','#4a5a3a']};
// zone fight backdrops, 400 x 160: region sky and ground with the place's landmark looming behind
function zoneScene(id,rid0,lm0){const L=LOCS.find(l=>l.id===id),lm=lm0||id;if((!L&&!rid0)||!LM[lm])return null;const rid=rid0||L.reg,r=rngA(id.length*131+id.charCodeAt(1)*7),sky={village:['#2a1838','#c8704a'],fields:['#3a5a8a','#e8b070'],woods:['#0a140e','#1d3320'],mtns:['#1a2440','#8a9ab8'],coast:['#1d3a54','#7aa0b8'],isle:['#16304a','#e0a070'],under:['#0a0807','#1e1814'],bad:['#3a1a1a','#e0803a']}[rid]||['#1a2418','#3a4a3a'],gnd={village:'#3a4a2a',fields:'#4a7a32',woods:'#1d3320',mtns:'#4a5266',coast:'#c8a870',isle:'#3f6a3a',under:'#2a221c',bad:'#8a5a32'}[rid]||'#2f4a2a';
 let s=`<g stroke="none">${bands(0,0,400,135,...sky)}`;
 if(rid==='under')s+=`<path d="M0 0v18${Array.from({length:14},()=>`l14 ${8+r()*20}l14-${8+r()*20}`).join('')}V0z" fill="#2a221c"/>`;
 else if(rid==='mtns')s+=Array.from({length:5},(_,i)=>`<path d="M${i*90-30} 125l50-${60+r()*40}l50 ${60+r()*40}z" fill="#3a4152"/>`).join('');
 else if(rid==='bad')s+=`<circle cx="330" cy="40" r="20" fill="#ff8a4a" opacity=".8"/><path d="M0 110h50v-24h60v24h170v-16h50v16h70v30H0z" fill="#6b3a22"/>`;
 else if(rid==='woods')s+=Array.from({length:16},(_,i)=>TG(i*26+r()*10,125,1.6+r(),PR.pine('#132a18'))).join('');
 else if(rid==='coast'||rid==='isle')s+=`<rect y="95" width="400" height="40" fill="#1b5d7d"/>`+Array.from({length:7},()=>TG(r()*400,100+r()*28,1,PR.wave(),'a-drift')).join('');
 else s+=`<circle cx="330" cy="36" r="14" fill="#fff0c0" opacity=".85"/>`+TG(110,30,1,PR.cloud(.5));
 s+=Array.from({length:rid==='under'?0:10},()=>`<circle cx="${r()*400}" cy="${r()*40}" r=".8" fill="#fff" opacity=".5"/>`).join('');
 s+=`<path d="M-10 128q100-12 210-4t210 2V170H-10z" fill="${gnd}"/><rect y="138" width="400" height="30" fill="${hx(gnd,'#000000',.35)}"/></g>`;
 s+='<!--LM-->'+TG(200,126,1.55,`<g ${OLs} opacity=".92">${LM[lm]()}</g>`)+'<!--/LM-->';
 s+=Array.from({length:6},()=>{const x=r()<.5?r()*120:280+r()*120;return TG(x,132+r()*12,1,`<g ${OLs}>${(DECO[rid]||DECO.fields)(r)}</g>`)}).join('');
 return s}
for(const L of LOCS){if(L.k!=='zone')continue;const sc=zoneScene(L.id);if(sc)SCN[L.id]=sc}
// kingdom map: each region is a round window onto its own illustrated map
let KMAP2;const mkKMAP=()=>{const r=rngA(42);let s=`<svg viewBox="0 0 400 430" class="wsvg" aria-hidden="true"><g stroke="none">${bands(0,0,400,430,'#1a2a18','#121a10',8)}`;
 s+=Array.from({length:60},()=>{const x=r()*300,y=r()*430;return TG(x,y,.6,r()<.6?PR.tree('#24401f'):PR.tuft('#2f4a22'))}).join('');
 s+=`<path d="M300 0Q280 120 300 200T260 430H400V0z" fill="#0f2a40"/><path d="M300 0Q280 120 300 200T260 430" stroke="#c8a870" stroke-width="5" fill="none" opacity=".7"/>`+Array.from({length:12},()=>TG(300+r()*95,r()*430,1,PR.wave(),'a-drift')).join('')+`</g>`;
 s+=`<path d="M195 215Q120 210 55 205M195 215Q200 140 225 62M195 215Q280 225 345 205M195 215Q170 270 150 305M195 215Q215 320 225 390M195 215Q120 140 62 72M345 205Q350 290 345 355" stroke="#8a7a5a" stroke-width="6" fill="none" opacity=".6"/><path d="M195 215Q120 210 55 205M195 215Q200 140 225 62M195 215Q280 225 345 205M195 215Q170 270 150 305M195 215Q215 320 225 390M195 215Q120 140 62 72M345 205Q350 290 345 355" stroke="#e8d8b0" stroke-width="1.2" fill="none" stroke-dasharray="4 6" opacity=".5"/>`;
 s+=REG.map(g=>{const rr=g.id==='village'?42:46;return`<clipPath id="kc-${g.id}"><circle cx="${g.x}" cy="${g.y}" r="${rr}"/></clipPath><circle cx="${g.x}" cy="${g.y+3}" r="${rr}" fill="#000" opacity=".45"/><g clip-path="url(#kc-${g.id})"><svg x="${g.x-rr*1.34}" y="${g.y-rr}" width="${rr*2.68}" height="${rr*2}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${regionArt(g.id)}</svg></g><circle cx="${g.x}" cy="${g.y}" r="${rr}" fill="none" stroke="#e8d8b0" stroke-width="2.5"/><circle cx="${g.x}" cy="${g.y}" r="${rr-3}" fill="none" stroke="#000" stroke-width="1" opacity=".5"/>`}).join('');
 return s+'</svg>'};KMAP2=mkKMAP();
const regionPic=(id,cls='regart')=>`<svg class="${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${regionArt(id)}</svg>`;
// ---------- colour pass for character and monster sprites ----------
// f: main body, a: accent, s: line colour, k: skin (people)
const SKIN='#e8c4a0';
const SPAL={spoon:{f:'#3a2a44',a:'#c8c8d0',s:'#ece4f4',k:SKIN},acct:{f:'#3f5f9a',a:'#ffd84a',s:'#e8eef8',k:SKIN},bard:{f:'#c84a3a',a:'#ffd84a',s:'#fbe8d8',k:SKIN},plant:{f:'#3f9a45',a:'#e05a8a',s:'#c4f2a8'},bird:{f:'#e0b040',a:'#e07a2a',s:'#fff0c0'},blob:{f:'#5ac84a',a:'#2a6a2a',s:'#d4ffb4'},ghost:{f:'#d8d8f0',a:'#9a9ac8',s:'#ffffff'},sheet:{f:'#eeeef8',a:'#a0a0c0',s:'#ffffff'},golem:{f:'#8a8a94',a:'#5a5a64',s:'#d4d4dc'},goblin:{f:'#6aa04a',a:'#c8a070',s:'#d4f2b4'},paper:{f:'#f2ecd8',a:'#c84a3a',s:'#fffbe8'},imp:{f:'#d84a3a',a:'#ffd84a',s:'#ffc4b4'},dragon:{f:'#3a8a4a',a:'#e0a040',s:'#173d22'},chef:{f:'#f4f4f4',a:'#d84a3a',s:'#ffffff',k:SKIN},goose:{f:'#f2f2ee',a:'#f0a030',s:'#ffffff'},dance:{f:'#c84a8a',a:'#ffd84a',s:'#ffd4f0',k:SKIN},mayor:{f:'#3a3a5a',a:'#ffd84a',s:'#e8e8ff',k:SKIN},gerald:{f:'#4a8ae0',a:'#ffd84a',s:'#e0f0ff',k:SKIN},sister:{f:'#8a5aa0',a:'#e8c0a0',s:'#f0e0ff',k:SKIN},puddle:{f:'#4aa0e0',a:'#2a6aa0',s:'#c4e8ff',k:SKIN},bea:{f:'#e0a040',a:'#6a4a2a',s:'#fff0c4',k:SKIN},lint:{f:'#a4a4b4',a:'#7a7a8a',s:'#e4e4ee'},doug2:{f:'#5a8a5a',a:'#3a5a3a',s:'#e0f0e0',k:SKIN},clerk:{f:'#6aa04a',a:'#c8b070',s:'#d4f2b4'},baron:{f:'#2a2a3a',a:'#c84a3a',s:'#e8e0f0',k:SKIN},timmy:{f:'#e0b040',a:'#4a8ae0',s:'#fff0c4',k:SKIN},morticia:{f:'#3a2a3a',a:'#8ad08a',s:'#e4d4f4',k:'#dcd4e4'},nana:{f:'#c88ab0',a:'#e8c0a0',s:'#ffe0f0',k:SKIN},philo:{f:'#8a7aa0',a:'#ffd84a',s:'#f0e8ff',k:SKIN},
 p_slug:{f:'#c8a040',a:'#8a6a2a',s:'#fff0c4'},p_ham:{f:'#e8a070',a:'#c86a4a',s:'#fff0e0'},p_rat:{f:'#8a8a94',a:'#e8a0a0',s:'#e8e8f0'},p_owl:{f:'#8a6a3a',a:'#ffd84a',s:'#f0e0c4'},p_skel:{f:'#e8e0cc',a:'#a8a090',s:'#ffffff'},p_pig:{f:'#f0a0b0',a:'#d07080',s:'#ffe0e8'},p_gos:{f:'#f2f2ee',a:'#f0a030',s:'#ffffff'},p_mimic:{f:'#8a5a2a',a:'#ffd84a',s:'#f0d4a4'},p_broth:{f:'#c86a2a',a:'#ffd84a',s:'#ffe0b4'},peasant:{f:'#a07a4a',a:'#6a4a2a',s:'#f0e0c4',k:SKIN},mob:{f:'#a07a4a',a:'#ff8a2a',s:'#f0e0c4',k:SKIN},marge:{f:'#c84a6a',a:'#ffd84a',s:'#ffe0e8',k:SKIN},stranger:{f:'#2a2a3a',a:'#ff7ad9',s:'#f0e8ff',k:SKIN},agnes:{f:'#6a8aa0',a:'#c8a070',s:'#e8f0ff',k:SKIN},rat:{f:'#7a6a62',a:'#e8a0a0',s:'#e4dcd4'},moth:{f:'#c8b88a',a:'#8a6a3a',s:'#fff0c4'},skel:{f:'#e8e0cc',a:'#a8a090',s:'#ffffff'},pirate:{f:'#c84a3a',a:'#2a2a2a',s:'#ffe0d4',k:SKIN},fish:{f:'#f09a30',a:'#ffd84a',s:'#fff0c4'},goat:{f:'#f2f2ee',a:'#8a7a6a',s:'#ffffff'},yeti:{f:'#e8eef8',a:'#8ab0d0',s:'#ffffff'},spider:{f:'#3a2a4a',a:'#e04a4a',s:'#d0a8ff'},crab:{f:'#e0503a',a:'#ffd84a',s:'#ffc4a8'},shroom:{f:'#d84a4a',a:'#f2ecd8',s:'#ffe0d4'},knight:{f:'#9aa0aa',a:'#c84a3a',s:'#eef2f8',k:SKIN},tree:{f:'#3f8a3a',a:'#6a4a2a',s:'#c4f2a4'},colossus:{f:'#8a7a6a',a:'#ff5a4f',s:'#3a2e26'},stockpot:{f:'#9aa0aa',a:'#ff8a2a',s:'#33363e'},leviathan:{f:'#2a6a8a',a:'#ffd84a',s:'#123a4e'}};
const SPCC={};
const SPBODY='<path d="M50 38V66M50 46L34 58M50 46L66 56M50 66L38 90M50 66L62 90"/>';
function colorSp(k){if(SPCC[k])return SPCC[k];let raw=SP[k];if(!raw)return'';const p=SPAL[k]||{f:'#cfc3b0',a:'#8a7a6a',s:'#f2e8dc'};let big=0;
 if(raw.includes(SPBODY)){const face=/<circle cx="(4[0-9]|5[0-9])" cy="(2[2-9]|3[0-2])" r="[1-4](\.\d)?"/.test(raw)?'':'<circle cx="46.5" cy="27" r="1.4" fill="#1a0f12"/><circle cx="53.5" cy="27" r="1.4" fill="#1a0f12"/><path d="M46 32q4 2.5 8 0" stroke-width="1.6"/>';
  raw=raw.replace(SPBODY,SPBODY+`<path d="M42 40q8-4 16 0l3 27q-11 3-22 0z" fill="${p.f}"/><path d="M45 67l-5 16M55 67l5 16" stroke-width="5" stroke="${hx(p.f,'#000000',.45)}" class="k-x"/>`+face)}
 const col=raw.replace(/<(circle|ellipse|rect|path|polygon)\b([^>]*?)(\/?)>/g,(m,tag,at,cl)=>{if(/\bfill=|class="k-/.test(at))return m;
  let fill=null;if(tag==='circle'){const r=+((at.match(/\br="([\d.]+)"/)||[])[1]||0);fill=r<=2.6?'#1a0f12':r<=7?p.a:(p.k&&r<=14?p.k:p.f)}
  else if(tag==='ellipse'||tag==='rect'||tag==='polygon')fill=big++?p.a:p.f;
  else{const d=(at.match(/\bd="([^"]*)"/)||[])[1]||'';if(/z\s*$/i.test(d.trim())||/z/i.test(d)){fill=big++===0?p.f:p.f;}}
  return fill?`<${tag} fill="${fill}"${at}${cl}>`:m});
 return SPCC[k]=`<ellipse class="sp-sh" cx="50" cy="96" rx="30" ry="5"/><g class="sp-ol">${col}</g><g class="sp-c" style="color:${p.s}">${col}</g>`}
// hand-painted bosses (already coloured; they still get the outline and shadow)
Object.assign(SP,{
 colossus:`<path d="M22 92l6-26h44l6 26z" fill="#5a4e44"/><path d="M28 92v-6h14v6zM58 92v-6h14v6z" fill="#3a322c"/><path d="M14 30q36-16 72 0l-6 40H20z" fill="#8a7a6a"/><path d="M24 34q26-8 52 0" stroke="#b8a690" stroke-width="2" fill="none"/>${[[30,44,-8],[52,50,6],[40,60,-4],[64,40,10]].map(([x,y,r])=>`<path d="M${x} ${y}h10v12h-10z" fill="#f2ecd8" transform="rotate(${r} ${x+5} ${y+6})"/><path d="M${x+2} ${y+3}h6M${x+2} ${y+6}h6M${x+2} ${y+9}h4" stroke="#8a7a6a" stroke-width="1" transform="rotate(${r} ${x+5} ${y+6})"/>`).join('')}<path d="M14 30q-12 8-12 34" stroke="#8a7a6a" stroke-width="12" fill="none"/><path d="M86 30q12 8 12 34" stroke="#8a7a6a" stroke-width="12" fill="none"/><circle cx="2" cy="70" r="9" fill="#6a5e52"/><circle cx="98" cy="70" r="9" fill="#6a5e52"/><path d="M38 26q12-22 24 0z" fill="#7a6a5a"/><path d="M38 14l4-10l4 7l4-9l4 9l4-7l4 10z" fill="#9a8a76"/><path d="M42 18h6M52 18h6" stroke="#ff5a4f" stroke-width="3" class="a-glow"/><path d="M44 24q6-3 12 0" stroke="#2a201a" stroke-width="2" fill="none"/>`,
 stockpot:`<path d="M22 92l4-8M78 92l-4-8" stroke="#5a5f6a" stroke-width="5"/><path d="M14 36h72l-6 50q-30 8-60 0z" fill="#9aa0aa"/><path d="M14 36h72" stroke="#c8ccd4" stroke-width="5"/><path d="M20 44q2 20 4 38" stroke="#c8ccd4" stroke-width="3" fill="none" opacity=".7"/><path d="M8 44q-8 0-8 8t8 8M92 44q8 0 8 8t-8 8" stroke="#6a707a" stroke-width="5" fill="none"/><path d="M18 34q32-12 64 0q-32 6-64 0z" fill="#e07a2a"/><circle cx="34" cy="31" r="3" fill="#ffb060" class="a-glow"/><circle cx="58" cy="29" r="2.5" fill="#ffb060" class="a-glow"/><path d="M62 30l18-30" stroke="#8a5a2a" stroke-width="4"/><ellipse cx="81" cy="-2" rx="7" ry="5" fill="#a8acb4"/><path d="M38 32l-6-12q-2-4 2-5l3 1" stroke="#e8d8c4" stroke-width="4" fill="none"/><circle cx="34" cy="16" r="3" fill="#2a2a2a"/><path d="M34 56l8 4M66 56l-8 4" stroke="#2a201a" stroke-width="3"/><circle cx="40" cy="62" r="4" fill="#fff"/><circle cx="60" cy="62" r="4" fill="#fff"/><circle cx="41" cy="63" r="2" fill="#2a201a"/><circle cx="59" cy="63" r="2" fill="#2a201a"/><path d="M38 74q12-8 24 0" stroke="#2a201a" stroke-width="3" fill="none"/><g class="a-drift"><path d="M28 20q-4-8 2-14M48 16q-4-8 2-14" stroke="#e8eef8" stroke-width="2.5" fill="none" opacity=".7"/></g>`,
 leviathan:`<path d="M-2 92q20-8 40 0t40 0t26-2" fill="#1b5d7d"/><path d="M6 90q4-30 22-42q18-10 26 4q6 12 20 4q12-8 8-28q-2-12 6-18q10-4 14 6q4 14-2 30q-8 26-30 34q-24 8-40 0q-10 6-24 10z" fill="#2a6a8a"/><path d="M14 84q6-22 16-30q14-6 20 6q8 14 26 6q10-6 10-22" stroke="#4a9ab8" stroke-width="2.5" fill="none"/>${[[22,70],[34,62],[56,70],[70,60]].map(([x,y])=>`<path d="M${x} ${y}q3-4 6 0" stroke="#7ac8e0" stroke-width="1.5" fill="none"/>`).join('')}<path d="M80 22q-6-14 6-20q14 2 14 14l-4 10z" fill="#2a6a8a"/><path d="M78 10l20-2l2 5l-22 3z" fill="#2a8a4a"/><path d="M80 9q8-6 16-2" fill="#3aa060"/><circle cx="90" cy="18" r="3" fill="#ffd84a"/><circle cx="90.5" cy="18" r="1.4" fill="#1a0f12"/><path d="M84 28l10-2" stroke="#1a0f12" stroke-width="2"/><path d="M88 30l2 4l2-4" fill="#fff"/><path d="M60 40l24-14" stroke="#d83a3a" stroke-width="4"/><path d="M84 26l4-3l-1 4z" fill="#2a2a2a"/><path d="M44 46l-6-10l8 4l2-10l4 10l6-6l-2 10" fill="#4a9ab8"/>`,
 dragon:`<path d="M30 90q-10-24 6-40q-8-26 14-34q22-6 28 12l12-3l-6 12q-6 12-20 12q12 22-6 41z" fill="#3a8a4a"/><path d="M44 88q-6-18 4-30q10 14 2 30z" fill="#c8d870"/>${[60,66,72,78].map(y=>`<path d="M44 ${y}q5 2 9 0" stroke="#8aa040" stroke-width="1.5" fill="none" transform="translate(${(y-60)*-.1} 0)"/>`).join('')}<path d="M36 50q-26-26-34-14q12 2 14 12q-12-4-12 4q10 0 18 4z" fill="#2a6a3a"/><path d="M36 50q-16-12-28-12" stroke="#1d4a2a" stroke-width="1.5" fill="none"/><path d="M60 22q4-2 6 2" stroke="#1a0f12" stroke-width="2" fill="none"/><circle cx="64" cy="22" r="3" fill="#ffd84a"/><circle cx="64.5" cy="22" r="1.4" fill="#1a0f12"/><path d="M50 4l4 10M60 2l0 10M70 6l-4 8" stroke="#e0c070" stroke-width="3"/><path d="M80 30l6 4l-5 2" fill="#fff"/><path d="M24 88v6M44 90v4M58 88v6" stroke="#2a6a3a" stroke-width="4"/><path d="M30 90q-14 0-22-8q-4-6 2-8" stroke="#3a8a4a" stroke-width="5" fill="none"/><path d="M6 74l-4-4l6-1z" fill="#e0c070"/><g class="a-drift"><circle cx="92" cy="22" r="3" fill="#8a8a8a" opacity=".5"/><circle cx="98" cy="16" r="4" fill="#8a8a8a" opacity=".35"/></g>`});
SCN.raid=zoneScene('raid','bad','arena');
// ---------- lighting: shared gradients and filters, used by every illustration ----------
const GDEFS=`<svg id="gdefs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<linearGradient id="gShade" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
<radialGradient id="gSpec" cx=".32" cy=".26" r=".35"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gVig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#fff6d0" stop-opacity=".75"/><stop offset=".35" stop-color="#ffd890" stop-opacity=".25"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
<radialGradient id="gWarm"><stop offset="0" stop-color="#ffb050" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
<linearGradient id="gHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#e8d8c8" stop-opacity=".10"/><stop offset="1" stop-color="#e8d8c8" stop-opacity="0"/></linearGradient>
<linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".45" stop-color="#a8b0bc"/><stop offset=".55" stop-color="#cfd5de"/><stop offset="1" stop-color="#5a626e"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#e0a82a"/><stop offset="1" stop-color="#8a5a10"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a32"/><stop offset=".5" stop-color="#b07a48"/><stop offset="1" stop-color="#6a4224"/></linearGradient>
<filter id="fGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .55 -.18"/></filter>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
${Object.entries({normal:['#3a3638','#1e1b1d'],magic:['#2a3a7a','#141a3a'],rare:['#7a6018','#2e2408'],set:['#1d6a36','#0c2a16'],unique:['#8a4a10','#2e1806'],ultra:['#8a1a6a','#2a0820'],raid:['#8a1a14','#2a0606']}).map(([k,[a,b]])=>`<radialGradient id="rb-${k}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}
</defs></svg>`;
(function ensureDefs(){const go=()=>{if(!document.getElementById('gdefs'))document.body.insertAdjacentHTML('afterbegin',GDEFS)};if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
// shading pass: every filled closed shape gets a light-to-shadow overlay for volume
function shadeSvg(str){return str.replace(/<(circle|ellipse|rect|path|polygon)\b([^>]*?)\/>/g,(m,tag,at)=>{const f=(at.match(/\bfill="([^"]*)"/)||[])[1];
 if(!f||f==='none'||f.startsWith('url')||/currentColor/.test(f)||/class="(a-|sp-sh)/.test(at)||/opacity="\.[0-3]/.test(at))return m;
 if(tag==='circle'&&+((at.match(/\br="([\d.]+)"/)||[])[1]||0)<3)return m;if(tag==='path'&&!/z/i.test((at.match(/\bd="([^"]*)"/)||[])[1]||''))return m;
 const keep=at.replace(/\s(fill|stroke|stroke-width|class|style|opacity|stroke-dasharray)="[^"]*"/g,'');return m+`<${tag}${keep} fill="url(#gShade)" stroke="none" class="shd"/>`})}
const _colorSp=colorSp;colorSp=k=>{const c='s:'+k;if(SPCC[c])return SPCC[c];const base=_colorSp(k);
 // shade only the coloured layer (the outline layer stays a flat silhouette)
 const i=base.indexOf('<g class="sp-c"');return SPCC[c]=i<0?base:base.slice(0,i)+shadeSvg(base.slice(i)).replace('<g class="sp-c"','<g class="sp-c" filter="url(#fEmboss)"')};
// richer landmarks everywhere
for(const k in LM){const f=LM[k];LM[k]=()=>shadeSvg(f())}
for(const k in DECO){const f=DECO[k];DECO[k]=r=>shadeSvg(f(r))}
// atmosphere layers for maps and scenes
const ATMO=(w,h,o={})=>`<g stroke="none"><rect width="${w}" height="${h}" fill="url(#gHaze)" pointer-events="none" stroke="none"/>${o.glow?`<circle cx="${o.glow[0]}" cy="${o.glow[1]}" r="${o.glow[2]}" fill="url(#gGlow)" stroke="none"/>`:''}<rect width="${w}" height="${h}" filter="url(#fGrain)" opacity=".5" pointer-events="none" stroke="none"/><rect width="${w}" height="${h}" fill="url(#gVig)" pointer-events="none" stroke="none"/></g>`;
const SUNP={village:[330,70,90],fields:[60,50,80],mtns:[200,20,120],bad:[320,70,110],coast:[380,10,90],isle:[350,30,90]};
for(const k in RMCACHE)delete RMCACHE[k];const _regionArt=regionArt;regionArt=id=>{const c='A:'+id;if(RMCACHE[c])return RMCACHE[c];return RMCACHE[c]=_regionArt(id)+ATMO(400,300,{glow:SUNP[id]})};
const _zoneScene=zoneScene;zoneScene=(id,a,b)=>{const s=_zoneScene(id,a,b);if(!s)return s;const L=LOCS.find(l=>l.id===id),rid=a||(L&&L.reg);return s+ATMO(400,160,{glow:rid==='under'?[200,70,120]:rid==='bad'?[330,40,90]:[330,36,80]})};
for(const L of LOCS){if(L.k!=='zone')continue;const sc=zoneScene(L.id);if(sc)SCN[L.id]=sc}
SCN.raid=zoneScene('raid','bad','arena');
KMAP2=mkKMAP();
// ---------- painted item icons ----------
const IW='#6a4224',IM='url(#gMetal)',IG='url(#gGold)';
const II={
 ladle:g=>`<path d="M36 6L22 28" stroke="${IW}" stroke-width="4.5"/><path d="M36 6L22 28" stroke="#b07a48" stroke-width="1.6"/><path d="M8 28q0 12 11 12t11-12z" fill="${IM}"/><ellipse cx="19" cy="28" rx="11" ry="3" fill="#5a626e"/>`,
 umbrella:g=>`<path d="M6 22Q6 6 24 6t18 16q-4-3-9 0q-4-3-9 0q-4-3-9 0q-4-3-9 0z" fill="${g||'#c83a3a'}"/><path d="M24 6v-2" stroke="${OL}" stroke-width="2"/><path d="M24 22v16q0 4-4 4t-4-4" stroke="#3a2a22" stroke-width="2.4" fill="none"/>`,
 pin:g=>`<rect x="10" y="18" width="28" height="12" rx="6" fill="url(#gWood)" transform="rotate(-30 24 24)"/><path d="M4 34l6-4M38 18l6-4" stroke="${IW}" stroke-width="4" stroke-linecap="round"/>`,
 stapler:g=>`<path d="M6 28l30-10q6 0 6 6l-36 6z" fill="${g||'#c83a3a'}"/><rect x="6" y="31" width="36" height="7" rx="2" fill="${IM}"/>`,
 baguette:g=>`<path d="M8 38q-4-4 0-8l24-24q5-4 9 0t0 9l-24 24q-4 4-9-1z" fill="#d8a050"/>${[0,1,2,3].map(i=>`<path d="M${16+i*6} ${30-i*6}l4-4" stroke="#8a5a20" stroke-width="2"/>`).join('')}`,
 spatula:g=>`<path d="M30 22L8 42" stroke="${IW}" stroke-width="4.5" stroke-linecap="round"/><path d="M26 16l10-10l8 8l-10 10z" fill="${IM}"/><path d="M31 13l5 5M34 10l5 5" stroke="#5a626e"/>${g?`<circle cx="34" cy="14" r="9" fill="${g}" opacity=".25"/>`:''}`,
 cleaver:g=>`<path d="M14 6h22v18H18q-4 0-4-4z" fill="${IM}"/><circle cx="31" cy="11" r="2" fill="#3a3a42"/><path d="M22 24v16" stroke="${IW}" stroke-width="5" stroke-linecap="round"/><path d="M14 6h22" stroke="#fff" stroke-width="1.5" opacity=".6"/>`,
 whisk:g=>`<path d="M24 26v16" stroke="${IW}" stroke-width="4" stroke-linecap="round"/>${[-8,-4,0,4,8].map(x=>`<path d="M24 26q${x*1.4}-10 ${x*.3}-20" stroke="#c8ccd4" stroke-width="1.8" fill="none"/>`).join('')}<path d="M18 8q6-4 12 0" stroke="#c8ccd4" stroke-width="2" fill="none"/>`,
 scepter:g=>`<path d="M24 16v26" stroke="${IG}" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="12" r="7" fill="${g||'#8a4ad0'}"/><circle cx="21" cy="9" r="2" fill="#fff" opacity=".7"/><path d="M17 18h14" stroke="${IG}" stroke-width="3"/>`,
 gavel:g=>`<rect x="10" y="8" width="22" height="11" rx="2" fill="url(#gWood)" transform="rotate(-35 21 13)"/><path d="M24 18l14 18" stroke="${IW}" stroke-width="4" stroke-linecap="round"/><path d="M8 42h18" stroke="#5a3a20" stroke-width="4"/>`,
 quill:g=>`<path d="M10 40q6-24 30-34q-4 16-20 26z" fill="${g||'#f2ecd8'}"/><path d="M10 40l20-26" stroke="#8a7a6a" stroke-width="1.4"/><path d="M8 42l3-4" stroke="${OL}" stroke-width="2.5"/>`,
 pen:g=>`<path d="M10 38l22-26l6 6l-26 22z" fill="${g||'#c83a3a'}"/><path d="M10 38l-3 5l5-3z" fill="#2a2a2a"/><path d="M30 14l6 6" stroke="${IG}" stroke-width="3"/>`,
 fork:g=>`<path d="M24 22v20" stroke="${IM}" stroke-width="4" stroke-linecap="round"/><path d="M16 6v10q0 6 8 6t8-6V6M24 6v14" stroke="#c8ccd4" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 sign:g=>`<path d="M24 20v22" stroke="${IW}" stroke-width="4"/><rect x="8" y="6" width="32" height="16" rx="2" fill="#f2ecd8"/><path d="M13 12h22M13 17h14" stroke="#c83a3a" stroke-width="2.5"/>`,
 knuckle:g=>`<path d="M8 20q0-10 16-10t16 10v8q0 6-16 6T8 28z" fill="${g||'#8a7a6a'}"/>${[13,21,29,37].map(x=>`<circle cx="${x-2}" cy="18" r="4" fill="${IM}"/>`).join('')}<path d="M14 34v8h20v-8" fill="#6a5e52"/>`,
 sword:g=>`<path d="M36 6l4 2l-20 22l-3-3z" fill="${IM}"/><path d="M12 26l10 10" stroke="${IG}" stroke-width="4" stroke-linecap="round"/><path d="M16 32l-8 8" stroke="${IW}" stroke-width="4" stroke-linecap="round"/>`,
 colander:g=>`<path d="M6 26q0-18 18-18t18 18z" fill="${IM}"/>${[[14,20],[20,15],[28,15],[34,20],[24,21],[18,24],[30,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#3a3a42"/>`).join('')}<path d="M2 26h44" stroke="#8a929e" stroke-width="3"/><path d="M2 26q-2 3 2 4M46 26q2 3-2 4" stroke="#8a929e" stroke-width="2" fill="none"/>`,
 cone:g=>`<path d="M24 4l14 32H10z" fill="#ff7a1a"/><path d="M15 24h18M12 30h24" stroke="#f8f8f8" stroke-width="3.5"/><rect x="5" y="36" width="38" height="5" rx="1.5" fill="#e05a10"/>`,
 helm:g=>`<path d="M8 30q0-20 16-20t16 20z" fill="${g==='gold'?IG:IM}"/><path d="M4 30h40" stroke="#6a727e" stroke-width="4" stroke-linecap="round"/><path d="M40 30l6-4" stroke="${IW}" stroke-width="3"/><path d="M14 18q4-4 10-4" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/>`,
 crown:g=>`<path d="M8 36l-2-22l10 9l8-15l8 15l10-9l-2 22z" fill="${IG}"/><circle cx="24" cy="28" r="3.5" fill="${g||'#d83a3a'}"/><circle cx="14" cy="30" r="2.2" fill="#3a8ae0"/><circle cx="34" cy="30" r="2.2" fill="#3ad07a"/><path d="M8 36h32" stroke="#8a5a10" stroke-width="2"/>`,
 visor:g=>`<path d="M6 26q2-12 18-12t18 12z" fill="${g||'#2a8a4a'}"/><path d="M4 26q20 6 40 0q-2 6-20 6T4 26z" fill="#1d6a36"/>`,
 chefhat:g=>`<circle cx="15" cy="16" r="8" fill="#f4f4f4"/><circle cx="24" cy="12" r="9" fill="#f4f4f4"/><circle cx="33" cy="16" r="8" fill="#f4f4f4"/><rect x="12" y="18" width="24" height="18" fill="#f4f4f4"/><path d="M12 30h24" stroke="#c8c8d0" stroke-width="2"/>`,
 foil:g=>`<path d="M24 4l16 32H8z" fill="${IM}"/><path d="M16 22l6-4l4 6l6-3" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/>`,
 robe:g=>`<path d="M16 6l-10 8l5 8l4-3v23h18V19l4 3l5-8l-10-8q-4 6-8 6t-8-6z" fill="${g||'#7a9ac8'}"/><path d="M24 12v30" stroke="#5a7aa8" stroke-width="1.5"/><path d="M16 26h16" stroke="#e8eef8" stroke-width="2.5"/>`,
 cardigan:g=>`<path d="M16 6l-10 8l5 8l4-3v23h18V19l4 3l5-8l-10-8l-8 10z" fill="${g||'#c86a4a'}"/><path d="M24 16v26" stroke="#7a3a2a" stroke-width="1.5"/>${[22,28,34].map(y=>`<circle cx="26.5" cy="${y}" r="1.4" fill="#f2ecd8"/>`).join('')}`,
 mail:g=>`<path d="M16 6l-10 8l5 8l4-3v23h18V19l4 3l5-8l-10-8q-4 5-8 5t-8-5z" fill="${IM}"/>${Array.from({length:12},(_,i)=>`<circle cx="${16+(i%4)*5+(Math.floor(i/4)%2)*2.5}" cy="${22+Math.floor(i/4)*6}" r="2" fill="none" stroke="#6a727e" stroke-width="1"/>`).join('')}`,
 apron:g=>`<path d="M14 14h20v6q6 2 6 10v12H8V30q0-8 6-10z" fill="${g||'#f2ecd8'}"/><path d="M14 14q-2-8 10-8t10 8" stroke="#8a7a6a" stroke-width="2" fill="none"/><rect x="16" y="28" width="16" height="8" rx="1.5" fill="#d8ccb4"/>`,
 plate:g=>`<path d="M14 6l-8 6l4 10l4-2v22h20V20l4 2l4-10l-8-6q-4 6-10 6t-10-6z" fill="${g==='gold'?IG:IM}"/><path d="M24 14v28M14 24q10 4 20 0" stroke="#5a626e" stroke-width="1.5" fill="none"/>`,
 vest:g=>`<path d="M14 6l-4 10v26h12V18zM34 6l4 10v26H26V18z" fill="${g||'#4a3a6a'}"/>${[24,30,36].map(y=>`<circle cx="21" cy="${y}" r="1.4" fill="${IG}"/>`).join('')}`,
 pants:g=>`<path d="M12 6h24l2 36h-10l-4-22l-4 22H10z" fill="${g||'#4a6a9a'}"/><path d="M12 11h24" stroke="${OL}" stroke-width="2"/><rect x="22" y="8" width="4" height="4" fill="${IG}"/>`,
 shield:g=>`<path d="M24 4l16 6v12q0 13-16 22Q8 35 8 22V10z" fill="${g==='wood'?'url(#gWood)':IM}"/><path d="M24 4v40M8 18h32" stroke="${g==='wood'?'#4a2a12':'#6a727e'}" stroke-width="2"/><circle cx="24" cy="18" r="4" fill="${IG}"/>`,
 lid:g=>`<ellipse cx="24" cy="28" rx="19" ry="10" fill="${IM}"/><ellipse cx="24" cy="26" rx="15" ry="7" fill="#c8ccd4"/><rect x="18" y="16" width="12" height="6" rx="2" fill="#3a3a42"/>`,
 book:g=>`<path d="M8 8h26q4 0 4 4v30H12q-4 0-4-4z" fill="${g||'#6a2a4a'}"/><path d="M12 38h26" stroke="#f2ecd8" stroke-width="3"/><path d="M16 14h16v10H16z" fill="none" stroke="${IG}" stroke-width="1.6"/><circle cx="24" cy="19" r="2.5" fill="${IG}"/>`,
 lantern:g=>`<path d="M18 10h12M24 4v6" stroke="${OL}" stroke-width="2"/><path d="M16 12h16l-2 24H18z" fill="#3a3a42"/><rect x="19" y="16" width="10" height="16" fill="#ffd870" class="a-glow"/><path d="M14 36h20v4H14z" fill="#2a2a30"/><circle cx="24" cy="24" r="14" fill="url(#gWarm)"/>`,
 torch:g=>`<path d="M24 22v20" stroke="${IW}" stroke-width="5" stroke-linecap="round"/><path d="M24 24q-10-6-4-16q2 6 4 4q-2-8 4-12q2 10 6 14q2 8-10 10z" fill="#ff8a2a" class="a-flk"/><path d="M24 22q-4-4-1-8q2 3 3 2q1 4-2 6z" fill="#ffe08a"/>`,
 orb:g=>`<circle cx="24" cy="24" r="15" fill="${g||'#5a2a8a'}"/><circle cx="24" cy="24" r="9" fill="#2a0a4a"/><path d="M24 15a9 9 0 0 1 9 9" stroke="#d0a0ff" stroke-width="2" fill="none"/><circle cx="19" cy="18" r="3" fill="#fff" opacity=".6"/>`,
 amulet:g=>`<path d="M10 6q14 22 28 0" stroke="${IG}" stroke-width="2" fill="none"/><path d="M24 24l8 8l-8 10l-8-10z" fill="${g||'#d83a3a'}"/><path d="M24 24l-3 8h6z" fill="#fff" opacity=".5"/>`,
 locket:g=>`<path d="M10 6q14 20 28 0" stroke="${IG}" stroke-width="2" fill="none"/><ellipse cx="24" cy="32" rx="9" ry="10" fill="${IG}"/><path d="M24 26v12M18 32h12" stroke="#8a5a10" stroke-width="1.2"/>`,
 card:g=>`<path d="M10 6q14 16 28 0" stroke="#8a2a2a" stroke-width="2" fill="none"/><rect x="14" y="20" width="20" height="22" rx="2" fill="#f2ecd8"/><path d="M18 26h12M18 31h12M18 36h8" stroke="#3a3a42" stroke-width="1.6"/>`,
 earring:g=>`<path d="M20 8q10-2 10 8q0 6-6 8" stroke="${IG}" stroke-width="2.4" fill="none"/><path d="M24 24v6" stroke="${IG}" stroke-width="2"/><path d="M24 30l5 6l-5 7l-5-7z" fill="${g||'#3ad0c0'}"/>`,
 specs:g=>`<circle cx="14" cy="26" r="8" fill="#a8d0f0" opacity=".55"/><circle cx="34" cy="26" r="8" fill="#a8d0f0" opacity=".55"/><circle cx="14" cy="26" r="8" stroke="${IG}" stroke-width="2.4" fill="none"/><circle cx="34" cy="26" r="8" stroke="${IG}" stroke-width="2.4" fill="none"/><path d="M22 26h4M6 24l-4-4M42 24l4-4" stroke="${IG}" stroke-width="2"/>`,
 ring:g=>`<ellipse cx="24" cy="30" rx="13" ry="11" fill="none" stroke="${IG}" stroke-width="4.5"/><path d="M24 8l7 6l-7 6l-7-6z" fill="${g||'#d83a3a'}"/><path d="M24 8l-3 6h6z" fill="#fff" opacity=".6"/>`,
 onion:g=>`<ellipse cx="24" cy="26" rx="15" ry="13" fill="none" stroke="#d8a050" stroke-width="7"/><ellipse cx="24" cy="26" rx="15" ry="13" fill="none" stroke="#f0c878" stroke-width="2" stroke-dasharray="3 4"/>`,
 pebble:g=>`<path d="M10 32q-4-14 10-18q14-4 18 8q4 14-12 16q-12 2-16-6z" fill="#8a8a92"/><path d="M18 22q4 3 8 1" stroke="#c8c8d0" stroke-width="1.4" fill="none"/>`,
 duck:g=>`<path d="M10 30q0-10 12-10q-4-12 8-12q8 2 6 10l6 2l-6 3q2 3 0 7q-4 8-14 8T10 30z" fill="#ffd84a"/><circle cx="32" cy="14" r="1.6" fill="${OL}"/><path d="M14 30q8 4 16 0" stroke="#e0a820" stroke-width="1.6" fill="none"/>`,
 mug:g=>`<path d="M10 12h22v24q0 6-6 6H16q-6 0-6-6z" fill="${g||'#4a8ae0'}"/><path d="M32 18q8 0 8 7t-8 7" stroke="${g||'#4a8ae0'}" stroke-width="4" fill="none"/><path d="M15 22h12M15 28h8" stroke="#fff" stroke-width="2"/>`,
 hourglass:g=>`<path d="M12 6h24M12 42h24" stroke="url(#gWood)" stroke-width="4"/><path d="M14 8q0 10 10 16q10-6 10-16zM14 40q0-10 10-16q10 6 10 16z" fill="#cfe4ee" opacity=".7"/><path d="M18 40q2-6 6-8q4 2 6 8zM20 12h8l-4 6z" fill="#e0b070"/>`,
 sundial:g=>`<ellipse cx="24" cy="32" rx="18" ry="8" fill="#c8bca0"/><path d="M24 32l10-16v16z" fill="${IG}"/><path d="M10 32h4M38 32h-4M24 38v2" stroke="#6a5a40" stroke-width="1.6"/>`,
 sock:g=>`<path d="M16 6h14v20l8 8q4 6-2 8q-4 2-10-4l-10-10z" fill="${g||'#e05a5a'}"/><path d="M16 10h14M16 14h14" stroke="#fff" stroke-width="2.2"/>`,
 megaphone:g=>`<path d="M8 20h8l18-10v28l-18-10H8z" fill="${g||'#e0503a'}"/><path d="M12 28l2 10h6l-2-10" fill="#3a3a42"/><path d="M38 18q4 6 0 12" stroke="${OL}" stroke-width="2" fill="none"/>`,
 ledger:g=>`<rect x="8" y="8" width="30" height="34" rx="2" fill="${g||'#2a5a3a'}"/><path d="M14 8v34" stroke="#1a3a24" stroke-width="2"/><rect x="18" y="14" width="16" height="6" fill="#f2ecd8"/><path d="M38 12h3M38 20h3M38 28h3" stroke="${IG}" stroke-width="2"/>`,
 bowl:g=>`<path d="M6 20h36q0 18-18 18T6 20z" fill="${g||'#c86a2a'}"/><ellipse cx="24" cy="20" rx="18" ry="4" fill="#ffb060"/><path d="M18 14q2-6 0-10M28 14q2-6 0-10" stroke="#e8eef8" stroke-width="2" fill="none" opacity=".7"/>`,
 tag:g=>`<rect x="6" y="14" width="36" height="22" rx="3" fill="#f2ecd8"/><rect x="6" y="14" width="36" height="8" rx="3" fill="${g||'#d83a3a'}"/><path d="M12 30h20" stroke="#3a3a42" stroke-width="2.4"/>`,
 spoon:g=>`<path d="M30 20L10 42" stroke="${IM}" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="14" rx="7" ry="10" fill="${IM}" transform="rotate(40 34 14)"/>`,
 knick:g=>`<circle cx="24" cy="12" r="6" fill="${IG}"/><path d="M14 42l4-22h12l4 22z" fill="${IG}"/><path d="M18 8h12l-2-5h-8z" fill="#2a2a3a"/><circle cx="24" cy="30" r="3" fill="#ff7ad9"/>`,
 egg:g=>`<ellipse cx="24" cy="26" rx="12" ry="15" fill="#f2ecd8"/><path d="M24 18v8l5 3" stroke="#3a3a42" stroke-width="2" fill="none"/><circle cx="24" cy="26" r="9" fill="none" stroke="#c8bca0" stroke-dasharray="1 3"/>`,
 noose:g=>`<path d="M10 4q14 10 28 0" stroke="#c8a870" stroke-width="2.5" fill="none"/><ellipse cx="24" cy="30" rx="8" ry="10" fill="none" stroke="#c8a870" stroke-width="3.5"/>`,
 talisman:g=>`<path d="M10 6q14 20 28 0" stroke="#8a6a3a" stroke-width="2" fill="none"/><circle cx="24" cy="31" r="10" fill="${g||'#3a6a8a'}"/><path d="M24 24l2 5h5l-4 3l2 5l-5-3l-5 3l2-5l-4-3h5z" fill="${IG}"/>`,
 thimble:g=>`<path d="M14 40l2-24q0-8 8-8t8 8l2 24z" fill="${IM}"/>${[[20,18],[26,18],[18,26],[24,26],[30,26],[20,34],[28,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#5a626e"/>`).join('')}`,
 pin2:g=>`<circle cx="24" cy="24" r="13" fill="${g||'#d83a3a'}"/><circle cx="24" cy="24" r="9" fill="#f2ecd8"/><path d="M18 24h12M24 18v12" stroke="${g||'#d83a3a'}" stroke-width="3"/>`};
const IKEY=[[/ladle|final spoon/i,'ladle'],[/umbrella/i,'umbrella'],[/rolling pin/i,'pin'],[/stapler/i,'stapler'],[/baguette/i,'baguette'],[/spatula/i,'spatula'],[/cleaver/i,'cleaver'],[/whisk/i,'whisk'],[/scepter|pointer/i,'scepter'],[/gavel/i,'gavel'],[/quill/i,'quill'],[/\bpen\b/i,'pen'],[/fork/i,'fork'],[/picket|\bsign\b/i,'sign'],[/knuckle/i,'knuckle'],
 [/colander/i,'colander'],[/cone/i,'cone'],[/tinfoil/i,'foil'],[/crown/i,'crown'],[/visor/i,'visor'],[/chef hat/i,'chefhat'],[/helm|bucket/i,'helm'],
 [/trouser|pants|pantaloon|culotte|lederhosen|corduroy|sweatpant|dungaree/i,'pants'],[/robe/i,'robe'],[/cardigan/i,'cardigan'],[/chainmail onesie|oven-mitt/i,'mail'],[/apron/i,'apron'],[/plate|fridge|fortress/i,'plate'],[/vest|waistcoat/i,'vest'],
 [/trouser|pants|pantaloon|culotte|lederhosen|corduroy|sweatpant|dungaree/i,'pants'],
 [/barn door|tower shield|\bdoor\b/i,'shield:wood'],[/lid/i,'lid'],[/grimoire|tome/i,'book'],[/lantern/i,'lantern'],[/torch/i,'torch'],[/abyss/i,'orb'],[/shield/i,'shield'],
 [/locket/i,'locket'],[/card/i,'card'],[/noose/i,'noose'],[/talisman/i,'talisman'],[/\bpin\b/i,'pin2'],[/amulet|pendant|choker|necklace|bottlecap/i,'amulet'],
 [/spectacle|monocle/i,'specs'],[/earring|stud|hoop|dangle|fishhook/i,'earring'],[/onion/i,'onion'],[/thimble/i,'thimble'],[/ring|signet|band/i,'ring'],
 [/pebble/i,'pebble'],[/duck/i,'duck'],[/mug/i,'mug'],[/hourglass|egg timer|\btimer\b/i,'hourglass'],[/sundial/i,'sundial'],[/sock/i,'sock'],[/megaphone/i,'megaphone'],[/ledger/i,'ledger'],[/bowl/i,'bowl'],[/name tag/i,'tag'],[/spoon/i,'spoon'],[/knickknack/i,'knick'],[/egg/i,'egg']];
const SLOTDEF={weapon:'sword',offhand:'shield',head:'helm',body:'plate',legs:'pants',neck:'amulet',ear:'earring',ring:'ring',ring1:'ring',ring2:'ring',trinket:'pebble'};
const RGEM={normal:'#9aa0aa',magic:'#4a7aff',rare:'#ffd84a',set:'#3ad07a',unique:'#ff9a2a',ultra:'#ff5ad0',raid:'#ff3a2a'};
const ICC={};
function itemIco(it){if(!it)return'';const r=it.r||'normal',key=it.base+'|'+it.name+'|'+it.slot+'|'+r;if(ICC[key])return ICC[key];
 let k=null;for(const[re,v]of IKEY)if(re.test(it.base||'')){k=v;break}if(!k)for(const[re,v]of IKEY)if(re.test(it.name||'')){k=v;break}if(!k)k=SLOTDEF[it.slot]||'pebble';const[name,arg]=k.split(':');
 const tint=arg||((/^(ring|amulet|earring|scepter|crown|talisman|pin2|orb)$/.test(name))?RGEM[r]:null);
 const glow=['unique','ultra','raid','set'].includes(r)?`<circle cx="24" cy="24" r="22" fill="${RGEM[r]}" opacity=".16"/>`:'';
 return ICC[key]=`<svg class="ico pico" viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="10" fill="url(#rb-${r})"/>${glow}<g stroke="${OL}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${shadeSvg(II[name](tint))}</g><rect x="1" y="1" width="46" height="46" rx="10" fill="none" stroke="${RGEM[r]}" stroke-opacity=".55" stroke-width="1.5"/></svg>`}
// ---------- painterly pass: brush texture, organic edges, lit relief, embossed characters ----------
const PDEFS=`<svg id="pdefs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<filter id="fPaint" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="7" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".22 .12" numOctaves="3" seed="3" result="b"/>
 <feDiffuseLighting in="b" surfaceScale=".9" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting>
 <feComposite in="d" in2="l" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="m"/>
 <feComposite in="m" in2="d" operator="in"/></filter>
<filter id="fPaintL" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="11" result="t"/>
 <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".35 .2" numOctaves="2" seed="5" result="b"/>
 <feDiffuseLighting in="b" surfaceScale=".7" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>
 <feComposite in="d" in2="l" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="m"/>
 <feComposite in="m" in2="d" operator="in"/></filter>
<filter id="fEmboss" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="bl"/>
 <feSpecularLighting in="bl" surfaceScale="4" specularConstant=".75" specularExponent="18" lighting-color="#fff6e0" result="sp"><fePointLight x="-60" y="-120" z="140"/></feSpecularLighting>
 <feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
 <feTurbulence type="fractalNoise" baseFrequency=".4 .25" numOctaves="2" seed="9" result="b"/>
 <feDiffuseLighting in="b" surfaceScale=".45" lighting-color="#fff" result="tx"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting>
 <feComposite in="SourceGraphic" in2="tx" operator="arithmetic" k1="1.18" k2="0" k3="0" k4="0" result="tex"/>
 <feComposite in="tex" in2="SourceGraphic" operator="in" result="tex2"/>
 <feComposite in="tex2" in2="spi" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter>
<filter id="fCloud" x="-30%" y="-60%" width="160%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="14" result="d"/><feGaussianBlur in="d" stdDeviation="2.5"/></filter>
<linearGradient id="gRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c8" stop-opacity=".28"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></linearGradient>
</defs></svg>`;
(function(){const go=()=>{if(!document.getElementById('pdefs'))document.body.insertAdjacentHTML('afterbegin',PDEFS)};if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
const still=s=>s.replace(/\sclass="a-[a-z]+"/g,'').replace(/<g class="a-[a-z]+">/g,'<g>');
// ground texture: dense painted detail per region
function groundTex(id,r,W,H,top){const n=id==='woods'?90:id==='under'?70:110,out=[];
 for(let i=0;i<n;i++){const x=r()*W,y=top+r()*(H-top);
  if(id==='coast'&&x>W*.45)out.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q5-2 10 0" stroke="#cfe8f4" stroke-width=".9" fill="none" opacity="${(.15+r()*.3).toFixed(2)}"/>`);
  else if(id==='isle'&&((x-215)**2/150**2+(y-160)**2/110**2>1))out.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q5-2 10 0" stroke="#cfe8f4" stroke-width=".9" fill="none" opacity="${(.15+r()*.3).toFixed(2)}"/>`);
  else if(id==='bad'||id==='mtns'||id==='under'){const s=1+r()*2.5;out.push(`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${s.toFixed(1)}" ry="${(s*.6).toFixed(1)}" fill="${['#00000040','#ffffff18','#00000026'][i%3]}"/>`)}
  else{const c=['#8ac860','#3a6a2a','#a8d878','#2a4a1c','#c8d878'][i%5];out.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(r()*2-1).toFixed(1)}-${(3+r()*4).toFixed(1)}M${(x+2).toFixed(0)} ${y.toFixed(0)}l${(r()*2).toFixed(1)}-${(2+r()*4).toFixed(1)}" stroke="${c}" stroke-width="1" opacity="${(.35+r()*.4).toFixed(2)}"/>`);
   if(r()<.08)out.push(`<circle cx="${x.toFixed(0)}" cy="${(y-3).toFixed(0)}" r="1.3" fill="${['#ffe14a','#ff8ab0','#fff','#a8c8ff'][Math.floor(r()*4)]}"/>`)}}
 return`<g stroke="none">${out.join('').replace(/stroke="none"/g,'')}</g>`.replace(/<path d="M([^"]*)" stroke=/g,'<path d="M$1" style="stroke:var(--x)" stroke=').replace(/ style="stroke:var\(--x\)"/g,'')}
// painted clouds and light shafts
const pCloud=(x,y,s,o=.8,c='#f4eee8')=>`<g filter="url(#fCloud)" opacity="${o}" stroke="none">${TG(x,y,s,`<ellipse cx="0" cy="0" rx="34" ry="10" fill="${c}"/><ellipse cx="-12" cy="-7" rx="15" ry="10" fill="${c}"/><ellipse cx="10" cy="-9" rx="17" ry="12" fill="${c}"/><ellipse cx="0" cy="3" rx="30" ry="5" fill="#000" opacity=".12"/>`)}</g>`;
const rays=(x,y,n,len,spread)=>Array.from({length:n},(_,i)=>{const a=(spread[0]+(spread[1]-spread[0])*i/(n-1))*Math.PI/180,w=.05;const p=[[x,y],[x+Math.cos(a-w)*len,y+Math.sin(a-w)*len],[x+Math.cos(a+w)*len,y+Math.sin(a+w)*len]];return`<path d="M${p.map(q=>q[0].toFixed(0)+' '+q[1].toFixed(0)).join('L')}z" fill="url(#gRay)" stroke="none"/>`}).join('');
const SKYX={village:r=>pCloud(90,40,1,.55,'#e8b0a0')+pCloud(250,25,.8,.45,'#d8a0a8')+rays(330,70,5,260,[110,170]),fields:r=>pCloud(240,32,1.1,.8)+pCloud(140,22,.8,.7)+pCloud(360,45,.7,.6)+rays(60,50,6,280,[10,80]),mtns:r=>pCloud(80,40,1.2,.6,'#c8d0e0')+pCloud(300,60,1,.5,'#c8d0e0'),coast:r=>pCloud(300,30,1,.5,'#c8d8e8'),isle:r=>pCloud(120,30,1,.5,'#e8c8b0')+rays(350,30,5,280,[100,160]),bad:r=>pCloud(100,40,1.2,.35,'#e0a070')+rays(320,70,6,300,[100,175]),woods:r=>'',under:r=>''};
// rebuild region maps with the painterly pass
const RMP={};
regionArt=id=>{if(RMP[id])return RMP[id];const R0=REG.find(q=>q.id===id);if(!R0)return'';const r=rngA(id.length*977+id.charCodeAt(0)*31),pts=R0.locs.map(([i,x,y])=>({i,x,y}));
 const top={under:30,mtns:150,woods:0,coast:0,isle:0}[id]??70;
 let bg=`<g stroke="none">${(TER[id]||TER.fields)(r)}${groundTex(id,rngA(id.length*31+5),400,300,top)}</g>`+rdPaths(pts,ROADC[id]||'#8a7a62');
 const dec=[];for(let n=0;n<(DECON[id]||16)*3&&dec.length<(DECON[id]||16);n++){const x=r()*400,y=(id==='under'?60:id==='mtns'?200:id==='woods'?20:90)+r()*(id==='woods'?290:id==='mtns'?95:200);if(pts.some(p=>Math.abs(p.x-x)<(id==='woods'?34:30)&&y>p.y-62&&y<p.y+22))continue;if(id==='coast'&&x>175)continue;if(id==='isle'&&((x-215)**2/150**2+(y-160)**2/110**2>1))continue;dec.push([x,y])}
 dec.sort((a,b)=>a[1]-b[1]);bg+=dec.map(([x,y])=>TG(x,y,id==='woods'?1+r()*.5:.9+r()*.3,`<g ${OLs}>${(DECO[id]||DECO.fields)(r)}</g>`)).join('');
 let s=`<g filter="url(#fPaint)">${still(bg)}</g>${(SKYX[id]||(()=>''))(r)}`;
 s+=pts.slice().sort((a,b)=>a.y-b.y).map(p=>TG(p.x,p.y-15,LMS,`<ellipse cx="0" cy="2" rx="30" ry="5" fill="#000" opacity=".3" stroke="none"/><g ${OLs} filter="url(#fPaintL)">${LM[p.i]?LM[p.i]():''}</g>`)).join('');
 return RMP[id]=s+ATMO(400,300,{glow:SUNP[id]})};
const _zs2=_zoneScene;zoneScene=(id,a,b)=>{let s=_zs2(id,a,b);if(!s)return s;const L=LOCS.find(l=>l.id===id),rid=a||(L&&L.reg);
 // background (everything before the landmark) gets the paint filter; landmark a lighter one
 const k=s.indexOf('<!--LM-->'),e=s.indexOf('<!--/LM-->');if(k>0&&e>k){s=`<g filter="url(#fPaint)">${still(s.slice(0,k))}${groundTex(rid,rngA(id.length*7),400,160,128)}</g>${(SKYX[rid]||(()=>''))(rngA(3)).replace(/<path d="M[^"]*z" fill="url\(#gRay\)" stroke="none"\/>/g,'').replace(/translate\((\d+) (\d+)\)/g,(m,x,y)=>`translate(${x} ${Math.round(y*.6)})`)}<g filter="url(#fPaintL)">${s.slice(k+9,e)}</g>${s.slice(e+10)}`}
 return s+ATMO(400,160,{glow:rid==='under'?[200,70,120]:rid==='bad'?[330,40,90]:[330,36,80]})};
for(const L of LOCS){if(L.k!=='zone')continue;const sc=zoneScene(L.id);if(sc)SCN[L.id]=sc}
SCN.raid=zoneScene('raid','bad','arena');
KMAP2=mkKMAP();
// ---------- endgame and roster views ----------
function abyssCard(){const lock=S.lv<ABYLV&&!isMod,best=S.abyssBest||0,top=isMod?best+25:best+1;
 return`<div class="card pad abyss"><div class="ph" style="margin:0 0 6px"><div><h2>The Abyss</h2><span class="soft">Endless. Every tier hits harder, and every few tiers adds another curse.</span></div><span class="pill">${ic('gem')}Best: tier ${best}</span></div>
 ${lock?`<span class="lock">${ic('lock')}Opens at level ${ABYLV}</span>`:`<p style="margin:6px 0">Tier 1 monsters are about level 16 and get 2 levels tougher every tier. Each run rolls random curses: ${Object.values(CURSE).map(c=>c[0]).join(', ')}. Bosses drop more loot the deeper you go, plus Abyss Sigils for crafting.</p>
 <div class="drow"><select aria-label="Abyss tier">${rep(top,i=>`<option value="${i+1}" ${i+1===Math.min(top,best+1)?'selected':''}>Tier ${i+1}${i+1<=best?' · cleared':''}</option>`)}</select><button class="btn pri" data-a="abyss">Descend</button></div><div class="actbar drun">${dunRunBtns('abyss','sel')}</div>`}</div>`}
function abyShopH(){return`<div class="card pad" style="margin-bottom:12px"><b>Gerold, Gerald's cousin from the Abyss</b><p class="soft" style="margin:4px 0 0">"Sigils only. I don't take buttons. Buttons are for shirts." You have ${S.sig||0} Abyss Sigils.</p></div>
 <div class="list">${[['leg','Legendary Cache',40,'One random Legendary, including dungeon Legendaries.'],['set','Set Cache',25,'One random Set piece, including the Deep Pantry set.']].map(([k,n,c,d])=>`<div class="it"><div class="ith"><div class="itb">${ico(k==='leg'?'trinket':'body')}<span><b class="${k==='leg'?'r-unique':'r-set'}">${n}</b><span class="soft">${d}</span></span></div><button class="btn sm pri" data-a="cache" data-v="${k}" ${(S.sig||0)<c&&!isMod?'disabled':''}>${ic('gem')}${c}</button></div></div>`).join('')}</div>
 <p class="soft" style="margin-top:14px">Crafting happens in your Bag: open any item to reroll its properties (5 sigils), upgrade its rarity (10), or make it Ancient for +30% to everything (25).</p>`}
function stashH(fl){const g=ROS.stash.slice().sort((a,b)=>RORD[a.r]-RORD[b.r]||b.ilvl-a.ilvl);
 return`<div class="ph"><h1>Bag</h1><span class="soft">Shared stash · ${ROS.stash.length} / ${stashMax()}</span></div><div class="tools"><div class="chipsrow">${fl.map(([k,n])=>`<button data-a="tab" data-v="bagF:${k}" aria-pressed="${k==='stash'}">${n}</button>`).join('')}</div></div>
 <p class="soft" style="margin:-4px 0 12px">Every one of your characters can use the shared stash. Move gear here from one hero and take it out with another.</p>
 ${g.length?`<div class="list">${g.map(it=>itemRow(it,{quick:`<button class="btn sm pri" data-a="take" data-v="${it.id}">Take</button>`})).join('')}</div>`:'<div class="card empty">The stash is empty. Open an item in your bag and choose Move to stash.</div>'}`}
function charsH(){const cs=Object.values(ROS.chars);
 return`<div class="ph"><h1>Characters</h1><button class="btn pri" data-a="newchar">New character</button></div><div class="people">${cs.map(c=>{const y=c.story||{mq:{ch:0}},me=c.cid===S.cid;
  return`<div class="card pad person ${me?'cur':''}"><div class="qg">${spr(c.cls,64)}<div><b class="hand" style="font-size:19px">${esc(c.name)}</b><div class="soft">Level ${c.lv} ${(CLS[c.cls]||{}).n||''}</div></div></div>
  <div class="soft" style="margin-top:8px">Day ${c.day} · story chapter ${Math.min(y.mq.ch+1,CH.length)}${y.mq.ch>=CH.length?' (finished)':''} · Abyss best ${c.abyssBest||0}</div>
  <div class="actbar">${me?'<span class="tag hot">Playing now</span>':`<button class="btn pri sm" data-a="play" data-v="${c.cid}">Play</button><button class="btn sm danger" data-a="delchar" data-v="${c.cid}">${pendingDel===c.cid?'Tap again to delete':'Delete'}</button>`}${me&&cs.length>1?`<button class="btn sm danger" data-a="reset">${S.confirmReset?'Tap again: delete '+esc(S.name)+' forever':'Delete this character'}</button>`:''}</div></div>`}).join('')}</div>
 <p class="soft" style="margin-top:14px">Each character has their own level, gear, story and bag. The shared stash (in the Bag) is shared by all of them.</p>`}
function bountyH(){const B=bounties();return`<p class="soft" style="margin:-4px 0 12px">Three new bounties every real-world day. Finished bounties you forget to claim are paid out automatically the next day. Rewards include Abyss Sigils for crafting.</p><div class="list">${B.list.map((b,i)=>{const[a,n]=prog(b,b.start),rd=a>=n;
 return`<div class="card pad qcard"><div class="row" style="display:flex;justify-content:space-between;gap:8px"><b>${oText(b)}</b><span class="tag">${b.claimed?'Claimed':rd?'Ready':`${Math.max(0,a)}/${n}`}</span></div>${meter(Math.max(0,a),n,'xp')}<div class="soft" style="margin-top:6px">Reward: ${b.r.sig} Abyss Sigils, ${b.r.btn} buttons${b.r.rare?', a Rare item':''}</div>${!b.claimed&&rd?`<div class="actbar"><button class="btn pri" data-a="bclaim" data-v="${i}">Claim</button></div>`:''}</div>`}).join('')||'<div class="card empty">No bounties today.</div>'}</div>`}

// ---------- auto battle ----------
let autoOn=false,autoT=0;
function autoPick(){const f=S.fight,d=D();
 if(S.hp<d.hp*.35&&!cur('nopot')&&!f.pvp&&!hc('nopot'))for(const k of['stew','soup'])if(S.cons[k])return k;
 const acts=SK[S.cls].filter(s=>s.t==='a'&&rk(s.id)&&S.mp>=mpc(s)),E=s=>s.e(er(rk(s.id)));
 const buf=acts.find(s=>(E(s).shield&&!f.shield)||(E(s).absorb&&!f.absorb));if(buf&&S.hp<d.hp*.75)return buf.id;
 const base=CLS[S.cls].kind==='spell'?(3+Math.max(d.st.weird,d.st.sass)*.6+S.lv)*d.sp:(d.dmin+d.dmax)/2,val=s=>{const e=E(s);return(e.hit||0)*(e.crit?1+(d.crit<100?1:0):1)};
 const dot=acts.find(s=>E(s).dot&&!f.dot);if(dot&&f.hp>base*2.5)return dot.id;
 const st=acts.find(s=>(E(s).stun||E(s).stunCh)&&!f.stun);if(st&&(f.boss||f.zboss||f.dboss||f.hp>base*2.2)&&f.hp>f.max*.4&&!(E(st).stunCh&&bossy(f)))return st.id;
 const hits=acts.filter(s=>E(s).hit>=1).sort((a,b)=>val(b)-val(a));if(hits.length&&base*val(hits[0])>=f.hp&&f.hp<=base)return'atk';return hits.length?hits[0].id:'atk'}
function autoSched(){clearTimeout(autoT);if((autoOn||RUN)&&S&&S.view==='fight'&&S.fight&&!S.fight.over&&S.hp>0)autoT=setTimeout(()=>{if((autoOn||RUN)&&S.view==='fight'&&S.fight&&!S.fight.over){act(autoPick());render()}},RUN?330:650)}
// ---------- help ----------
function helpH(){const ch=`<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true">${IC.chev}</svg>`,sec=(t,b,o)=>`<details class="acc" ${o?'open':''}><summary>${t} ${ch}</summary><div class="help">${b}</div></details>`;
 return`<div class="ph"><h1>Help and guide</h1><span class="soft">Everything you need to know, minus the goose stuff.</span></div>
 ${sec('Getting started',`<p>You are an adventurer in the Shire. Pick a zone on the <b>Map</b> to go on an adventure: most are fights, some are little story events with a choice. Adventures are unlimited ${ic('bolt')}, so explore as much as you like.</p><p>When you're hurt, open the <b>⋯</b> menu and <b>Sleep</b>. Sleeping starts a new day: full HP and MP, new shop stock, new bounties and daily bosses reset.</p><p>Follow the <b>Story</b> tab for the main quest. It walks you through every zone, the first boss and all three dungeons.</p>`,1)}
 ${sec('Classes',`<table class="dt">${Object.values(CLS).map(c=>`<tr><td><b>${c.n}</b><div class="soft">${c.d}</div></td><td>${STATS[c.st]}</td></tr>`).join('')}</table><p class="soft">The right column is each class's main stat. Skills of melee classes use your weapon; spell classes never miss; verbal classes scale with Sass.</p>`)}
 ${sec('Stats and levels',`<p>Each level gives <b>5 stat points</b> and <b>1 skill point</b>. Skills go up to rank ${MAXRK}; ranks past 5 still help, just a bit less each time. There is no level cap, but every level takes more XP than the last. Spend them on the Hero and Skills tabs. A red badge means you have points waiting.</p><table class="dt">${Object.keys(STATS).map(k=>`<tr><td><b>${STATS[k]}</b></td><td style="text-align:left;font-weight:600">${STD[k]}</td></tr>`).join('')}</table><p>Made a mess of your build? Gerald sells <b>Forgetting Broth</b>, which refunds every point.</p>`)}
 ${sec('Combat',`<ul><li><b>Attack</b> hits with your weapon. <b>Skills</b> cost MP and are usually stronger.</li><li><b>Hit chance</b> depends on Sass and on the monster's level compared to yours. Spells never miss.</li><li><b>Crits</b> deal double damage. Sass and some gear raise crit chance.</li><li><b>Dodge</b> makes a monster's attack miss completely.</li><li><b>Armor</b> blocks a share of every hit. The Hero tab shows the exact percentage.</li><li><b>Statuses:</b> stunned monsters skip turns; cursed ones take damage every round and hit softer; shields halve or absorb damage.</li><li><b>Auto ×5, ×10, Until stopped</b> (after a zone fight or event) keeps adventuring in that zone by itself: it fights, picks event choices at random, and drinks potions between fights. It stops when you run out of adventures, get low on HP with no potions, or tap Stop.</li><li><b>Auto</b> fights for you: it picks your best skill, uses buffs, and drinks a potion below 35% HP. Tap it again to stop.</li><li><b>Champions</b> (blue names) are tougher monsters that drop better loot. Bosses have gold names.</li><li>If you lose, you wake up Beaten Up and lose 10% of your buttons. Drink something or sleep.</li></ul>
 <p><b>Monster powers</b></p><table class="dt">${Object.keys(AFN).map(k=>`<tr><td>${AFN[k]}</td><td style="text-align:left;font-weight:600">It ${AFD[k]}.</td></tr>`).join('')}</table>`)}
 ${sec('Gear and rarities',`<p>Ten slots: weapon, off-hand, hat, body, pants, necklace, earrings, two rings and a trinket. Weapons set your damage range; hats and body armor give armor. Better bases drop from higher-level monsters.</p><table class="dt">${[['normal','No properties. Fine for selling.'],['magic','1 to 2 random properties.'],['rare','3 to 5 random properties and a random name.'],['set','Fixed properties. Wear several pieces of the same set for bonuses.'],['unique','Fixed, powerful properties. Rare drops, especially from bosses.'],['ultra','About 1 in 600 fights: the Suspiciously Well-Dressed Stranger. Spend Mr. Knickknacks at the Emporium.']].map(([r,d])=>`<tr><td><b class="r-${r}">${RL[r]}</b></td><td style="text-align:left;font-weight:600">${d}</td></tr>`).join('')}</table>
 <p><b>Magic find</b> raises the chance of rarer drops. <b>Ancient</b> items (made with sigils) have 30% better numbers. Tap any item to see its stats. A green ▲ means it would raise your Gear Power; Hero › Gear has exact comparisons and Auto-equip.</p>`)}
 ${sec('Item properties',`<table class="dt">${Object.keys(ML).map(k=>`<tr><td>+X${ML[k]}</td></tr>`).join('')}</table>`)}
 ${sec('Sets',Object.values(SETS).map(s=>`<p><b class="r-set">${s.n}</b><br><span class="soft">${s.items.map(i=>i.name).join(' · ')}</span><br>${Object.entries(s.bon).map(([n,b])=>`${n} pieces: ${Object.entries(b).map(([k,v])=>fm(k,v)).join(', ')}`).join('<br>')}</p>`).join(''))}
 ${sec('Dungeons',`<p>Each dungeon is five rooms of elite monsters with random powers, then a boss that enrages at half health. HP does not refill between rooms, so bring stew. </p><table class="dt">${DUN.map(g=>`<tr><td><b>${g.n}</b><div class="soft">Boss: ${g.b[0]}</div></td><td>Level ${g.lv}+</td></tr>`).join('')}</table><p>Clear a difficulty to open the next one: ${DIFF.map(d=>`<b>${d.n}</b> (+${d.lv} monster levels)`).join(', ')}. Higher difficulties give more XP, buttons and rarer drops. Each boss has two Legendaries you can only get there.</p>`)}
 ${sec('The Abyss (endless)',`<p>Opens at level ${ABYLV}. The Abyss is an endless ladder of tiers. Clear a tier to unlock the next one. Monsters get 2 levels tougher every tier and each run rolls random curses; one more curse joins every 4 tiers.</p><table class="dt">${Object.values(CURSE).map(c=>`<tr><td><b>${c[0]}</b></td><td style="text-align:left;font-weight:600">${c[1]}</td></tr>`).join('')}</table><p>Abyss bosses drop more items the deeper you go, and always drop <b>Abyss Sigils</b>.</p>`)}
 ${sec('Sigils and crafting',`<p>Earn Abyss Sigils ${ic('gem')} from Abyss bosses and bounties. Spend them in your bag (open an item) or at Gerold in the Abyssal shop.</p><table class="dt">${Object.values(CRAFT).map(c=>`<tr><td><b>${c[1]}</b></td><td>${c[0]} sigils</td></tr>`).join('')}<tr><td><b>Legendary Cache</b></td><td>40 sigils</td></tr><tr><td><b>Set Cache</b></td><td>25 sigils</td></tr></table><p class="soft">Reroll works on Magic and Rare items. Upgrade turns Common into Magic, or Magic into Rare. Any item can become Ancient once.</p>`)}
 ${sec('Story, quests and bounties',`<p>The <b>Main quest</b> has ${CH.length} chapters. Talk to the character named on the card, do what they ask, then talk to them again to turn it in.</p><p><b>Side quests</b> come from the characters on the People tab. More unlock as you level up. Some ask you to collect items that drop from specific monsters.</p><p><b>Bounties</b> are three daily goals that pay Abyss Sigils. Sleep for new ones.</p>`)}
 ${sec('Pets',`<p>Pets fight beside you: they act every round after you do, and give a passive bonus while they follow you. They level up from your fights (up to level ${PMAX}), getting stronger as they go. Adopt them from Morticia in <b>Hero → Pets</b>; your first one is free. You can rename them and swap which one follows you.</p><table class="dt">${Object.values(PETS).map(P=>`<tr><td><b>${P.n}</b><div class="soft">${P.role}${P.rare?' · rare drop':''}</div></td><td style="text-align:left;font-weight:600">${P.act}</td></tr>`).join('')}</table>`)}
 ${sec('Arena (PvP)',`<p>Open <b>Map → Arena</b>. You fight the ghost of another player's character: their real HP, damage, crit, dodge, armor, best skill and pet, played by the game. Each fight costs 1 adventure, uses full HP and MP, allows no potions, and never touches your real health. Wins earn buttons (and a sigil past level ${ABYLV}) and raise your rating; losses lower it.</p><p>Ranks: ${RANKS.map(r=>`${r[1]} (${r[0]}+)`).join(', ')}.</p><p><b>How other players show up:</b> fighters on the live board appear automatically for anyone signed in to Claude. Anyone can also tap <b>Share my fighter</b> to get a code and paste it in a chat; whoever taps <b>Add a friend's code</b> and pastes it can fight that ghost. Codes are a snapshot, so share a new one after you level up. Arena bots are always there too.</p>`)}
 ${sec('Level cap and ascension',`<p>The level cap is ${LVCAP}. At ${LVCAP} you can <b>ascend</b> (⋯ → Ascension): your level, stats, skills, buttons, story and dungeon progress reset, you can pick a new class, and your gear goes to the shared stash. Pets, sigils, arena rating, Accolades, perks and permanent skills stay.</p><p><b>Accolades</b>: 20 per ascension, plus a speed bonus for finishing in fewer days, plus up to 10 for story chapters, plus a bonus for every handicap you took.</p><table class="dt">${Object.values(HC).map(h=>`<tr><td><b>${h[0]}</b> +${h[2]}</td><td style="text-align:left;font-weight:600">${h[1]}</td></tr>`).join('')}</table><p>Every ascension also adds a permanent <b>Echo</b>: +1 to all stats, +2% damage and +2% max HP, stacking up to 25 ascensions.</p><p>Spend Accolades on permanent perks (${Object.values(PERKS).map(p=>p[0]).join(', ')}) or on making a passive skill from any class you've played permanent.</p>`)}
 ${sec('Characters and the shared stash',`<p>Open <b>⋯ → Characters</b> to make more heroes or switch between them. Each has their own level, gear, bag and story.</p><p>The <b>Shared stash</b> (in the Bag) is shared by all your characters: move gear in with one hero and take it out with another.</p><p class="soft">Progress is saved in this browser on this device.</p>`)}
 ${sec('The world map and the village',`<p>The <b>Map</b> is one big map of the Shire. Tap a place to go there. Each zone has <b>interior areas</b> with their own monster levels and perks (more Champions, better loot, more buttons). Some areas need a higher level.</p><p><b>Pumpernickel Village</b> is the hub: Gerald's shop, the Flea Market, Grizelda's Gem Grinder and Dennis's Grim Forge are in the Market Square. The Town Hall has the Mayor (main quest), the Bounty Board, side jobs and the Hall of Fame.</p>`)}
 ${sec('The Campground',`<p>Rest at the Campground and build a better home: Leaky Tent, Mushroom Hut, Cozy Shack, Haunted Manor. Better homes give more adventures every day and a <b>Well Rested</b> bonus to XP (and magic find for the best ones) for the whole day after you sleep.</p><p>You can also cook 3 soups into a Hearty Stew there.</p>`)}
 ${sec('Gems and sockets',`<p>Gear can have up to 3 <b>sockets</b>. Monsters drop gems in five sizes: Chipped, Flawed, normal, Flawless and Perfect. Each gem gives a different bonus in a weapon, in armor, or in a trinket.</p><p>At <b>Grizelda's Gem Grinder</b> you can socket gems, combine 3 into a bigger one, drill new sockets, or pop gems back out (buttons with a 25% shatter chance, or 2 Abyss Sigils to keep them safe). Six hidden <b>Gem Rites</b> unlock when one item holds the right gems.</p>`)}
 ${sec('Enhancing gear',`<p>At <b>Dennis's Grim Forge</b> you can enhance gear from +1 to +10. Each level adds 10% base damage or armor and 4% to its properties. It costs Grim Scrap (from salvaging gear) and buttons.</p><p>+1 to +3 always work. After that the odds drop, and when trying for +7 or higher, a failure knocks the item down a level unless you pay 1 Abyss Sigil for an Anvil Blessing.</p>`)}
 ${sec('The Flea Market',`<p>In the online Shire you can list items and gems for sale to every other player, and buy theirs. You get the buttons the next time you open the market. Unsold listings can be taken back.</p>`)}
 ${sec('Tips',`<ul><li>Sell Common and Magic items in bulk from the Bag to fund potions.</li><li>Champions and bosses roll much better loot. So does magic find.</li><li>If a dungeon boss keeps winning, level up, buy stew, or try Normal difficulty first.</li><li>Abyss curses change every run. Retrying a tier gives you new ones.</li><li>Never hug the Lint Golem.</li></ul>`)}`}
const FL={'The Ladle of Destiny':'It chose you. It regrets nothing. Yet.','Whisk of Whispers':'It whispers recipes. Some of them are threats.','Spoon of Infinite Regret':'Every bite tastes like a missed opportunity.','Megaphone of Grievance':'For when your complaints need to reach the next county.','The Cardigan of Unbearable Coziness':'So cozy the last owner never woke up. It still smells like him.',"Grumblesnatch's Crown":'Still sticky. You hope it\'s butter.','The Unpaired Scepter':'Its other half is out there. Somewhere. In a dryer.','Crown of Lost Socks':'Smells like 1987.','Ledger of Eternal Debt':'You owe it money. You will always owe it money.','Pinstripe Phylactery':'The Lich kept his soul in the inside pocket.','The Ladle Eternal':'Serves soup and justice in equal portions.','Bowl of Infinite Soup':'It is never empty. It is never warm.','Rusty Ladle':'Mostly rust. Some ladle. Bit of someone.','War Baguette':'Stale enough to be legally a weapon. Has three notches carved in it.','Office Stapler':'It is red. It is yours. Nobody touches it.','Traffic Cone':'Technically stolen.','Colander':'Keeps out arrows, lets in pasta water.','Rubber Duck':'Squeaks when it smells blood. It squeaks a lot.',"Gerald's Name Tag":'HELLO MY NAME IS: Gerald. It is always Gerald.','Mismatched Sock':'Left foot. Or right. Nobody knows anymore.'};
// ---------- interface ----------
const IC={map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',hero:'<circle cx="12" cy="7" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/>',skills:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',shop:'<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9M3 9h18M10 20v-6h4v6"/>',sleep:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
 mod:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
 coin:'<circle cx="12" cy="12" r="8"/><circle cx="10" cy="10" r=".8"/><circle cx="14" cy="10" r=".8"/><circle cx="10" cy="14" r=".8"/><circle cx="14" cy="14" r=".8"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',story:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-4 3.5-6 6.5-6s5.7 2 6.5 6"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14c3 0 5 1.8 5.5 5"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 21l-3-12M12 21l3-12"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'};
const ic=(k,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${IC[k]}</svg>`;
const spr=(k,n=160)=>`<svg class="sp" viewBox="-5 -8 110 110" width="${n}" height="${n}" aria-hidden="true">${typeof colorSp==='function'?colorSp(k):SP[k]}</svg>`;
const meter=(v,m,c='')=>`<div class="meter ${c}"><i style="width:${Math.max(0,Math.min(100,v/m*100))}%"></i></div>`;
let menuOpen=false,openItem=null,pickCls='spoon',toastT=0,ROS={active:null,chars:{},stash:[]},creating=false,pendingDel=null;
const uid=()=>Math.random().toString(36).slice(2,10),stashMax=()=>isMod?500:120;
function migrate(s){if(!s.gemMig){s.gemMig=1;for(const it of [...(s.bag||[]),...Object.values(s.eq||{})])if(it&&it.slot&&it.sock==null){it.sock=sockRoll(it.r);it.gems=[]}}s.clears=s.clears||{};s.mod=s.mod||{};s.log=[];s.sig=s.sig||0;ascInit(s);s.pets=s.pets||[];if(!s.story)s.story={mq:{ch:0,stage:'intro'},sq:{},cnt:{},qi:{},note:{}};if(s.view==='talk'&&!s.talk)s.view='map';migrate2(s);return s}
const rosKey=()=>window.SUPA&&window.SUPA.uid?'smp-roster-'+window.SUPA.uid:'smp-roster';
function loadRos(){try{const r=localStorage.getItem(rosKey())||(window.SUPA?localStorage.getItem('smp-roster'):null);if(r)ROS=JSON.parse(r);else{const d=localStorage.getItem('smp-save2');if(d){const s=JSON.parse(d);if(s.ver===VER){s.cid=s.cid||uid();ROS.chars[s.cid]=s;ROS.active=s.cid}}}}catch(e){}
 ROS.chars=ROS.chars||{};ROS.stash=ROS.stash||[];ROS.pid=ROS.pid||uid();ROS.chat=Array.isArray(ROS.chat)?ROS.chat.filter(e=>e&&e.k&&e.x).slice(-60):[];ROS.imp=ROS.imp||{};S=ROS.active&&ROS.chars[ROS.active]||null;if(S){migrate(S);clamp()}}
let lastJ='',bootT=0;
function saveRos(){if(S&&!creating){S.cid=S.cid||uid();ROS.chars[S.cid]=S;ROS.active=S.cid}let j='';try{const{savedAt,...rest}=ROS;j=JSON.stringify(rest)}catch(e){}if(j&&j!==lastJ){if(lastJ)ROS.savedAt=Date.now();lastJ=j;cloudPush()}try{localStorage.setItem(rosKey(),JSON.stringify(ROS))}catch(e){}}
function toast(h){const t=document.getElementById('toast');t.innerHTML=h;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),Math.min(8000,2800+h.replace(/<[^>]+>/g,'').length*25));if(!t.dataset.b){t.dataset.b=1;t.addEventListener('click',()=>{t.classList.remove('show');clearTimeout(toastT)})}}
const zoneName=z=>(ZN.find(x=>x.id===z)||{}).n||'';
const sceneOf=z=>scene(z==='queue'?'tax':z==='dun'?'dungeon':z);
function sumLine(it){const p=[];if(it.slot==='weapon')p.push(`${it.min}–${it.max} dmg`);if(it.armor)p.push(`${it.armor} armor`);const n=Object.keys(it.mods).length;if(n)p.push(`${n} propert${n>1?'ies':'y'}`);if(it.sock)p.push(`${(it.gems||[]).length}/${it.sock} sockets`);return`${RL[it.r]} ${SLOTN[it.slot].toLowerCase()} · ${p.join(' · ')}`}
function cmp(it){const e=S.eq[slotFor(it)];if(!e)return'<span class="cmp up">Empty slot</span>';const o=[];
 if(it.slot==='weapon'){const d=(it.min+it.max-e.min-e.max)/2;if(d)o.push(`<span class="cmp ${d>0?'up':'down'}">${d>0?'▲':'▼'} ${Math.abs(d)} avg damage</span>`)}
 const a=(it.armor||0)-(e.armor||0);if(a&&it.slot!=='weapon')o.push(`<span class="cmp ${a>0?'up':'down'}">${a>0?'▲':'▼'} ${Math.abs(a)} armor</span>`);
 return`<span class="soft">Replaces ${nm(e)}</span> ${o.join(' ')}`}
function itemRow(it,acts,ctx=''){const op=openItem===it.id;return`<div class="it ${op?'open':''}"><div class="ith"><button class="itb" data-a="exp" data-v="${it.id}" aria-expanded="${op}">${itemIco(it)}<span><b class="r-${it.r} ${it.enh>=7?'eglow':''}">${enm(it)}</b><span class="soft">${sumLine(it)}</span></span></button>${acts.quick||''}<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true">${IC.chev}</svg></div>
 ${op?`<div class="itd"><div class="props">${it.slot==='weapon'?`<span>Damage ${it.min}–${it.max}</span>`:''}${it.armor?`<span>Armor ${it.armor}</span>`:''}${Object.entries(it.mods).map(([k,v])=>`<span class="r-magic">${fm(k,v)}</span>`).join('')}</div>${sockLine(it)}
 ${FL[it.name]||MFL[it.name]?`<div class="soft" style="font-style:italic">${FL[it.name]||MFL[it.name]}</div>`:''}${it.set?setPanel(it):''}<div class="soft">Item level ${it.ilvl}${it.req>1?` · <span class="${canEq(it)?'':'dmg'}">requires level ${it.req}</span>`:''}</div>${ctx}<div class="wrapb">${acts.more||''}</div></div>`:''}</div>`}

function topH(z){if(!S||z)return`<div class="topin"><span class="brand">Shire of Minor Peril</span></div>`;const d=D(),c=CLS[S.cls];
 return`<div class="topin"><span class="brand">Shire of Minor Peril</span>
 <div class="who"><div class="ava">${heroSpr(S.cls,40,S.eq,true)}</div><div><b>${esc(S.name)}</b><span class="soft">Lv ${S.lv}<span class="cl"> ${c.n}</span></span></div></div>
 <div class="bars"><div class="bar"><div class="row"><span>HP</span><span>${S.hp}/${d.hp}</span></div>${meter(S.hp,d.hp)}</div><div class="bar"><div class="row"><span>MP</span><span>${S.mp}/${d.mp}</span></div>${meter(S.mp,d.mp,'mpm')}</div><div class="bar"><div class="row"><span>XP</span><span>${Math.floor(S.xp/xpNeed()*100)}%</span></div>${meter(S.xp,xpNeed(),'xp')}</div></div>
 <div class="res"><span class="pill" title="Buttons">${ic('coin')}${S.btn.toLocaleString()}</span><span class="pill" title="Adventures: unlimited">${ic('bolt')}∞</span>${S.sig?`<span class="pill" title="Abyss Sigils">${ic('gem')}${S.sig}</span>`:''}</div>
 <button class="btn ghost chatbtn" data-a="view" data-v="chat" aria-label="Chat${unread?`, ${unread} new`:''}">${ic('chat')}${unread?`<span class="badge">${unread>9?'9+':unread}</span>`:''}</button>
 <div class="mwrap"><button class="btn ghost chatbtn" data-a="menu" aria-expanded="${menuOpen}" aria-label="More options${newsUnread()?', new updates':''}">${ic('more')}${newsUnread()?'<span class="badge">!</span>':''}</button>
 ${menuOpen?`<div class="menu" id="menu"><button data-a="sleep">${ic('sleep')}<span>Sleep<small>Day ${S.day} → ${S.day+1}. Restores HP and MP, restocks the shop.</small></span></button>
 <button data-a="view" data-v="asc">${ic('skills')}<span>Ascension<small>${S.lv>=LVCAP?'Ready to ascend!':`Unlocks at level ${LVCAP}`}${S.asc&&S.asc.acc?` · ${S.asc.acc} Accolades`:''}</small></span></button>
 <button data-a="view" data-v="backup">${ic('reset')}<span>Save backup<small>Cloud save ${cloudOn?'on':'off'} · backup codes</small></span></button>
 <button data-a="view" data-v="lb">${ic('skills')}<span>Leaderboards<small>Arena, level, ascensions, Abyss and more</small></span></button>
 <button data-a="view" data-v="news">${ic('gem')}<span>What's new${newsUnread()?' <span class="badge" style="margin-left:6px">!</span>':''}<small>Latest updates to the game</small></span></button>
 <button data-a="view" data-v="help">${ic('story')}<span>Help and guide<small>How everything works</small></span></button>
 <button data-a="view" data-v="chars">${ic('users')}<span>Characters<small>${Object.keys(ROS.chars).length} hero${Object.keys(ROS.chars).length>1?'es':''} · switch or make a new one</small></span></button>
 ${isMod?`<button data-a="view" data-v="mod">${ic('mod')}<span>Moderator panel<small>Only you can see this</small></span></button>`:''}<hr>
 ${window.SUPA?`<button data-a="signout">${ic('users')}<span>Sign out<small>${esc(window.SUPA.email||'')}</small></span></button>`:''}
 </div>`:''}</div></div>`}
function navH(){if(!S)return'';const it=[['map','Map'],['story','Story',storyCount()],['hero','Hero',S.sp],['skills','Skills',S.skp],['bag','Bag',(S.mail||[]).length?'+'+S.mail.length:0],['shop','Shop']];
 return it.map(([v,t,n])=>`<button data-a="view" data-v="${v}" aria-current="${S.view===v||(v==='map'&&['fight','nc'].includes(S.view))||(v==='story'&&S.view==='talk')}">${ic(v)}<span>${t}</span>${n?`<span class="badge">${n}</span>`:''}</button>`).join('')
 +`<div class="sep desk"></div><button class="desk" data-a="sleep">${ic('sleep')}<span>Sleep</span></button>${isMod?`<button class="desk" data-a="view" data-v="mod" aria-current="${S.view==='mod'}">${ic('mod')}<span>Moderator</span></button>`:''}`}

function dunBanner(){return S.dun&&!S.dun.dead&&!S.dun.done&&S.view!=='fight'?`<div class="notice">${ic('lock')}<span>You're partway through ${S.dun.id==='abyss'?'the Abyss (tier '+S.dun.tier+')':DUN.find(x=>x.id===S.dun.id).n}, room ${S.dun.room} of ${DROOMS}.</span><button class="btn pri sm" data-a="deeper">Continue</button><button class="btn sm" data-a="leave">Leave</button></div>`:''}
function pointsBanner(){return S.sp||S.skp?`<div class="notice"><span>You have ${[S.sp&&`${S.sp} stat points`,S.skp&&`${S.skp} skill point${S.skp>1?'s':''}`].filter(Boolean).join(' and ')} to spend.</span>${S.sp&&S.view!=='hero'?'<button class="btn sm pri" data-a="view" data-v="hero">Spend stats</button>':''}${S.skp&&S.view!=='skills'?'<button class="btn sm pri" data-a="view" data-v="skills">Spend skills</button>':''}</div>`:''}

function mapH(){const L=S.loc&&LOCS.find(x=>x.id===S.loc);return`${runBar()}${ascBanner()}${storyBanner()}${dunBanner()}${pointsBanner()}${L?locH(L):S.reg?regionH(S.reg):kingdomH()}`}

function fightH(){const f=S.fight,d=D(),acts=SK[S.cls].filter(s=>s.t==='a'&&rk(s.id)),cons=Object.keys(CONS).filter(k=>S.cons[k]);
 const chips=[f.stun&&'Stunned',f.dot&&'Depreciating',f.weak&&'Weakened',f.shield&&`Soup Shield · ${f.shield}`,f.absorb&&`Shield · ${f.absorb}`,f.pois&&`Poisoned ×${f.pois}`,f.expose&&'Exposed',f.pep&&'Pep talk',f.mob&&`${f.mob.alive} of ${f.mob.n} standing`,f.ultra&&`Leaves in ${Math.max(0,5-f.round)} rounds`,f.raid&&`Dealt ${Math.max(0,f.hp0-f.hp).toLocaleString()}`,...(typeof aiChips==='function'?aiChips(f):[]),...(f.dun&&S.dun&&S.dun.id==='abyss'?S.dun.cur.map(k=>`Curse: ${CURSE[k][0]}`):[]),f.dun&&S.dun&&S.dun.hpm&&`Monster HP ×${S.dun.hpm}`].filter(Boolean);
 const head=f.raid?`<div><h2>World Raid</h2><span class="soft">Round ${Math.min(f.round+1,RAIDR)} of ${RAIDR} · generation ${f.gen}</span></div><div class="pips">${rep(RAIDR,i=>`<i class="${i<f.round?'on':''}"></i>`)}</div>`:f.pvp?`<div><h2>The Arena</h2><span class="soft">Round ${f.round+1} · ghost duel</span></div>`:f.dun&&S.dun?`<div><h2>${S.dun.id==='abyss'?'The Abyss':DUN.find(x=>x.id===S.dun.id).n}</h2><span class="soft">${S.dun.id==='abyss'?'Tier '+S.dun.tier:DIFF[S.dun.di].n} · room ${S.dun.room} of ${DROOMS}</span></div><div class="pips">${rep(DROOMS,i=>`<i class="${i<S.dun.room?'on':''} ${i===DROOMS-1?'boss':''}"></i>`)}</div>`:`<div><h2>${zoneName(f.z)}</h2><span class="soft">${f.sub&&subOf(f.z,f.sub)?subOf(f.z,f.sub).n+' · ':''}Round ${f.round+1}</span></div>`;
 let bar;
 if(f.over){if(f.dun){const r=S.dun;bar=!r||r.dead?'<button class="btn pri" data-a="view" data-v="map">Back to the map</button>':r.done?(r.id==='abyss'?`<button class="btn pri" data-a="abyss" data-v="${r.tier+1}" ${S.adv<1&&!M('inf')?'disabled':''}>Descend to tier ${r.tier+1}</button><button class="btn" data-a="leave">Back to the map</button>${RUN?'':dunRunBtns('abyss',r.tier)}`:`<button class="btn pri" data-a="dun" data-v="${r.id}" ${S.adv<1&&!M('inf')?'disabled':''}>Run it again</button><button class="btn" data-a="leave">Back to the map</button>${RUN?'':dunRunBtns('dun',r.id+':'+r.di)}`):`<button class="btn pri" data-a="deeper" ${S.adv<1&&!M('inf')?'disabled':''}>Go deeper · room ${r.room+1}</button><button class="btn" data-a="view" data-v="bag">Check bag</button><button class="btn" data-a="leave">Leave dungeon</button>`}
  else if(f.raid)bar=raidBar(f);else if(f.pvp)bar=`<button class="btn pri" data-a="tab" data-v="mapTab:arena">Back to the arena</button>`;else bar=`<button class="btn pri" data-a="go" data-v="${f.z}:${f.sub||''}" ${S.hp<=0||f.boss||f.zboss||f.marge?'disabled':''}>Adventure again</button>${f.boss||f.zboss||f.marge||RUN?'':runBtns(f.z+':'+(f.sub||''))}<button class="btn" data-a="loc" data-v="${f.z}">Back</button>${S.sp||S.skp?'<button class="btn" data-a="view" data-v="hero">Spend points</button>':''}`}
 else bar=`<button class="btn auto ${autoOn?'on':''}" data-a="auto" aria-pressed="${autoOn}">${autoOn?'Auto: on':'Auto'}</button><button class="btn pri" data-a="act" data-v="atk">Attack</button>${acts.map(s=>`<button class="btn" data-a="act" data-v="${s.id}" ${S.mp<mpc(s)?'disabled':''}>${s.n} <span class="mp">${mpc(s)} MP</span></button>`).join('')}
  ${cur('nopot')||f.pvp?'':`<details class="dd"><summary class="btn" ${cons.length?'':'aria-disabled="true"'}>${ic('flask')}Items ${ic('chev')}</summary><div class="ddm">${cons.length?cons.map(k=>`<button data-a="act" data-v="${k}"><span>${CONS[k].n}</span><span class="soft">×${S.cons[k]}</span></button>`).join(''):'<span class="soft" style="padding:8px">No potions left.</span>'}</div></details>`}
  <button class="btn ghost" data-a="act" data-v="run" ${bossy(f)?'disabled':''}>${S.dun?'Flee dungeon':'Run away'}</button>`;
 return`${runBar()}${f.over&&!RUN&&!f.pvp&&(()=>{const y=story(),mc=CH[y.mq.ch];return mc&&y.mq.stage==='active'&&ready(mc.o,y.mq.start)})()?storyBanner():''}<div class="fhead">${head}</div><div class="stage">${sceneOf(f.z)}<div class="arena">
 <div class="fighter">${curPet()?`<div class="petmini" title="${esc(curPet().name)}">${spr(PETS[curPet().k].sp,64)}</div>`:''}${heroSpr(S.cls,160,S.eq)}<div class="plate"><b>${esc(S.name)}</b><div class="row"><span>HP</span><span>${S.hp}/${d.hp}</span></div>${meter(S.hp,d.hp)}</div></div>
 <div class="fighter ${f.round&&!f.over?'hit':''}" style="${f.hp<=0?'opacity:.4':''}">${spr(f.sp)}<div class="plate"><b class="${f.raid?'r-raid':f.ultra?'r-ultra':bossy(f)?'r-unique':f.elite?'r-magic':''}">${f.n}</b><div class="row"><span>Level ${f.lv}</span><span>${Math.max(0,f.hp)}/${f.max}</span></div>${meter(f.hp,f.max)}</div></div></div></div>
 ${chips.length?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}<div class="log" id="log" aria-live="polite">${S.log.join('')}</div><div class="actbar fbar">${bar}</div>`}

function ncH(){const n=NC[S.nc.z][S.nc.i];return`${runBar()}<div class="fhead"><div><h2>${n.t}</h2><span class="soft">${zoneName(S.nc.z)}</span></div></div><div class="card" style="overflow:hidden">${sceneOf(S.nc.z).replace('<svg','<svg style="display:block;width:100%;height:auto"')}<div class="pad"><p style="margin-top:0;font-size:17px">${n.d}</p>${S.log.length?`<div class="log">${S.log.join('')}</div>`:''}
 <div class="actbar">${S.nc.done?`<button class="btn pri" data-a="go" data-v="${S.nc.z}:${S.lastSub||''}" ${S.adv<=0?'disabled':''}>Adventure again</button>${RUN?'':runBtns(S.nc.z+':'+(S.lastSub||''))}<button class="btn" data-a="loc" data-v="${S.nc.z}">Back</button>`:n.o.map((o,i)=>`<button class="btn ${i?'':'pri'}" data-a="nc" data-v="${i}">${o[0]}</button>`).join('')}</div></div></div>`}

function heroH(){const d=D(),tab=S.heroTab||'stats',c=CLS[S.cls];
 const head=`<div class="card pad heroc"><div class="port">${heroSpr(S.cls,100,S.eq)}</div><div><h2>${esc(S.name)} <button class="btn sm ghost" data-a="renm" aria-label="Change name" style="vertical-align:middle">Rename</button></h2><div class="soft">Level ${S.lv} ${c.n} · day ${S.day}</div>${auraLabel(S.eq)?`<div class="aura-l">${auraLabel(S.eq)}</div>`:''}<div style="margin-top:8px;max-width:360px"><div class="bar"><div class="row"><span>XP</span><span>${S.xp} / ${xpNeed()}</span></div>${meter(S.xp,xpNeed(),'xp')}</div></div></div></div>`;
 let body;
 if(tab==='stats'){const rows=[['Melee damage',`${d.dmin}–${d.dmax}`],['Spell and verbal power',`×${d.sp.toFixed(2)}`],['Hit chance',`${Math.round(hitCh(d,S.lv)*100)}%`],['Crit chance',d.crit+'%'],['Dodge',d.dodge+'%'],['Armor',`${d.armor} · blocks ${Math.round(d.armor/(d.armor+40+BAL.arm*S.lv)*100)}% vs level ${S.lv} monsters`],['Max HP and MP',`${d.hp} / ${d.mp}`],['Regen per round',`${d.hpr} HP · ${d.mpr} MP`],['Life steal',d.ls+'%'],['Damage reflected',d.refl+'%'],['Act twice',d.dbl+'%'],['Magic find',d.mf+'%'],['Buttons found',d.gf+'%']];
  body=`<div class="two"><div class="card pad"><div class="ph" style="margin-bottom:4px"><h3>Attributes</h3><span class="${S.sp?'good':'soft'}">${S.sp?`${S.sp} points to spend`:'5 points per level'}</span></div>
  ${Object.keys(STATS).map(k=>{const b=d.st[k]-S.st[k];return`<div class="attr"><div><b>${STATS[k]}</b><div class="soft">${STD[k]}</div></div><div class="val">${d.st[k]}${b?`<div class="soft" style="font-family:Nunito;font-size:12px">${S.st[k]} + ${b} gear</div>`:''}</div><div class="step"><button class="btn sm" data-a="stat" data-v="${k}" ${S.sp?'':'disabled'} aria-label="Add 1 ${STATS[k]}">+1</button><button class="btn sm" data-a="stat5" data-v="${k}" ${S.sp>=5?'':'disabled'} aria-label="Add 5 ${STATS[k]}">+5</button></div></div>`}).join('')}</div>
  <div class="card pad"><h3 style="margin-bottom:6px">Combat numbers</h3><table class="dt">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div></div>`}
 else body=gearH();
 return`${pointsBanner()}<div class="ph"><h1>Hero</h1><div class="seg"><button data-a="tab" data-v="heroTab:stats" aria-pressed="${tab==='stats'}">Stats</button><button data-a="tab" data-v="heroTab:gear" aria-pressed="${tab==='gear'}">Gear</button><button data-a="tab" data-v="heroTab:pets" aria-pressed="${tab==='pets'}">Pets</button></div></div>${tab==='pets'?petsH():tab==='gear'?body:head+(S.renaming?renameH():'')+body}`}

function skillsH(){const tiers=[...new Set(SK[S.cls].map(s=>s.lv))];
 return`<div class="ph"><h1>Skills</h1><span class="${S.skp?'good':'soft'}">${S.skp?`${S.skp} point${S.skp>1?'s':''} to spend`:'1 point per level'}</span></div><div class="card pad">
 ${tiers.map(t=>`<div class="tier"><div class="tl">Level ${t}</div><div class="skg">${SK[S.cls].filter(s=>s.lv===t).map(s=>{const r=rk(s.id),req=s.req&&SK[S.cls].find(x=>x.id===s.req),ok=S.skp>0&&r<MAXRK&&(S.lv>=s.lv||isMod)&&(!req||rk(req.id)),why=S.lv<s.lv&&!isMod?`Unlocks at level ${s.lv}`:req&&!rk(req.id)?`Needs ${req.n}`:'';
  return`<div class="sk ${r?'on':''}"><div class="skh"><b>${s.n}</b><span class="tag">${s.t==='a'?`${s.mp} MP`:'Passive'}</span></div><div class="soft" style="font-size:13px;font-weight:700">Rank ${r} / ${MAXRK}</div>${meter(r,MAXRK,'mpm')}<p>${rnd(s.d(er(r)))}</p>${r&&r<MAXRK?`<p class="soft">Next: ${rnd(s.d(er(r+1)))}</p>`:''}
  <div class="skh"><span class="soft">${why}</span><button class="btn sm ${ok?'pri':''}" data-a="learn" data-v="${s.id}" ${ok?'':'disabled'}>${r>=MAXRK?'Mastered':r?'Rank up':'Learn'}</button></div></div>`}).join('')}</div></div>`).join('')}</div>`}

function bagH(){const f=S.bagF||'all',so=S.bagS||'rarity',cs=Object.keys(CONS).filter(k=>S.cons[k]);
 let g=S.bag.filter(x=>f==='all'||x.slot===f);g.sort(so==='level'?(a,b)=>b.ilvl-a.ilvl:so==='value'?(a,b)=>b.v-a.v:(a,b)=>RORD[a.r]-RORD[b.r]||b.ilvl-a.ilvl);
 const fl=[['all','All'],['weapon','Weapons'],['offhand','Off-hands'],['head','Hats'],['body','Body'],['legs','Pants'],['neck','Necklaces'],['ear','Earrings'],['ring','Rings'],['trinket','Trinkets'],['pot','Potions'],['stash','Shared stash']];
 if(f==='stash')return stashH(fl);
 const crafts=it=>S.lv>=ABYLV||S.sig||isMod?Object.keys(CRAFT).filter(k=>canCraft(it,k)).map(k=>`<button class="btn sm" data-a="craft" data-v="${it.id}:${k}" ${(S.sig||0)<CRAFT[k][0]&&!isMod?'disabled':''}>${ic('gem')}${CRAFT[k][1]} · ${CRAFT[k][0]}</button>`).join(''):'';
 return`${dunBanner()}<div class="ph"><h1>Bag</h1><span class="soft">${S.bag.length} / ${bagMax()} items${S.sig?` · ${S.sig} Abyss Sigils`:''}</span></div>${mailH()}${gemCount()?`<button class="card pad townb" style="width:100%;margin-bottom:12px" data-a="view" data-v="gems">${gdot(Object.keys(S.gems).find(k=>S.gems[k]>0),24)}<span><b>Gem pouch: ${gemCount()} gem${gemCount()===1?'':'s'}</b><span class="soft">Socket them at Grizelda's Gem Grinder</span></span></button>`:''}
 <div class="tools"><div class="chipsrow">${fl.map(([k,n])=>`<button data-a="tab" data-v="bagF:${k}" aria-pressed="${f===k}">${n}</button>`).join('')}</div>
 ${f!=='pot'?`<select data-c="bagS" aria-label="Sort items"><option value="rarity" ${so==='rarity'?'selected':''}>Sort: rarity</option><option value="level" ${so==='level'?'selected':''}>Sort: item level</option><option value="value" ${so==='value'?'selected':''}>Sort: value</option></select>`:''}</div>${f!=='pot'?bulkH('sell'):''}
 ${f==='all'||f==='pot'?(cs.length?`<div class="list" style="margin-bottom:12px">${cs.map(k=>`<div class="it"><div class="ith"><div class="itb">${ico(k)}<span><b>${CONS[k].n} ×${S.cons[k]}</b><span class="soft">${CONS[k].d}</span></span></div><button class="btn sm" data-a="use" data-v="${k}">Use</button></div></div>`).join('')}</div>`:f==='pot'?'<div class="card empty">No potions. Gerald sells them.</div>':''):''}
 ${f!=='pot'?(g.length?`<div class="list">${g.map(it=>itemRow(it,{quick:`${dTag(it)}<button class="btn sm pri" data-a="eq" data-v="${it.id}" ${canEq(it)?'':'disabled'}>Equip</button>`,more:`<button class="btn sm" data-a="sell" data-v="${it.id}">Sell for ${it.v}</button><button class="btn sm" data-a="salv" data-v="${it.id}">Salvage · +${salv(it)} scrap</button><button class="btn sm" data-a="fopen" data-v="${it.id}">Enhance</button><button class="btn sm" data-a="stash" data-v="${it.id}">Move to stash</button>${crafts(it)}`},`<div>${cmp(it)}</div>`)).join('')}</div>`:'<div class="card empty">Nothing here yet. Monsters drop gear; Champions and bosses drop more, and better.</div>'):''}`}

function shopH(){const tab=S.shopTab||'sup',rc=50+S.lv*25;
 return`<div class="ph"><h1>Gerald's Discount Everything</h1><div class="seg"><button data-a="tab" data-v="shopTab:sup" aria-pressed="${tab==='sup'}">Supplies</button><button data-a="tab" data-v="shopTab:gear" aria-pressed="${tab==='gear'}">Gear · ${S.stock.length}</button>${S.sig||S.lv>=ABYLV?`<button data-a="tab" data-v="shopTab:aby" aria-pressed="${tab==='aby'}">Abyssal</button>`:''}</div></div>
 <p class="soft" style="margin:-6px 0 14px">${pick(GER)} New gear every day.</p>
 ${tab==='aby'?abyShopH():tab==='sup'?`<div class="list">${Object.keys(CONS).filter(k=>!CONS[k].tok).map(k=>`<div class="it"><div class="ith"><div class="itb">${ico(k)}<span><b>${CONS[k].n}</b><span class="soft">${CONS[k].d} You own ${S.cons[k]||0}.</span></span></div><button class="btn sm pri" data-a="buyc" data-v="${k}" ${S.btn<CONS[k].p?'disabled':''}>${ic('coin')}${CONS[k].p}</button></div></div>`).join('')}
 <div class="it"><div class="ith"><div class="itb">${ico('broth')}<span><b>Forgetting Broth</b><span class="soft">Refunds every stat and skill point so you can rebuild.</span></span></div><button class="btn sm" data-a="respec" ${S.btn<rc?'disabled':''}>${ic('coin')}${rc}</button></div></div></div>`
 :S.stock.length?`<div class="list">${S.stock.map(it=>itemRow(it,{quick:`${dTag(it)}<button class="btn sm pri" data-a="buyg" data-v="${it.id}" ${S.btn<it.v*3?'disabled':''}>${ic('coin')}${it.v*3}</button>`},`<div>${cmp(it)}</div>`)).join('')}</div>`:'<div class="card empty">Sold out. Gerald restocks when you sleep.</div>'}`}

function modH(){const t=(k,n,d)=>`<div class="sw"><div><b>${n}</b><div class="soft">${d}</div></div><button class="tog" data-a="mtog" data-v="${k}" aria-pressed="${!!S.mod[k]}" aria-label="${n}"></button></div>`,ch=`<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true">${IC.chev}</svg>`;
 return`<div class="ph"><h1>Moderator</h1><span class="soft">Only you can see this. It checks with Claude that you own the game.</span></div>
 <details class="acc" open><summary>Powers ${ch}</summary><div>${t('god','God mode','Monsters deal no damage to you.')}${t('ohk','One-hit kills','Every hit you land kills.')}${t('mf','Max magic find','+1000% magic find; dungeon bosses always drop their Legendary and a set piece.')}<p class="soft">Level requirements, zone locks and dungeon difficulty locks are always off for you.</p></div></details>
 <details class="acc" open><summary>Character ${ch}</summary><div><div class="form"><label>Level<input id="mlv" type="number" min="1" max="99" value="${S.lv}"></label><label>&nbsp;<button class="btn pri" data-a="mlv">Set level</button></label></div>
 <div class="wrapb">${[['mheal','Full heal and adventures'],['mbtn','+100,000 buttons'],['msp','+100 stat points'],['mskp','+50 skill points'],['mmax','Max every skill'],['mkey','Key and all zones'],['mboss','Reset boss timer']].map(([a,n])=>`<button class="btn sm" data-a="${a}">${n}</button>`).join('')}</div></div></details>
 <details class="acc" open><summary>Items ${ch}</summary><div><p style="margin-top:0">Every gear piece in the game: ${allItems().length} items (every base item, set piece and Legendary), plus 99 of each potion. Your bag holds 500 in moderator mode.</p>
 <div class="wrapb"><button class="btn pri" data-a="mall">Give me everything</button><button class="btn" data-a="mclr">Empty bag</button></div>
 <h3 style="margin:18px 0 0">Spawn items</h3><div class="form"><label>Slot<select id="ms">${['any',...Object.keys(SLOTN)].map(x=>`<option value="${x}">${x==='any'?'Any':SLOTN[x]}</option>`).join('')}</select></label><label>Rarity<select id="mr">${Object.keys(RL).map(x=>`<option value="${x}" ${x==='rare'?'selected':''}>${RL[x]}</option>`).join('')}</select></label><label>Item level<input id="mi" type="number" min="1" max="60" value="${Math.max(S.lv,10)}"></label><label>How many<input id="mn" type="number" min="1" max="50" value="5"></label></div><button class="btn pri" data-a="mspawn">Spawn</button></div></details>`}

function createH(){return`<div class="create"><div style="text-align:center"><h1>Shire of Minor Peril</h1><p class="soft" style="font-size:16px">The Shire is in peril. Minor peril, but with a body count. The geese have tasted blood, the laundromat eats people, and the tax office is somehow worse. Pick a name and a profession, then go hit things until they drop loot, or limbs.</p></div>
 <div class="card hero-art" style="background:var(--card)">${spr('spoon',150)}${spr('bird',150)}${spr('plant',150)}</div>
 <div class="card pad" style="display:grid;gap:14px"><label class="hand" for="nm" style="font-size:19px">Your name</label><input id="nm" type="text" maxlength="24" value="Doug" autocomplete="off">
 <div class="hand" style="font-size:19px">Your profession</div><div class="classes">${Object.entries(CLS).map(([k,c])=>`<button class="cls" data-a="cls" data-v="${k}" aria-pressed="${k===pickCls}">${spr(k,96)}<h3>${c.n}</h3><span class="soft">${c.d}</span><span style="font-size:13px;font-weight:700">${Object.keys(STATS).map(s=>`${STATS[s]} ${c.base[s]}`).join(' · ')}</span></button>`).join('')}</div>
 <div class="wrapb"><button class="btn pri" data-a="start" style="min-width:220px">Begin adventuring</button>${Object.keys(ROS.chars).length?'<button class="btn" data-a="cancelnew">Cancel</button>':''}<button class="btn ghost" data-a="restoreopen">Restore from a backup code</button></div>${restoreOpen?restoreBox():''}</div></div>`}

function mainH(){if(!S||creating)return createH();
 switch(S.view){case'story':return storyH();case'talk':if(S.talk)return talkH();break;case'chars':return charsH();case'help':return helpH();case'chat':return chatH();case'asc':return ascH();case'news':return newsH();case'lb':return lbH();case'flea':return fleaH();case'gems':return gemsH();case'forge':return forgeH();case'backup':return backupH();case'fight':return fightH();case'nc':return ncH();case'hero':return heroH();case'emporium':return emporiumH();case'raid':return raidH();case'skills':return skillsH();case'bag':return bagH();case'shop':return shopH();case'mod':if(isMod)return modH()}
 return mapH()}
function render(){
 if(S&&S.fight&&!S.fight.round)harden(S.fight);
 if(S&&!['fight','nc'].includes(S.view)&&S.log.length){toast(S.log.join(''));S.log=[]}
 const ae=document.activeElement,fk=ae&&ae.dataset&&ae.dataset.a&&ae!==document.body?[ae.dataset.a,ae.dataset.v]:null;
 const ci=document.getElementById('chatin'),cv=ci?ci.value:'',cf=ci&&document.activeElement===ci,fd=document.getElementById('feed'),atB=!fd||fd.scrollHeight-fd.scrollTop-fd.clientHeight<40;
 const has=S&&!creating;document.getElementById('top').innerHTML=topH(!has);document.getElementById('nav').innerHTML=has?navH():'';document.getElementById('nav').style.display=has?'':'none';
 document.querySelector('.app').style.gridTemplateColumns=has?'':'1fr';document.getElementById('main').innerHTML=mainH();try{tipsCheck();streakCheck()}catch(e){}if(fk){const el=[...document.querySelectorAll('[data-a]')].find(e=>e.dataset.a===fk[0]&&e.dataset.v===fk[1]);if(el)try{el.focus({preventScroll:true})}catch(e){}}
 autoSched();setPresence();{const c2=document.getElementById('chatin');if(c2){c2.value=cv;if(cf)c2.focus()}const f2=document.getElementById('feed');if(f2&&atB)f2.scrollTop=f2.scrollHeight}const lg=document.getElementById('log');if(lg)lg.scrollTop=lg.scrollHeight;
 saveRos()}

loadRos();bootT=ROS.savedAt||0;
document.addEventListener('change',e=>{const t=e.target.closest('[data-c]');if(!t||!S)return;
 if(t.dataset.c==='dsel'){S.dsel=S.dsel||{};S.dsel[t.dataset.v]=+t.value}
 if(t.dataset.c==='bagS'){S.bagS=t.value;render()}
 if(t.dataset.c==='bulkR'){S.bulkR=t.value;S.bulkCf=null;render()}
 if(t.dataset.c==='bulkKeep'){S.bulkKeep=t.checked;S.bulkCf=null;render()}
 if(t.dataset.c==='bulkSel'){const o=bulkSel();if(t.checked)o[t.value]=1;else delete o[t.value];S.bulkCf=null;render()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='chatin'){e.preventDefault();sendChat();render();return}if(e.key==='Escape'&&menuOpen){menuOpen=false;render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');
 if(menuOpen&&!e.target.closest('#menu')&&!(b&&b.dataset.a==='menu')){menuOpen=false;if(!b){render();return}}
 if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='cls'){pickCls=v;document.querySelectorAll('.cls').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(a==='start'){fresh((document.getElementById('nm').value||'').trim()||'Doug',pickCls);S.cid=uid();migrate(S);creating=false;S.log=['<p>Welcome to the Shire. The Mayor wants a word.</p>']}
 if(a==='restoreopen'){restoreOpen=!restoreOpen;render();return}
 if(a==='bkrestore'){const t=(document.getElementById('bkin')||{}).value;unpackSave(t).then(r=>{if(!r){toast('<p>That doesn\'t look like a backup code. It should start with SMPSAVE.</p>');return}applyRos(r);restoreOpen=false;lastJ='';render();toast('<p>Backup restored. Welcome back!</p>')}).catch(()=>toast('<p>That backup code is damaged or incomplete.</p>'));return}
 if(a==='bkmake'){packSave().then(code=>{bkCode=code;bkMsg='';render();const done=()=>{bkMsg='Copied! Paste it somewhere safe, like Notes.';render()};try{navigator.clipboard.writeText(code).then(done,()=>{bkMsg='Your phone blocked copying. Long-press the code, Select All, then Copy.';render()})}catch(e){bkMsg='Long-press the code, Select All, then Copy.';render()}});return}
 if(a==='cancelnew'){creating=false;S=ROS.active&&ROS.chars[ROS.active]||null;if(S)migrate(S);render();return}
 if(!S)return;
 if(a==='menu'){menuOpen=!menuOpen;render();return}
 if(a!=='reset')S.confirmReset=false;
 if(['sleep','view','reset'].includes(a)&&a!=='reset')menuOpen=false;
 const fi=id=>S.bag.findIndex(x=>x.id===id);
 if(a==='view'&&v==='map'&&S.view==='map'){if(S.loc)S.loc=null;else S.reg=null}
 if(a==='view'&&v==='flea')setTimeout(fleaLoad,0);
 if(a==='view'){S.view=v;S.fight=null;openItem=null;S.log=[]}
 if(a==='tab'){const[k,val]=v.split(':');S[k]=val;openItem=null;if(k==='heroTab')S.view='hero'}
 if(a==='bagf'){S.view='bag';S.bagF=v}
 if(a==='exp'){openItem=openItem===v?null:v}
 if(a==='go'){S.log=[];const[z,sb]=v.split(':');adventure(z,sb||undefined)}
 if(a==='reg'){S.view='map';S.fight=null;S.loc=null;S.reg=v;S.log=[]}
 if(a==='regback'){S.reg=null;S.loc=null}
 if(a==='loc'){S.view='map';S.fight=null;S.loc=v;S.reg=regOf(v)||S.reg;S.log=[];if(v==='arena')publishMe()}
 if(a==='locback'){S.loc=null}
 if(a==='townpets'){S.view='hero';S.heroTab='pets'}
 if(a==='act'){const dd=b.closest('details');if(dd)dd.open=false;act(v)}
 if(a==='nc'&&!S.nc.done){S.log=[`<p>${ncRun(NC[S.nc.z][S.nc.i].o[+v][1])}</p>`];S.nc.done=true}
 if(a==='dun'){const sel=b.closest('.drow'),di=sel?+sel.querySelector('select').value:(S.dun?S.dun.di:0);enterDun(v,di)}
 if(a==='deeper'){nextRoom()}
 if(a==='drun'){const p=v.split(':'),sel=b.closest('.zone,.card,.dz')&&b.closest('.zone,.card,.dz').querySelector('.drow select');if(p[0]==='dun'){const di=p.length>=4?+p[2]:(sel?+sel.value:0),n=+p[p.length-1];dunRunStart('dun',p[1],di,n)}else{let t=p[1]==='sel'?(sel?+sel.value:1):+p[1];dunRunStart('abyss',null,t,+p[2],p[3]==='push')}return}
 if(a==='leave'){S.dun=null;S.view='map';S.fight=null;S.log=['<p>You climb back out into the daylight.</p>']}
 if(a==='sleep'&&((S.fight&&!S.fight.over)||S.dun)){toast(S.dun?'<p>You can\'t sleep in the middle of a dungeon. The monsters would draw on your face. Finish it or flee first.</p>':'<p>You can\'t sleep in the middle of a fight. Your opponent finds this rude.</p>');return}
 if(a==='sleep'){setTimeout(publishMe,500);cntInc('slept',1);S.dun=null;S.day++;S.rest={day:S.day,h:S.home||0};S.adv=maxAdv()+home().adv;restock();const d=D();S.hp=d.hp;S.mp=d.mp;if(['fight','nc'].includes(S.view))S.view='map';S.fight=null;S.log=[`<p>${pick(DREAM)}</p><p>Day ${S.day}: you sleep in your ${home().n.toLowerCase()} and wake with full HP and MP${home().xp?`, and the Well Rested bonus (+${home().xp}% XP${home().mf?`, +${home().mf}% magic find`:''})`:''}. Gerald has new stock.</p>`];if(S.view==='map'&&S.loc==='camp')toast(`<p>Day ${S.day}. ${S.adv} adventures. Well slept.</p>`)}
 if(a==='buildhome'){const nx=HOMES[(S.home||0)+1];if(nx&&(S.btn>=nx.c||isMod)&&((S.sig||0)>=(nx.sig||0)||isMod)){if(!isMod){S.btn-=nx.c;if(nx.sig)S.sig-=nx.sig}S.home=(S.home||0)+1;toast(`<p class="good">You built a ${nx.n}! It will count from your next night's sleep.</p>`)}}
 if(a==='cook'&&(S.cons.soup||0)>=3){S.cons.soup-=3;S.cons.stew=(S.cons.stew||0)+1;toast('<p>Three soups become one Hearty Stew. Something in it is now larger.</p>')}
 if(a==='fopen'){S.view='forge';S.forgeTab='enh';S.fsel=v;S.fight=null;S.log=[]}
 if(['fsel','fbuys','salv','salvj','fenh'].includes(a)){forgeAct(a,v);if(a==='salv'&&S.view==='bag')S.log=[]}
 if(a==='gopen'){S.view='gems';S.gemTab='gear';S.gsel=v;S.fight=null;S.log=[]}
 if(['gearf','autoeq'].includes(a))gearAct(a,v);
 if(['emsplit','emglue','emb','curator'].includes(a))empAct(a,v);
 if(['renm','renmgo','renmok'].includes(a))renameAct(a);
 if(a==='mobbuy')mobBuy(v);
 if(['bulkask','bulkno','bulkgo'].includes(a))bulkAct(a,v);
 if(['raidgo','raidref'].includes(a)){raidAct(a);if(a==='raidgo')return}
 if(['mtake','msell','mtakeall','msellall'].includes(a))mailAct(a,v);
 if(a==='tskip'&&S.talk){const T=S.talk;let j=T.i+1;while(j<T.s.length-1&&Array.isArray(T.s[j]))j++;T.i=j;T.reply=null}
 if(['gsel','gbuy','gfuse','gins','gpop','gpops','gdrill'].includes(a)){S.gems=S.gems||{};gemAct(a,v)}
 if(a==='townv'){const[vw,tb]=v.split(':');S.view=vw;S.storyTab=tb;S.fight=null;S.log=[]}
 if(a==='fbuy'){fleaBuy(+v);return}
 if(a==='fsell'){fleaSell(v);return}
 if(a==='fsellg'){fleaSellGem(v);return}
 if(a==='fcancel'){fleaCancel(+v);return}
 if(a==='fleareload'){FM.err='';fleaLoad();}
 if(a==='stat'&&S.sp>0){S.st[v]++;S.sp--}
 if(a==='stat5'&&S.sp>=5){S.st[v]+=5;S.sp-=5}
 if(a==='learn'&&hc('oneskill')){const s=SK[S.cls].find(x=>x.id===v);if(s&&s.t==='a'&&SK[S.cls].some(x=>x.t==='a'&&x.id!==v&&rk(x.id))){S.log=['<p>One Trick Pony: you already have your one active skill this run.</p>'];render();return}}
 if(a==='learn'&&S.skp>0){const s=SK[S.cls].find(x=>x.id===v),rq=s&&s.req&&SK[S.cls].find(x=>x.id===s.req);if(s&&rk(v)<MAXRK&&(S.lv>=s.lv||isMod)&&(!rq||rk(rq.id))){S.sk[v]=rk(v)+1;S.skp--;clamp()}}
 if(a==='use'&&hc('nopot')){S.log=['<p>Soupless: no potions this run.</p>'];render();return}
 if(a==='use'&&S.cons[v]&&CONS[v].dmg){toast('<p>Molotov Muffins are for throwing at enemies, in a fight. Eating one would be a short and memorable lunch.</p>')}
 else if(a==='use'&&S.cons[v]){S.cons[v]--;consHeal(v);S.log=[`<p>You consume the ${CONS[v].n}. ${CONS[v].d}</p>`]}
 if(a==='eq'){const i=fi(v);if(i>=0&&canEq(S.bag[i])){const it=S.bag[i];const sb0=gearFx(S.eq).setN;setTimeout(()=>powerUp(it,sb0),60);const sk=slotFor(it);S.bag.splice(i,1);if(S.eq[sk])S.bag.push(S.eq[sk]);S.eq[sk]=it;clamp();openItem=null;S.log=[`<p>Equipped ${nm(it)}.</p>`]}}
 if(a==='uneq'&&S.eq[v]){if(S.bag.length<bagMax()-((S.eq[v].mods&&S.eq[v].mods.bag)||0)){S.bag.push(S.eq[v]);S.eq[v]=null;clamp()}else S.log=['<p>Your bag is too full to take that off'+((S.eq[v].mods&&S.eq[v].mods.bag)?' (it\'s holding '+S.eq[v].mods.bag+' slots of your stuff)':'')+'.</p>']}
 if(a==='sell'){const i=fi(v);if(i>=0){cntInc('sold',1);gemsBack(S.bag[i]);S.btn+=S.bag[i].v;S.log=[`<p>Gerald buys ${nm(S.bag[i])} for ${S.bag[i].v} buttons.</p>`];S.bag.splice(i,1);openItem=null}}
 if(a==='sellj'){let t=0,n=0;S.bag=S.bag.filter(x=>{if(x.r==='normal'||x.r==='magic'){gemsBack(x);t+=x.v;n++;return false}return true});cntInc('sold',n);S.btn+=t;S.log=[`<p>Sold ${n} items for ${t} buttons.</p>`]}
 if(['buyc','buyg','cache','respec'].includes(a)&&hc('hardcore')){S.log=['<p>Hardcore: Gerald pretends not to see you.</p>'];render();return}
 if(a==='buyc'&&S.btn>=CONS[v].p){S.btn-=CONS[v].p;S.cons[v]=(S.cons[v]||0)+1;S.log=[`<p>Bought ${CONS[v].n}.</p>`]}
 if(a==='buyg'){const i=S.stock.findIndex(x=>x.id===v),it=S.stock[i];if(it&&S.btn>=it.v*3){if(addItem(it)){S.btn-=it.v*3;S.stock.splice(i,1);S.log=[`<p>Bought ${nm(it)}. Gerald nods solemnly.</p>`]}else S.log=['<p>Your bag is full.</p>']}}
 if(a==='respec'){const c=50+S.lv*25;if(S.btn>=c){S.btn-=c;const base=CLS[S.cls].base,spent=Object.keys(STATS).reduce((t,k)=>t+S.st[k]-base[k],0);S.sp+=Math.max(0,spent);S.st={...base};S.skp+=Object.values(S.sk).reduce((t,x)=>t+x,0);S.sk={};clamp();S.log=['<p>You forget everything you ever learned. Your points are ready to spend again.</p>']}}
 if(a==='reset'){if(S.confirmReset){delete ROS.chars[S.cid];menuOpen=false;const k=Object.keys(ROS.chars)[0];ROS.active=k||null;S=k?migrate(ROS.chars[k]):null;if(S)S.view='map';saveRos()}else{S.confirmReset=true}}
 if(!S){render();return}
 if(a==='auto'){autoOn=!autoOn}
 if(a==='signout'&&window.SUPA){saveRos();cloudPush(true);setTimeout(()=>window.SUPA.signOut().then(()=>location.reload()),600);return}
 if(a==='run'){const p=v.split(':');if(p.length===3)runStart(p[0],+p[2],p[1]);else runStart(p[0],+p[1])}
 if(a==='runstop')runStop('Stopped');
 if(a==='runclose')runSum=null;
 if(a==='lbgo'){S.view='lb';S.lbTab=v}
 if(a==='ascls'){ascPick.cls=v;ascConfirm=false}
 if(a==='aschc'){ascPick.hc=ascPick.hc.includes(v)?ascPick.hc.filter(x=>x!==v):[...ascPick.hc,v];ascConfirm=false}
 if(a==='ascend'){if(ascConfirm)doAscend();else ascConfirm=true}
 if(a==='ascno')ascConfirm=false;
 if(a==='perk'){const r=perk(v),c=perkCost(v,r);if(PERKS[v]&&r<PERKS[v][2]&&S.asc.acc>=c){S.asc.acc-=c;S.asc.perks[v]=r+1;clamp();S.log=[`<p>${PERKS[v][0]} is now rank ${r+1}.</p>`]}}
 if(a==='perm'){const[c2,id]=v.split(':');if(S.asc.acc>=PERMCOST&&!S.asc.perm.some(p=>p.c===c2&&p.id===id)){S.asc.acc-=PERMCOST;S.asc.perm.push({c:c2,id});clamp();S.log=['<p>That skill is now permanent, in this life and every one after.</p>']}}
 if(a==='chatsend'){sendChat()}
 if(a==='crieredit'){crierEdit=!crierEdit}
 if(a==='crierpost'&&isMod&&DB){const t=clean(document.getElementById('crierin').value,400).trim();crierEdit=false;DB.doc('crier/board').set({msg:t,t:Date.now()}).then(()=>toast('<p>The Town Crier bellows your news to the whole Shire.</p>'),()=>toast('<p>The crier refused. Try again in a moment.</p>'))}
 if(a==='tab'&&v==='mapTab:arena'){S.view='map';S.fight=null;S.loc='arena';S.reg='village';publishMe()}
 if(a==='pvp')pvpStart(v);
 if(a==='share'){shareOpen=!shareOpen;addOpen=false;arenaMsg=''}
 if(a==='addcodeopen'){addOpen=!addOpen;shareOpen=false;arenaMsg=''}
 if(a==='copycode'){const t=document.getElementById('mycode');try{navigator.clipboard.writeText(t.value).then(()=>{arenaMsg='Copied! Paste it in the group chat.';render()},()=>{t.select();arenaMsg='Your phone blocked copying. The code is selected: long-press it and choose Copy.';render()})}catch(e){t.select()}return}
 if(a==='addcode'){const raw=decCode(document.getElementById('addcode').value),o=normSnap(raw,'Code');if(!o){arenaMsg='That doesn\'t look like a fighter code. It should start with SMP2 (or SMP1 for older codes).'}else if(o.pid===ROS.pid){arenaMsg='That\'s one of your own fighters.'}else{ROS.imp[o.key]=raw;addOpen=false;arenaMsg=`${o.name} has joined your arena.`;if(isMod&&DB&&canWrite&&!window.SUPA){DB.doc('arena/'+sid(o.key)).set(raw).then(()=>{arenaMsg+=' Posted to the live board for everyone.';render()},()=>{})}}}
 if(a==='adopt'){const P=PETS[v],cost=(S.pets||[]).length?P.cost:0;if(P&&!P.rare&&S.btn>=cost&&(S.lv>=P.lv||isMod)){const p=givePet(v);if(p){S.btn-=cost;S.pet=p.id;clamp();S.log=[`<p>You adopted ${esc(p.name)} the ${P.n}! Morticia waves a hand that may not be hers.</p>`]}}}
 if(a==='petset'){S.pet=v;clamp();const p=curPet();S.log=[`<p>${esc(p.name)} now follows you around.</p>`]}
 if(a==='petren'){const p=curPet(),n=(document.getElementById('petnm').value||'').trim().slice(0,20);if(p&&n){p.name=n;S.log=[`<p>Your pet is now called ${esc(n)}. It doesn't care.</p>`]}}
 if(a==='talk'){menuOpen=false;startTalk(v)}
 if(a==='tch'&&S.talk){const st=S.talk.s[S.talk.i];if(st&&st.c)S.talk.reply=st.c[+v][1]}
 if(a==='tnext'&&S.talk){const T=S.talk;if(T.reply)T.reply=null;T.i++;if(T.i>=T.s.length){T.i=T.s.length-1;T.end=finishTalk()||''}}
 if(a==='tclose'&&S.talk){S.view=['fight','nc','talk'].includes(S.talk.back)?'story':(S.talk.back||'story');S.talk=null}
 if(a==='goto'){S.view='map';S.fight=null;S.loc=LOCS.some(x=>x.id===v)?v:null;S.reg=S.loc?regOf(S.loc):null}
 if(a==='abyss'){const sel=b.closest('.drow');enterAbyss(sel?+sel.querySelector('select').value:+v)}
 if(a==='craft'){const[id,k]=v.split(':');craft(id,k)}
 if(a==='bclaim')claimBounty(+v);
 if(a==='cache'){const c=v==='leg'?40:25;if((S.sig||0)>=c||isMod){const it=genItem(Math.max(10,S.lv),0,v==='leg'?'unique':'set',null,true);if(addItem(it)){if(!isMod)S.sig-=c;S.log=[`<p>The cache creaks open: ${nm(it)}!</p>`]}else S.log=['<p>Your bag is full.</p>']}}
 if(a==='stash'){const i=fi(v);if(i>=0){if(ROS.stash.length<stashMax()){const it=S.bag.splice(i,1)[0];ROS.stash.push(it);openItem=null;S.log=[`<p>${nm(it)} moved to the shared stash.</p>`]}else S.log=['<p>The shared stash is full.</p>']}}
 if(a==='take'&&hc('hardcore')){S.log=['<p>Hardcore: the stash is locked this run.</p>'];render();return}
 if(a==='take'){const i=ROS.stash.findIndex(x=>x.id===v);if(i>=0){if(addItem(ROS.stash[i])){const it=ROS.stash.splice(i,1)[0];openItem=null;S.log=[`<p>Took ${nm(it)} from the stash.</p>`]}else S.log=['<p>Your bag is full.</p>']}}
 if(a==='newchar'){saveRos();creating=true;menuOpen=false;pickCls='spoon'}
 if(a==='play'&&ROS.chars[v]){saveRos();S=migrate(ROS.chars[v]);ROS.active=v;S.view='map';S.fight=null;S.dun=null;S.log=[`<p>Now playing ${esc(S.name)}.</p>`]}
 if(a==='delchar'){if(pendingDel===v&&v!==S.cid){delete ROS.chars[v];unpublish(v);pendingDel=null}else pendingDel=v}else if(a!=='delchar')pendingDel=null;
 if(S&&isMod){
  if(a==='mtog')S.mod[v]=!S.mod[v];
  if(a==='mlv'){const n=Math.max(1,Math.min(LVCAP,parseInt(document.getElementById('mlv').value)||1));if(n>S.lv){S.sp+=(n-S.lv)*5;S.skp+=n-S.lv}S.lv=n;S.xp=0;const d=D();S.hp=d.hp;S.mp=d.mp;S.log=[`<p>You are now level ${n}.</p>`]}
  if(a==='mheal'){const d=D();S.hp=d.hp;S.mp=d.mp;S.adv=Math.max(S.adv,MAXADV);S.log=['<p>Fully restored.</p>']}
  if(a==='mbtn'){S.btn+=100000;S.log=['<p>+100,000 buttons.</p>']}
  if(a==='msp'){S.sp+=100;S.log=['<p>+100 stat points.</p>']}
  if(a==='mskp'){S.skp+=50;S.log=['<p>+50 skill points.</p>']}
  if(a==='mmax'){for(const s of SK[S.cls])S.sk[s.id]=MAXRK;clamp();S.log=['<p>Every skill is at rank 5.</p>']}
  if(a==='mkey'){S.key=true;S.won=true;S.log=['<p>Key granted and all zones open.</p>']}
  if(a==='mboss'){S.bossDay=0;S.log=['<p>Grumblesnatch is ready for another beating.</p>']}
  if(a==='mall'){let n=0;for(const it of allItems())if(addItem(it))n++;for(const k in CONS)S.cons[k]=99;S.gems=S.gems||{};for(const t in GEMS)for(let i=0;i<5;i++)S.gems[gk(t,i)]=9;S.scrap=999;S.view='bag';S.bagF='all';S.log=[`<p>${n} items added to your bag, plus 99 of each potion.</p>`]}
  if(a==='mclr'){S.bag=[];S.log=['<p>Bag emptied.</p>']}
  if(a==='mspawn'){const sl=document.getElementById('ms').value,r=document.getElementById('mr').value,il=Math.max(1,Math.min(60,parseInt(document.getElementById('mi').value)||1)),n=Math.max(1,Math.min(50,parseInt(document.getElementById('mn').value)||1));const got=[];for(let i=0;i<n;i++){const it=genItem(il,0,r,sl==='any'?null:sl,true);if(addItem(it))got.push(nm(it))}S.log=[`<p>Spawned ${got.join(', ')||'nothing: your bag is full'}.</p>`]}
 }
 const y0=window.scrollY;render();if(['go','nc','start','dun','deeper','view','tab','reg','regback','loc','locback','goto'].includes(a))window.scrollTo({top:0});else if(['eq','uneq','sell','salv','stash','gearf','autoeq','bulkgo','mtake','msell','lock'].includes(a))window.scrollTo({top:y0})
});
render();
(async()=>{try{const u=window.claude&&await window.claude.use('user');isMod=!!(u&&await u.isOwner())}catch(e){isMod=false}if(isMod)render()})();
initDb().then(()=>{initCrier();initCloud()});initRoom();

{const _render=render;render=function(){_render();if(typeof setOvSync==='function')setOvSync()}}
document.addEventListener('click',e=>{const o=e.target.closest('[data-a=setv]');if(o){e.stopPropagation();e.preventDefault();setView=o.dataset.v;setOvSync();return}if(setView&&(e.target.closest('.setx')||e.target.classList.contains('setov'))){e.stopPropagation();setView=null;setOvSync()}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&setView){setView=null;setOvSync()}});
}
