// use_figma. Creates a store-screenshot set: one SECTION per target, one frame per slide at the store size,
// with background, scrim, headline/subhead (text styles), device placeholder and optional pop-out — all colours bound
// to a "Store · <Product>" collection. Edit PARAMS only. Returns section/frame ids.
const PARAMS={
  PRODUCT:'<Product>', MODE:'Night',
  COLORS:{'bg/base':'#060A16','bg/scrim':'#060A16','accent/primary':'#3FE0FF','accent/alert':'#FFA23A','text/primary':'#FFFFFF','text/secondary':'#AEBBD8',
          'device/bezel':'#0E1220','device/highlight':'#8FA6D6','device/island':'#000000','placeholder/fill':'#141C33','placeholder/stroke':'#33456F','card/glass':'#16213D'}, // from the brand / saved system — never reuse another product's values
  FONT:{family:'SF Pro',bold:'Bold',medium:'Medium',semibold:'Semibold'},   // verify with listAvailableFontsAsync
  TARGETS:['iphone69'],          // iphone69 · iphoneDuo · ipad13 · playPhone · playFold11 · playFold43 · playFoldOuter · playPhoneLand
  SLIDES:[ // bg: imageHash or null · hi: words to colour · screen: placeholder label · pop: pop-out label or null · alert: use accent/alert
    {name:'01 Hero',bg:null,head:'Headline\nhere',hi:'here',sub:'Supporting line',screen:'Home',pop:null}
  ]};
const SIZES={iphone69:[1320,2868,'iPhone 6.9"'],iphoneDuo:[2007,2853,'iPhone Duo inner'],ipad13:[2064,2752,'iPad 13"'],playPhone:[1080,1920,'Play phone 9:16'],
  playFold11:[2160,2160,'Play foldable inner 1:1'],playFold43:[2208,1656,'Play foldable inner 4:3'],playFoldOuter:[1200,1920,'Play foldable outer 10:16'],playPhoneLand:[1920,1080,'Play phone 16:9']};
const hex=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const F=PARAMS.FONT; const fB={family:F.family,style:F.bold},fM={family:F.family,style:F.medium},fS={family:F.family,style:F.semibold};
for(const f of [fB,fM,fS]) await figma.loadFontAsync(f);
let col=(await figma.variables.getLocalVariableCollectionsAsync()).find(c=>c.name==='Store · '+PARAMS.PRODUCT);
if(!col){col=figma.variables.createVariableCollection('Store · '+PARAMS.PRODUCT); col.renameMode(col.modes[0].modeId,PARAMS.MODE);}
const mode=col.modes[0].modeId; const V={}; const have=(await figma.variables.getLocalVariablesAsync('COLOR')).filter(v=>v.variableCollectionId===col.id);
for(const [n,h] of Object.entries(PARAMS.COLORS)){let v=have.find(x=>x.name===n)||figma.variables.createVariable(n,col,'COLOR'); v.setValueForMode(mode,hex(h));
  v.scopes=n.startsWith('text/')?['TEXT_FILL']:n.includes('stroke')||n.includes('highlight')?['STROKE_COLOR']:n.startsWith('accent/')?['FRAME_FILL','SHAPE_FILL','STROKE_COLOR','TEXT_FILL']:['FRAME_FILL','SHAPE_FILL']; V[n]=v;}
const paint=(n,op)=>{const p=figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',V[n]); if(op!==undefined)p.opacity=op; return p;};
const styles=await figma.getLocalTextStylesAsync();
const style=(name,font,size,lh,ls)=>{let s=styles.find(x=>x.name===name); if(!s){s=figma.createTextStyle(); s.name=name; styles.push(s);} s.fontName=font; s.fontSize=size; s.lineHeight={unit:'PIXELS',value:lh}; s.letterSpacing={unit:'PERCENT',value:ls}; return s;};
const text=async(parent,str,st,fill,w)=>{const t=figma.createText(); parent.appendChild(t); await t.setTextStyleIdAsync(st.id); t.characters=str; t.fills=[paint(fill)]; t.textAlignHorizontal='CENTER'; if(w){t.textAutoResize='HEIGHT'; t.resize(w,t.height);} return t;};
let maxX=0; for(const n of figma.currentPage.children) maxX=Math.max(maxX,n.x+n.width);
const out={sections:[],frames:[]}; let sy=0;
for(const key of PARAMS.TARGETS){const [W,H,label]=SIZES[key]; const k=Math.min(W,H)/1320; // scale type by short side
  const sHead=style(`Store/${key}/Headline`,fB,Math.round(156*k),Math.round(158*k),-3), sSub=style(`Store/${key}/Subhead`,fM,Math.round(54*k),Math.round(66*k),-1), sLab=style(`Store/${key}/Label`,fM,Math.round(38*k),Math.round(46*k),0), sCard=style(`Store/${key}/Card`,fS,Math.round(48*k),Math.round(56*k),-1);
  const sec=figma.createSection(); sec.name=`${PARAMS.PRODUCT} · ${label}`; sec.x=maxX+400; sec.y=sy; let x=120;
  for(const sl of PARAMS.SLIDES){const f=figma.createFrame(); sec.appendChild(f); f.name=sl.name; f.resize(W,H); f.x=x; f.y=120; x+=W+120; f.clipsContent=true; f.fills=[paint('bg/base')];
    if(sl.bg){const r=figma.createRectangle(); f.appendChild(r); r.name='Background · AI'; r.resize(W,H); r.fills=[{type:'IMAGE',scaleMode:'FILL',imageHash:sl.bg}];}
    const sc=figma.createRectangle(); f.appendChild(sc); sc.name='Scrim'; sc.resize(W+400,H*0.5); sc.x=-200; sc.y=-H*0.14; sc.fills=[paint('bg/scrim')]; sc.opacity=0.78; sc.effects=[{type:'LAYER_BLUR',radius:Math.round(300*k),visible:true}];
    const tb=figma.createAutoLayout('VERTICAL'); f.appendChild(tb); tb.name='Copy'; tb.fills=[]; tb.itemSpacing=Math.round(36*k); tb.counterAxisAlignItems='CENTER';
    const h=await text(tb,sl.head,sHead,'text/primary',W*0.88); h.name='Headline'; if(sl.hi){const i=sl.head.indexOf(sl.hi); if(i>=0) h.setRangeFills(i,i+sl.hi.length,[paint('accent/primary')]);}
    if(sl.sub){const s=await text(tb,sl.sub,sSub,'text/secondary',W*0.8); s.name='Subhead';}
    tb.x=Math.round((W-tb.width)/2); tb.y=Math.round(H*0.077);
    if(sl.screen){const land=W>H; const dw=Math.round(land?H*0.62*1206/2622:Math.min(W*0.72,H*0.33)); const dh=Math.round(dw*2622/1206);
      const d=figma.createFrame(); f.appendChild(d); d.name='Device (placeholder)'; d.resize(dw,dh); d.cornerRadius=Math.round(dw*0.155); d.fills=[paint('device/bezel')]; d.strokes=[paint('device/highlight',0.45)]; d.strokeWeight=Math.max(2,Math.round(4*k)); d.strokeAlign='INSIDE'; d.clipsContent=true;
      d.effects=[{type:'DROP_SHADOW',color:{r:0,g:0,b:0,a:0.6},offset:{x:0,y:Math.round(60*k)},radius:Math.round(160*k),spread:0,visible:true,blendMode:'NORMAL'}];
      const ins=Math.round(dw*0.028); const s=figma.createAutoLayout('VERTICAL'); d.appendChild(s); s.name=`Screen · ${sl.screen} (replace)`; s.primaryAxisSizingMode='FIXED'; s.counterAxisSizingMode='FIXED'; s.resize(dw-ins*2,dh-ins*2); s.x=ins; s.y=ins; s.cornerRadius=Math.round(dw*0.13); s.fills=[paint('placeholder/fill')]; s.strokes=[paint('placeholder/stroke')]; s.dashPattern=[24,16]; s.primaryAxisAlignItems='CENTER'; s.counterAxisAlignItems='CENTER';
      await text(s,'App screen\n'+sl.screen,sLab,'text/secondary',dw*0.8);
      d.x=Math.round((W-dw)/2); d.y=Math.round(land?H*0.3:H*0.31);
      if(sl.pop){const c=figma.createAutoLayout('HORIZONTAL'); f.appendChild(c); c.name=`Pop-out · ${sl.pop} (replace)`; c.paddingLeft=Math.round(48*k); c.paddingRight=Math.round(60*k); c.paddingTop=c.paddingBottom=Math.round(44*k); c.cornerRadius=Math.round(56*k); c.itemSpacing=Math.round(28*k); c.counterAxisAlignItems='CENTER';
        const acc=sl.alert?'accent/alert':'accent/primary'; c.fills=[paint('card/glass',0.82)]; c.strokes=[paint(acc,0.7)]; c.strokeWeight=3;
        c.effects=[{type:'BACKGROUND_BLUR',radius:40,visible:true},{type:'DROP_SHADOW',color:{r:0,g:0,b:0,a:0.55},offset:{x:0,y:40},radius:100,spread:0,visible:true,blendMode:'NORMAL'}];
        const ic=figma.createEllipse(); c.appendChild(ic); ic.resize(Math.round(72*k),Math.round(72*k)); ic.fills=[paint(acc)]; ic.name='Icon (replace)';
        await text(c,sl.pop,sCard,'text/primary'); c.x=Math.min(W-c.width-Math.round(60*k), d.x+d.width-c.width+Math.round(180*k)); c.y=Math.round(d.y+dh*0.3);}}
    out.frames.push(f.id);}
  sec.resizeWithoutConstraints(x,H+240); sy+=H+400; out.sections.push(sec.id);}
return out;
