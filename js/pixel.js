// Hình pixel: logo ếch và icon
const INK = '#12324A';
const pal={K:INK,G:'#62D592',D:'#35A96B',L:'#E6FAED',W:'#FFFFFF',B:'#3B8BEA',b:'#9CCBFF',P:'#F7A8B8',Y:'#FFD166',g:'#17744A'};
const px=(rows,w,extra='')=>{const by={};rows.forEach((r,y)=>{let x=0;while(x<r.length){const c=r[x];let n=1;while(r[x+n]===c)n++;if(c!=='.')by[c]=(by[c]||'')+`M${x} ${y}h${n}v1h-${n}z`;x+=n}});
const W=Math.max(...rows.map(r=>r.length)),H=rows.length;
return `<svg aria-hidden="true" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w*H/W)}" shape-rendering="crispEdges" style="display: block; flex: none; ${extra}">${Object.entries(by).map(([c,d])=>`<path fill="${pal[c]}" d="${d}"></path>`).join('')}</svg>`};
const half=[".......BBBBB",".....BBBbbbb","....BBKKKK..","...BBKGGGGK.","...BKGWWWGGK","..BBKGWKKGGG","..BKGGWKKGGG",".BBKGGGGGGGG","BBBKGGGGGGGG","BbBKGPPGGGGG","BbBKGPPGKGGG","BBBKGGGGGKKK",".BBKGGGGGGGG","...KKGGGGGGG","....KKGGGGGG","....KGKLLLLL","...KGGKLLLLL","...KGGKLLLLL","..KGGGGKLLLL","..KGDDGGKLLL",".KGGDDGGGKKK",".KKKKKKKKK.."];
const frog=(w,e)=>px(half.map(r=>r+[...r].reverse().join('')),w,e);
const I={
note:["....KKKKKKK","....KBBBBBK","....KKKKKKK","....K.....K","....K.....K","....K.....K",".KKKK..KKKK","KBBBK.KBBBK","KBBBK.KBBBK",".KKK...KKK."],
book:["KKKKK.KKKKK","KGGGGKGGGGK","KGLLGKGLLGK","KGGGGKGGGGK","KGLLGKGLLGK","KGGGGKGGGGK","KGGGGKGGGGK","KKKKKKKKKKK",".....K....."],
fire:["....K.....","...KBK....","...KBBK.K.",".K.KBBKKBK","KBKBBBBBBK","KBBBbbBBBK","KBBbbbbBBK","KBBbWWbBBK",".KBbWWbBK.","..KKKKKK.."],
lock:["..KKKKK..",".KK...KK.",".K.....K.","KKKKKKKKK","KbbbbbbbK","KbbbKbbbK","KbbbKbbbK","KbbbbbbbK","KKKKKKKKK"],
star:["....KK....","...KYYK...","...KYYK...","KKKKYYKKKK","KYYYYYYYYK",".KYYYYYYK.","..KYYYYK..",".KYYYYYYK.",".KYYKKYYK.",".KKK..KKK."],
check:[".......KK","......KKK",".....KKK.","KK..KKK..","KKKKKK...",".KKKK....","..KK....."],
heart:[".KK...KK.","KPPK.KPPK","KPPPKPPPK","KPPPPPPPK","KPPPPPPPK",".KPPPPPK.","..KPPPK..","...KPK...","....K...."]};
const ic=(n,w=22)=>px(I[n],w);
