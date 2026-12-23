// FIGMA DEER — BRAND BOOK AUTO GENERATOR V4.0
// Photorealistic-first edition. Upload real product/editorial photos in the plugin UI.
// All layouts, text, color swatches, charts, labels and components are editable.

const C = {
  obsidian: { r: 0.067, g: 0.094, b: 0.153 },
  chalk: { r: 0.957, g: 0.957, b: 0.961 },
  slate: { r: 0.200, g: 0.255, b: 0.333 },
  blue: { r: 0.145, g: 0.388, b: 0.922 },
  purple: { r: 0.592, g: 0.278, b: 1.000 },
  green: { r: 0.078, g: 0.682, b: 0.361 },
  gray: { r: 0.440, g: 0.470, b: 0.520 },
  line: { r: 0.820, g: 0.840, b: 0.870 },
  darkCard: { r: 0.105, g: 0.140, b: 0.205 },
  white: { r: 1, g: 1, b: 1 },
  black: { r: 0, g: 0, b: 0 }
};
const W = 1920, H = 1080, M = 88;
const SOLID = (color, opacity = 1) => ({ type: "SOLID", color, opacity });
let FONT = {};
let PHOTO_HASHES = [];

async function loadFont(family, style, fallback) {
  const candidate = { family, style };
  try { await figma.loadFontAsync(candidate); return candidate; }
  catch (_) { return fallback; }
}
async function loadFonts() {
  const reg = await loadFont("Inter", "Regular", { family: "Arial", style: "Regular" });
  FONT.reg = reg;
  FONT.med = await loadFont("Inter", "Medium", reg);
  FONT.sem = await loadFont("Inter", "Semi Bold", FONT.med);
  FONT.bold = await loadFont("Inter", "Bold", FONT.sem);
  FONT.extra = await loadFont("Inter", "Extra Bold", FONT.bold);
  FONT.mono = await loadFont("Space Mono", "Regular", reg);
}

function rect(parent, x, y, w, h, fill, name, radius = 0, opacity = 1) {
  const n = figma.createRectangle();
  n.name = name || "Rectangle";
  n.resize(w, h);
  n.fills = [SOLID(fill, opacity)];
  if (radius) n.cornerRadius = radius;
  parent.appendChild(n); n.x = x; n.y = y;
  return n;
}
function frame(parent, x, y, w, h, fill, name, radius = 0) {
  const n = figma.createFrame();
  n.name = name; n.resize(w, h); n.fills = [SOLID(fill)];
  n.clipsContent = true;
  if (radius) n.cornerRadius = radius;
  parent.appendChild(n); n.x = x; n.y = y;
  return n;
}
function text(parent, value, x, y, size, color = C.obsidian, font = FONT.reg, opts = {}) {
  const n = figma.createText();
  n.name = opts.name || String(value).slice(0, 50);
  n.fontName = font;
  n.fontSize = size;
  n.characters = String(value);
  n.fills = [SOLID(color)];
  if (opts.width) { n.textAutoResize = "HEIGHT"; n.resize(opts.width, n.height); }
  if (opts.align) n.textAlignHorizontal = opts.align;
  if (opts.lineHeight) n.lineHeight = { unit: "PIXELS", value: opts.lineHeight };
  if (opts.spacing !== undefined) n.letterSpacing = { unit: "PIXELS", value: opts.spacing };
  parent.appendChild(n); n.x = x; n.y = y;
  return n;
}
function line(parent, x, y, w, color = C.line, opacity = 1) {
  return rect(parent, x, y, w, 1, color, "Divider", 0, opacity);
}
function shadow(node, opacity = 0.12, y = 16, blur = 36) {
  node.effects = [{ type: "DROP_SHADOW", color: { r: 0, g: 0, b: 0, a: opacity },
    offset: { x: 0, y }, radius: blur, spread: 0, visible: true, blendMode: "NORMAL" }];
}
function photo(parent, x, y, w, h, photoIndex, name, radius = 12) {
  const n = figma.createRectangle();
  n.name = name || "Photographic Asset";
  n.resize(w, h);
  const hash = PHOTO_HASHES.length ? PHOTO_HASHES[((photoIndex % PHOTO_HASHES.length) + PHOTO_HASHES.length) % PHOTO_HASHES.length] : null;
  if (hash) n.fills = [{ type: "IMAGE", imageHash: hash, scaleMode: "FILL" }];
  else {
    n.fills = [SOLID(C.darkCard)];
    n.strokes = [SOLID(C.blue)];
    n.strokeWeight = 1;
    n.dashPattern = [8, 6];
  }
  if (radius) n.cornerRadius = radius;
  parent.appendChild(n); n.x = x; n.y = y;
  if (!hash) {
    const label = figma.createText();
    label.fontName = FONT.mono; label.fontSize = 12;
    label.characters = "UPLOAD PHOTO IN PLUGIN";
    label.fills = [SOLID(C.chalk)];
    parent.appendChild(label); label.x = x + 16; label.y = y + h / 2 - 8;
  }
  return n;
}
function addChrome(f, code, section, dark = false) {
  const fg = dark ? C.chalk : C.obsidian;
  text(f, "FIGMA DEER  /  " + code, M, 38, 11, dark ? C.gray : C.gray, FONT.mono, { spacing: 1.5 });
  text(f, section.toUpperCase(), 1430, 38, 11, C.blue, FONT.mono, { width: 400, align: "RIGHT", spacing: 1.5 });
  line(f, M, 70, W - M * 2, fg, 0.16);
  line(f, M, 1002, W - M * 2, fg, 0.13);
  text(f, "DROP 01  ·  HEAVYWEIGHT STREETWEAR  ·  BRAND GUIDELINES", M, 1020, 10, C.gray, FONT.mono);
  text(f, "BRAND BOOK  /  V4.0", 1510, 1020, 10, C.gray, FONT.mono, { width: 400, align: "RIGHT" });
}
function heading(f, num, title, subtitle) {
  text(f, num + " —", M, 100, 13, C.blue, FONT.mono);
  text(f, title.toUpperCase(), M, 126, 54, C.obsidian, FONT.extra, { spacing: -1.5 });
  rect(f, M, 204, 86, 5, C.blue, "Accent");
  text(f, subtitle, M, 228, 18, C.gray, FONT.reg, { width: 1300 });
}
function page(name, bg = C.chalk) {
  const p = figma.createPage(); p.name = name; return p;
}
function panel(parent, x, y, w, h, bg = C.white, name = "Panel") {
  const p = frame(parent, x, y, w, h, bg, name, 16);
  p.strokes = [SOLID(C.line)]; p.strokeWeight = 1; shadow(p, 0.06, 10, 28);
  return p;
}
function label(parent, value, x, y, color = C.blue) {
  return text(parent, value.toUpperCase(), x, y, 11, color, FONT.mono, { spacing: 1.3 });
}
function imageCaption(parent, title, sub, x, y, width) {
  label(parent, title, x, y);
  text(parent, sub, x, y + 24, 16, C.obsidian, FONT.sem, { width });
}

function buildCover(p) {
  const f = frame(p, 0, 0, W, H, C.obsidian, "00 / Cover — Campaign Hero");
  rect(f, 0, 0, W, H, C.obsidian, "Background");
  photo(f, 1020, 110, 810, 820, 0, "Hero / Campaign Photography", 18);
  rect(f, 0, 0, 1020, H, C.obsidian, "Editorial Ground");
  label(f, "Independent streetwear studio  /  Ulaanbaatar", 90, 150);
  text(f, "FIGMA\nDEER.", 84, 245, 126, C.chalk, FONT.extra, { lineHeight: 122, spacing: -4 });
  text(f, "BUILT FOR EVERYDAY MOTION.", 92, 570, 18, C.chalk, FONT.sem, { spacing: 1.2 });
  text(f, "Heavyweight essentials.\nClean proportions. Tactile detail.", 92, 615, 22, C.gray, FONT.reg, { lineHeight: 34 });
  line(f, 92, 770, 770, C.chalk, 0.2);
  text(f, "DROP 01     /     480 GSM     /     S—XL", 92, 795, 12, C.chalk, FONT.mono);
  text(f, "BRAND BOOK  V4.0", 92, 1005, 11, C.gray, FONT.mono);
  text(f, "01 — 10", 1720, 1005, 11, C.gray, FONT.mono);
}
function buildLogo(p) {
  const f = frame(p, 0, 0, W, H, C.chalk, "01 / Logo System");
  addChrome(f, "01", "Logo System"); heading(f, "01", "Logo architecture", "Primary wordmark, monogram, clearspace and approved contrast applications.");
  const s = panel(f, 88, 320, 1744, 390);
  label(s, "Primary wordmark", 42, 36);
  text(s, "FIGMA DEER", 42, 112, 100, C.obsidian, FONT.extra, { spacing: -3 });
  text(s, "FD", 1350, 90, 150, C.obsidian, FONT.extra, { spacing: -8 });
  line(s, 42, 270, 1660);
  text(s, "MINIMUM CLEARSPACE", 42, 300, 11, C.blue, FONT.mono);
  text(s, "Keep a minimum clearspace equal to the height of the F monogram.", 330, 296, 17, C.gray, FONT.reg);
  const colors = [[C.obsidian,C.chalk,"OBSIDIAN"],[C.slate,C.chalk,"COBALT SLATE"],[C.blue,C.chalk,"ACCENT BLUE"],[C.white,C.obsidian,"CHALK"]];
  colors.forEach((v,i)=>{ const x=88+i*443; const c=frame(f,x,770,410,150,v[0],"Logo Color "+v[2],12); text(c,"FD",28,28,64,v[1],FONT.extra); label(f,"APPROVED / "+v[2],x,935); });
}
function buildColor(p) {
  const f = frame(p,0,0,W,H,C.chalk,"02 / Color System"); addChrome(f,"02","Color System"); heading(f,"02","Color palette","A restrained foundation with one high-energy accent. Apply consistently across product and digital touchpoints.");
  const swatches=[["Obsidian","#111827",C.obsidian,"Primary garment / hero"],["Chalk","#F4F4F5",C.chalk,"Canvas / negative space"],["Cobalt Slate","#334155",C.slate,"Secondary garment"],["Accent Blue","#2563EB",C.blue,"Highlights / CTA"],["Signal Green","#14AE5C",C.green,"QC / approved"],["Purple","#9747FF",C.purple,"Limited capsules"]];
  swatches.forEach((s,i)=>{const x=88+(i%3)*575,y=320+Math.floor(i/3)*300; const c=panel(f,x,y,530,250); rect(c,0,0,530,135,s[2],"Color Surface",14); text(c,s[0],24,155,22,C.obsidian,FONT.bold); text(c,s[1],24,190,13,C.gray,FONT.mono); text(c,s[3],245,194,13,C.gray,FONT.reg,{width:250});});
  label(f,"COLOR BALANCE",88,940); const bx=88,by=970,bw=1744; rect(f,bx,by,bw*.6,18,C.obsidian,"60%"); rect(f,bx+bw*.6,by,bw*.3,18,C.slate,"30%"); rect(f,bx+bw*.9,by,bw*.1,18,C.blue,"10%");
}
function buildType(p) {
  const f=frame(p,0,0,W,H,C.chalk,"03 / Typography"); addChrome(f,"03","Typography"); heading(f,"03","Typography system","Inter carries the editorial hierarchy. Space Mono handles technical specifications and utility labels.");
  const rows=[["DISPLAY / 64","Frame your fit.",FONT.extra,58],["H1 / 42","Built for everyday motion.",FONT.bold,40],["H2 / 28","480 GSM Heavy Cotton Fleece",FONT.sem,27],["BODY / 18","A considered oversized fit with a clean drop-shoulder profile.",FONT.reg,19],["SPEC / MONO","DROP 01  ·  S / M / L / XL  ·  #111827",FONT.mono,15]];
  rows.forEach((r,i)=>{const y=330+i*128; label(f,r[0],88,y); text(f,r[1],360,y-12,r[3],C.obsidian,r[2]); line(f,88,y+78,1744);});
}
function buildVisual(p) {
  const f=frame(p,0,0,W,H,C.chalk,"04 / Visual Language"); addChrome(f,"04","Visual Language"); heading(f,"04","Visual language","Real product photography leads. Macro texture, construction details and editorial fit imagery build product credibility.");
  const cards=[["CAMPAIGN / HERO","Full silhouette and atmosphere",0],["FABRIC / MACRO","Show fleece density and surface",1],["CONSTRUCTION / DETAIL","Seams, ribbing and label finish",2],["EDITORIAL / FIT","Natural proportions and movement",3]];
  cards.forEach((c,i)=>{const x=88+i*443; photo(f,x,330,410,490,c[2],c[0],14); imageCaption(f,c[0],c[1],x,845,410);});
}
function buildProduct(p) {
  const f=frame(p,0,0,W,H,C.chalk,"05 / Product & Size Chart"); addChrome(f,"05","Product & Size"); heading(f,"05","Drop 01 / Hoodie","480 GSM heavyweight fleece. Final specifications and measurements must be verified against the production sample.");
  photo(f,88,320,560,600,0,"Product / Front View",16); photo(f,670,320,560,600,1,"Product / Back View",16);
  label(f,"PRODUCT SPECIFICATION",1290,330);
  const specs=["480 GSM heavyweight fleece","Oversized / boxy fit","Dropped shoulder construction","Double-layer hood","2×2 rib cuffs and hem","Woven neck label + care label"];
  specs.forEach((s,i)=>{text(f,"—  "+s,1290,375+i*43,17,C.obsidian,FONT.med,{width:510});});
  label(f,"SIZE GUIDE / CM",1290,675);
  const headers=["SIZE","CHEST","LENGTH","SHOULDER"];
  headers.forEach((h,i)=>text(f,h,1290+i*132,710,10,C.gray,FONT.mono));
  const rows=[["S","58","68","56"],["M","61","71","59"],["L","64","74","62"],["XL","67","77","65"]];
  rows.forEach((r,ri)=>{line(f,1290,740+ri*42,520);r.forEach((v,i)=>text(f,v,1290+i*132,752+ri*42,14,C.obsidian,i?FONT.mono:FONT.bold));});
  text(f,"* Sample measurements shown as design placeholders. Confirm grading, shrinkage and tolerances with your manufacturer.",1290,930,11,C.gray,FONT.reg,{width:520});
}
function buildPackaging(p) {
  const f=frame(p,0,0,W,H,C.chalk,"06 / Packaging"); addChrome(f,"06","Packaging"); heading(f,"06","Packaging & labels","A tactile unboxing system: restrained typography, clear material choices and consistent brand marks.");
  photo(f,88,330,520,560,1,"Packaging / Flatlay Photo",16);
  photo(f,650,330,520,560,2,"Packaging / Label Detail",16);
  const x=1220; label(f,"PACKAGING COMPONENTS",x,340);
  const list=[["01","Hangtag","350–400 gsm uncoated stock"],["02","Woven neck label","Soft-edge woven label"],["03","Care label","Wash and composition details"],["04","Mailer pouch","Reusable frosted or recycled film"]];
  list.forEach((r,i)=>{const y=395+i*125;text(f,r[0],x,y,13,C.blue,FONT.mono);text(f,r[1],x+54,y-4,21,C.obsidian,FONT.bold);text(f,r[2],x+54,y+32,14,C.gray,FONT.reg);line(f,x,y+82,560);});
}
function buildVoice(p) {
  const f=frame(p,0,0,W,H,C.chalk,"07 / Voice & Tone"); addChrome(f,"07","Voice & Tone"); heading(f,"07","Voice & copy","Direct. Technical. Calm. Confident without hype. Write like a product studio, not a discount retailer.");
  const pillars=[["01","DIRECT","Short sentences. No filler."],["02","TECHNICAL","Specific fabric, fit and finish."],["03","CALM","No exaggerated claims."],["04","BILINGUAL","Natural Mongolian and English."]];
  pillars.forEach((r,i)=>{const x=88+i*443;const c=panel(f,x,350,410,250);text(c,r[0],28,28,13,C.blue,FONT.mono);text(c,r[1],28,80,27,C.obsidian,FONT.bold);text(c,r[2],28,135,17,C.gray,FONT.reg,{width:340});});
  const q=panel(f,88,670,1744,190);rect(q,0,0,6,190,C.blue,"Accent");text(q,"“Хэлбэрээ хадгалсан heavyweight үндсэн хувцас. Өдөр бүр өмсөхөд зориулсан цэвэр silhouette.”",42,55,28,C.obsidian,FONT.med,{width:1620,lineHeight:40});
  label(f,"APPROVED PRODUCT COPY",88,910);text(f,"480 GSM heavyweight fleece. Oversized fit. Made for everyday motion.",88,940,19,C.obsidian,FONT.sem);
}
function buildSocial(p) {
  const f=frame(p,0,0,W,H,C.chalk,"08 / Social Media"); addChrome(f,"08","Social Kit"); heading(f,"08","Social launch kit","A repeatable visual rhythm for feed, story and product announcements.");
  for(let i=0;i<9;i++){const x=88+(i%3)*222,y=330+Math.floor(i/3)*222; if(i===4) photo(f,x,y,204,204,0,"Feed / Hero",8); else {const b=frame(f,x,y,204,204,i%2?C.white:C.obsidian,"Feed Tile "+(i+1),8);if(i%2)text(b,"FIGMA\nDEER",18,64,27,C.obsidian,FONT.extra);else text(b,"DROP\n01",18,64,30,C.chalk,FONT.extra);}}
  photo(f,860,330,380,658,3,"Story / Editorial",18);
  label(f,"STORY COPY",1290,360);text(f,"DROP 01",1290,410,48,C.obsidian,FONT.extra);text(f,"HEAVYWEIGHT\nEVERYDAY ESSENTIALS",1290,475,24,C.gray,FONT.sem,{lineHeight:34});line(f,1290,585,520);text(f,"S / M / L / XL\nOBSIDIAN · CHALK · SLATE",1290,620,15,C.obsidian,FONT.mono,{lineHeight:27});
}
function buildApplications(p) {
  const f=frame(p,0,0,W,H,C.chalk,"09 / Applications"); addChrome(f,"09","Applications"); heading(f,"09","Brand applications","Digital storefront, campaign card and print collateral. Keep the product image as the primary conversion asset.");
  const web=panel(f,88,330,1080,590,C.obsidian,"Storefront / Desktop");rect(web,0,0,1080,42,C.darkCard,"Browser bar");text(web,"FIGMA DEER",36,85,13,C.chalk,FONT.mono);text(web,"Frame\nyour fit.",36,170,68,C.chalk,FONT.extra,{lineHeight:72});text(web,"DROP 01  /  480 GSM HEAVY FLEECE",40,360,12,C.blue,FONT.mono);rect(web,40,420,190,54,C.blue,"CTA",27);text(web,"EXPLORE DROP",62,438,12,C.white,FONT.bold);
  photo(web,600,65,430,480,0,"Storefront / Product Image",12);
  const card=panel(f,1220,330,610,270,C.obsidian,"Campaign Card");text(card,"FIGMA DEER",34,42,34,C.chalk,FONT.extra);text(card,"DROP 01",34,112,16,C.blue,FONT.mono);text(card,"BUILT FOR EVERYDAY MOTION.",34,160,15,C.chalk,FONT.sem);
  const back=panel(f,1220,640,610,280,C.white,"Contact Card");text(back,"FIGMA DEER",34,36,27,C.obsidian,FONT.extra);text(back,"Ulaanbaatar, Mongolia\nhello@figmadeer.co\nInstagram  /  @figmadeer",34,112,15,C.gray,FONT.mono,{lineHeight:29});
}

async function createStyles() {
  const paints=[["Brand/Obsidian",C.obsidian],["Brand/Chalk",C.chalk],["Brand/Cobalt Slate",C.slate],["Brand/Accent Blue",C.blue],["Brand/Signal Green",C.green]];
  for(const [name,color] of paints){try{const s=figma.createPaintStyle();s.name=name;s.paints=[SOLID(color)];}catch(_){}}
  const styles=[["Display/Hero",FONT.extra,64],["Heading/H1",FONT.extra,54],["Heading/H2",FONT.sem,28],["Body/Regular",FONT.reg,18],["Label/Mono",FONT.mono,11]];
  for(const [name,font,size] of styles){try{const s=figma.createTextStyle();s.name=name;s.fontName=font;s.fontSize=size;}catch(_){}}
}
async function buildAll(uploadedPhotos) {
  await loadFonts();
  PHOTO_HASHES=[];
  for(const item of (uploadedPhotos||[])){
    try { const img=figma.createImage(new Uint8Array(item.bytes)); PHOTO_HASHES.push(img.hash); } catch(e){ console.warn("Could not import image:",item.name,e); }
  }
  await createStyles();
  const oldPages=figma.root.children.filter(p=>p.name.startsWith("FD_V4_"));
  const names=["00_Cover","01_Logo","02_Color","03_Typography","04_Visual_Language","05_Product","06_Packaging","07_Voice_Tone","08_Social_Media","09_Applications"];
  const builders=[buildCover,buildLogo,buildColor,buildType,buildVisual,buildProduct,buildPackaging,buildVoice,buildSocial,buildApplications];
  // Build fresh pages; leave all unrelated pages untouched.
  const created=[];
  for(let i=0;i<names.length;i++){const p=page("FD_V4_"+names[i]);created.push(p);builders[i](p);}
  await figma.setCurrentPageAsync(created[0]);
  for(const p of oldPages){try{p.remove();}catch(_){}}
}

figma.showUI(__html__,{width:390,height:540,themeColors:true});
figma.ui.onmessage=async(msg)=>{
  if(msg.type==="run"){
    try{
      figma.ui.postMessage({type:"progress",message:"Loading fonts and importing photos…"});
      await buildAll(msg.photos||[]);
      figma.ui.postMessage({type:"done",count:10});
      figma.notify("FIGMA DEER V4.0 — 10 pages created.",{timeout:5000});
    }catch(err){
      console.error(err);figma.ui.postMessage({type:"error",message:err.message||String(err)});
      figma.notify("Build failed: "+(err.message||String(err)),{error:true,timeout:8000});
    }
  }
};
