(() => {
 const A=StudioArt,esc=A.esc;
 function strip(s){return s.replace(/<svg[^>]*>/,'').replace('</svg>','');}
 function image(src,hat=false,key=''){return `<image data-dress-layer="${esc(key||src)}" href="${esc(src)}" x="0" y="${hat?-25:0}" width="80" height="${hat?135:110}"/>`;}
 function base(char){return A.base('#f6e7d9',char.hairColor).replace('M22 45L17 82H63L58 45Z','M27 45L25 75H55L53 45Z');}
 function reactionFor(state,category){if(category==='tops')return state.tops==='none'?'embarrassed':'';if(category==='bottoms')return state.bottoms==='none'?'shy':'';return state.bottoms==='none'?'shy':state.tops==='none'?'embarrassed':'';}
 function character(state,config){
  const char=config.characters.find(c=>c.id===state.character)||config.characters[0],parts=char.layers||{};
  // Layer numbers in the supplied notes run front-to-back; SVG paints back-to-front.
  let layers=parts.body?image(parts.body,false,'body'):char.image?image(char.image,false,'body'):strip(base(char));
  const buckets={underBottoms:[],bottoms:[],shoes:[],tops:[],accessories:[],hats:[]};
  for(const category of ['bottoms','shoes','tops','accessories','hats']){
   const ids=category==='accessories'?state.accessories:category==='bottoms'?[...(state.bottomExtras||[]),state.bottoms]:[state[category]];
   for(const id of ids||[]){const item=config[category].find(i=>i.id===id);if(!item||item.id==='none')continue;const src=item.images?.[char.id]||item.image;if(!src)continue;const level=item.layer||category;(buckets[level]||buckets[category]).push(image(src,false,category+':'+id));}
  }
  for(const level of ['underBottoms','bottoms','shoes','tops'])layers+=buckets[level].join('');
  if(parts.head)layers+=image(parts.head,false,'head-normal');
  for(const [name,src]of Object.entries(char.expressions||{}))layers+=image(src,false,'head-'+name).replace('<image ','<image class="dress-face" opacity="'+(state.expression===name?'1':'0')+'" ');
  if(parts.hair)layers+=image(parts.hair,false,'hair');
  for(const level of ['accessories','hats'])layers+=buckets[level].join('');
  return `<g data-character="${esc(char.id)}">${layers}</g>`;
 }
 function backdrop(width=400){return `<defs><linearGradient id="dressing-wall" x2="0" y2="1"><stop stop-color="#f9e9e5"/><stop offset="1" stop-color="#decad9"/></linearGradient><linearGradient id="dressing-glass" x2="1" y2="1"><stop stop-color="#bbd2d7"/><stop offset=".5" stop-color="#f9f2ed"/><stop offset="1" stop-color="#d8c6de"/></linearGradient></defs><rect width="${width}" height="540" fill="url(#dressing-wall)"/><path d="M0 405H${width}V540H0Z" fill="#cbb5aa"/><path d="M0 411H${width}M0 469H${width}M0 531H${width}" stroke="#b49795" stroke-width="2"/>${Array.from({length:Math.ceil(width/100)},(_,i)=>`<path d="M${i*100} 411l-30 129" stroke="#b49795" stroke-width="2"/><rect x="${20+i*100}" y="42" width="64" height="335" rx="28" fill="none" stroke="#c3a2b5" stroke-width="2"/>`).join('')}<rect x="40" y="52" width="${width-80}" height="331" rx="${Math.min(140,(width-80)/2)}" fill="#c9a4ad"/><rect x="49" y="61" width="${width-98}" height="313" rx="${Math.min(133,(width-98)/2)}" fill="url(#dressing-glass)"/><path d="M80 320L${width-100} 95M110 340L${width-70} 115" stroke="#fff9" stroke-width="12"/>${Array.from({length:9},(_,i)=>`<circle cx="${52+i*(width-104)/8}" cy="40" r="6" fill="#fff4c8" stroke="#d8b48e"/>`).join('')}<path d="M0 20Q25 170 0 390H38Q18 160 56 20M${width} 20Q${width-25} 170 ${width} 390H${width-38}Q${width-18} 160 ${width-56} 20" fill="#c495ab" stroke="#a97e96" stroke-width="2"/><ellipse cx="${width/2}" cy="480" rx="${width*.43}" ry="34" fill="#e6c8d5" stroke="#b88fa6" stroke-width="3"/><ellipse cx="${width/2}" cy="480" rx="${width*.4}" ry="27" fill="none" stroke="#f8e7eb" stroke-width="2"/>`;}
 function look(state,config,room,viewport){
  const width=viewport?.width>0&&viewport?.height>0?540*viewport.width/viewport.height:400;
  const scale=Math.min(4.1,Math.max(1,(width-24)/64)),x=(width-80*scale)/2,y=508-110*scale;
  return A.svg(backdrop(width)+`<g transform="translate(${x} ${y}) scale(${scale})">${character(state,config)}</g>`,`0 0 ${width} 540`);
 }
 function photo(outfits,config){
  const jailed=['vanessa','ella'].every(id=>outfits[id]?.tops==='none'&&outfits[id]?.bottoms==='none');
  const stamp=jailed?`<g data-easter-egg="horny-jail" transform="rotate(9 687 65)" fill="none" stroke="#ad3e68" opacity=".88"><rect x="597" y="25" width="178" height="80" rx="5" stroke-width="4"/><rect x="604" y="32" width="164" height="66" rx="2" stroke-width="1.5" stroke-dasharray="3 2"/><g fill="#ad3e68" stroke="none" text-anchor="middle" font-family="sans-serif" font-weight="900" letter-spacing="3"><text x="686" y="60" font-size="23">HORNY</text><text x="686" y="87" font-size="23">JAIL</text></g></g>`:'';
  return A.svg(backdrop(800)+config.characters.map((char,i)=>`<g transform="translate(${146+i*180} 57) scale(4.1)">${character({...outfits[char.id],character:char.id},config)}</g>`).join('')+stamp,'0 0 800 540');
 }
 function thumb(category,item){if(item.thumbnail)return A.svg(`<image href="${esc(item.thumbnail)}" width="80" height="80" preserveAspectRatio="xMidYMid meet"/>`,'0 0 80 80');if(item.id==='none')return A.svg('<path d="M20 35h40" stroke="#a68a9e" stroke-width="4"/>','0 0 80 70');if(item.image&&item.thumbBox)return A.svg(`<image href="${esc(item.image)}" width="${item.canvas?.width||512}" height="${item.canvas?.height||768}"/>`,item.thumbBox.join(' '));return '';}
 window.DressArt={base,look,thumb,character,photo,reactionFor};
})();
