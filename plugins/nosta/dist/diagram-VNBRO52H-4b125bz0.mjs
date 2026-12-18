import"./bin-e3527rg0.mjs";import{e,n,R,q,V,C,I,D,N,O,P,M,ge,ce}from"./bin-ejt7ewwq.mjs";import{it}from"./bin-31dnmjnv.mjs";import{Pe}from"./bin-zcfc5awx.mjs";import"./bin-d193dhgf.mjs";import"./bin-ns7c30s4.mjs";var x={packet:[]},v=structuredClone(x),B=R.packet,S=e(()=>{let t=ge({...B,...q().packet});if(t.showBits)t.paddingY+=10;return t},"getConfig"),F=e(()=>v.packet,"getPacket"),z=e((t)=>{if(t.length>0)v.packet.push(t)},"pushWord"),W=e(()=>{C(),v=structuredClone(x)},"clear"),m={pushWord:z,getPacket:F,getConfig:S,clear:W,setAccTitle:I,getAccTitle:D,setDiagramTitle:P,getDiagramTitle:M,getAccDescription:O,setAccDescription:N},T=1e4,A=e((t)=>{it(t,m);let a=-1,l=[],s=1,{bitsPerRow:c}=m.getConfig();for(let{start:r,end:o,label:g}of t.blocks){if(o&&o<r)throw Error(`Packet block ${r} - ${o} is invalid. End must be greater than start.`);if(r!==a+1)throw Error(`Packet block ${r} - ${o??r} is not contiguous. It should start from ${a+1}.`);a=o??r,n.debug(`Packet block ${r} - ${a} with label ${g}`);while(l.length<=c+1&&m.getPacket().length<T){let[u,d]=E({start:r,end:o,label:g},s,c);if(l.push(u),u.end+1===s*c)m.pushWord(l),l=[],s++;if(!d)break;({start:r,end:o,label:g}=d)}}m.pushWord(l)},"populate"),E=e((t,a,l)=>{if(t.end===void 0)t.end=t.start;if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=a*l)return[t,void 0];return[{start:t.start,end:a*l-1,label:t.label},{start:a*l,end:t.end,label:t.label}]},"getNextFittingBlock"),_={parse:e(async(t)=>{let a=await Pe("packet",t);n.debug(a),A(a)},"parse")},L=e((t,a,l,s)=>{let c=s.db,r=c.getConfig(),{rowHeight:o,paddingY:g,bitWidth:u,bitsPerRow:d}=r,h=c.getPacket(),i=c.getDiagramTitle(),k=o+g,p=k*(h.length+1)-(i?0:o),f=u*d+2,b=ce(a);b.attr("viewbox",`0 0 ${f} ${p}`),V(b,p,f,r.useMaxWidth);for(let[y,w]of h.entries())Y(b,w,y,r);b.append("text").text(i).attr("x",f/2).attr("y",p-k/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),Y=e((t,a,l,{rowHeight:s,paddingX:c,paddingY:r,bitWidth:o,bitsPerRow:g,showBits:u})=>{let d=t.append("g"),h=l*(s+r)+r;for(let i of a){let k=i.start%g*o+1,p=(i.end-i.start+1)*o-c;if(d.append("rect").attr("x",k).attr("y",h).attr("width",p).attr("height",s).attr("class","packetBlock"),d.append("text").attr("x",k+p/2).attr("y",h+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(i.label),!u)continue;let f=i.end===i.start,b=h-2;if(d.append("text").attr("x",k+(f?p/2:0)).attr("y",b).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",f?"middle":"start").text(i.start),!f)d.append("text").attr("x",k+p).attr("y",b).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(i.end)}},"drawWord"),G={draw:L},H={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},K=e(({packet:t}={})=>{let a=ge(H,t);return`
	.packetByte {
		font-size: ${a.byteFontSize};
	}
	.packetByte.start {
		fill: ${a.startByteColor};
	}
	.packetByte.end {
		fill: ${a.endByteColor};
	}
	.packetLabel {
		fill: ${a.labelColor};
		font-size: ${a.labelFontSize};
	}
	.packetTitle {
		fill: ${a.titleColor};
		font-size: ${a.titleFontSize};
	}
	.packetBlock {
		stroke: ${a.blockStrokeColor};
		stroke-width: ${a.blockStrokeWidth};
		fill: ${a.blockFillColor};
	}
	`},"styles"),Z={parser:_,db:m,renderer:G,styles:K};export{Z as diagram};
