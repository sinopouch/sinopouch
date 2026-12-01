const fs=require('fs'),vm=require('vm');
function w(s){fs.appendFileSync('sim-out.txt',s+'\n');}
fs.writeFileSync('sim-out.txt','');
try{
const data={site:JSON.parse(fs.readFileSync('ls.json','utf8')),products:JSON.parse(fs.readFileSync('lp.json','utf8')),content:JSON.parse(fs.readFileSync('lc.json','utf8')),pages:JSON.parse(fs.readFileSync('lpg.json','utf8'))};
const src=fs.readFileSync('assets/render.js','utf8');
let detailHTML='';
const host={set innerHTML(v){detailHTML=v;},get innerHTML(){return detailHTML;},querySelector(){return null;},querySelectorAll(){return [];},classList:{add(){}}};
function el(){return {textContent:'',innerHTML:'',style:{setProperty(){}},setAttribute(){},getAttribute(){return null;},classList:{add(){},remove(){}},appendChild(){},parentNode:{classList:{add(){}},appendChild(){}},querySelector(){return null;},querySelectorAll(){return [];},addEventListener(){}};}
const document={getElementById(id){return id==='detailContent'?host:null;},querySelector(){return null;},querySelectorAll(){return [];},createElement(){return el();},title:''};
const sandbox={document,location:{search:'?c=coffee-bags.html&i=0',href:'https://x/product-detail?c=coffee-bags.html&i=0',pathname:'/product-detail'},window:{location:{pathname:'/product-detail'},SINOPOUCH_CONFIG:{}},URLSearchParams,Image:function(){Object.defineProperty(this,'src',{set(){}});},console:{log(){},warn:function(){for(var i=0;i<arguments.length;i++)w('WARN '+arguments[i]);},error(){}},fetch:(name)=>{const key=name.replace('data/','').replace('.json','');return Promise.resolve({ok:true,json:()=>Promise.resolve(data[key])});}};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);
w('脚本执行成功');
setTimeout(()=>{w('detailHTML长度:'+detailHTML.length);w('含detail-box:'+detailHTML.includes('detail-box'));w('含ProductIntroduction:'+detailHTML.includes('Product Introduction'));w('前300:'+detailHTML.slice(0,300));},600);
}catch(e){w('顶层报错:'+e.message+'\n'+e.stack);}
