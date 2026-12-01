const fs=require('fs'),vm=require('vm');
const data={site:JSON.parse(fs.readFileSync('ls.json','utf8')),products:JSON.parse(fs.readFileSync('lp.json','utf8')),content:JSON.parse(fs.readFileSync('lc.json','utf8')),pages:JSON.parse(fs.readFileSync('lpg.json','utf8'))};
const src=fs.readFileSync('assets/render.js','utf8');
let detailHTML='';
const host={set innerHTML(v){detailHTML=v;},get innerHTML(){return detailHTML;},querySelector(){return null;},querySelectorAll(){return [];},classList:{add(){}}};
function el(){return {textContent:'',innerHTML:'',style:{setProperty(){}},setAttribute(){},getAttribute(){return null;},classList:{add(){},remove(){}},appendChild(){},parentNode:{classList:{add(){}},appendChild(){}},querySelector(){return null;},querySelectorAll(){return [];},addEventListener(){}};}
const document={
  getElementById(id){return id==='detailContent'?host:null;},
  querySelector(){return null;},querySelectorAll(){return [];},createElement(){return el();},title:''
};
let resolveLoad=null;
const sandbox={document,location:{search:'?c=coffee-bags.html&i=0',href:'https://sinopouch.com/product-detail?c=coffee-bags.html&i=0',pathname:'/product-detail'},window:{location:{pathname:'/product-detail'},SINOPOUCH_CONFIG:{}},URLSearchParams,Image:function(){this.onload=null;Object.defineProperty(this,'src',{set(){}});},console,fetch:(name)=>{ const key=name.replace('data/','').replace('.json',''); return Promise.resolve({ok:true,json:()=>Promise.resolve(data[key])});}};
vm.createContext(sandbox);
try{vm.runInContext(src,sandbox);}catch(e){console.log('加载报错',e.message);}
setTimeout(()=>{
  console.log('detailHTML 长度:',detailHTML.length);
  console.log('含 detail-box:',detailHTML.includes('detail-box'));
  console.log('含 Product Introduction:',detailHTML.includes('Product Introduction'));
  console.log('前200字:',detailHTML.slice(0,200));
},500);
