import"./bin-srywkf4h.mjs";import{e,i,D,G,K,I,N,O,P,F,H,z,ve,ce}from"./bin-d8tqrt8r.mjs";import{ft}from"./bin-h88z95cf.mjs";import{ze}from"./bin-7cqyte1x.mjs";import"./bin-b6058rhj.mjs";import"./bin-n3609ek5.mjs";var x={packet:[]},v=structuredClone(x),w=D.packet,B=e(()=>{let t=ve({...w,...G().packet});if(t.showBits)t.paddingY+=10;return t},"getConfig"),S=e(()=>v.packet,"getPacket"),W=e((t)=>{if(t.length>0)v.packet.push(t)},"pushWord"),T=e(()=>{I(),v=structuredClone(x)},"clear"),m={pushWord:W,getPacket:S,getConfig:B,clear:T,setAccTitle:N,getAccTitle:O,setDiagramTitle:H,getDiagramTitle:z,getAccDescription:F,setAccDescription:P},A=1e4,E=e((t)=>{ft(t,m);let a=-1,l=[],s=1,{bitsPerRow:c}=m.getConfig();for(let{start:r,end:o,label:g}of t.blocks){if(o&&o<r)throw Error(`Packet block ${r} - ${o} is invalid. End must be greater than start.`);if(r!==a+1)throw Error(`Packet block ${r} - ${o??r} is not contiguous. It should start from ${a+1}.`);a=o??r,i.debug(`Packet block ${r} - ${a} with label ${g}`);while(l.length<=c+1&&m.getPacket().length<A){let[u,d]=_({start:r,end:o,label:g},s,c);if(l.push(u),u.end+1===s*c)m.pushWord(l),l=[],s++;if(!d)break;({start:r,end:o,label:g}=d)}}m.pushWord(l)},"populate"),_=e((t,a,l)=>{if(t.end===void 0)t.end=t.start;if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=a*l)return[t,void 0];return[{start:t.start,end:a*l-1,label:t.label},{start:a*l,end:t.end,label:t.label}]},"getNextFittingBlock"),L={parse:e(async(t)=>{let a=await ze("packet",t);i.debug(a),E(a)},"parse")},Y=e((t,a,l,s)=>{let c=s.db,r=c.getConfig(),{rowHeight:o,paddingY:g,bitWidth:u,bitsPerRow:d}=r,h=c.getPacket(),n=c.getDiagramTitle(),k=o+g,p=k*(h.length+1)-(n?0:o),f=u*d+2,b=ce(a);b.attr("viewbox",`0 0 ${f} ${p}`),K(b,p,f,r.useMaxWidth);for(let[C,y]of h.entries())M(b,y,C,r);b.append("text").text(n).attr("x",f/2).attr("y",p-k/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),M=e((t,a,l,{rowHeight:s,paddingX:c,paddingY:r,bitWidth:o,bitsPerRow:g,showBits:u})=>{let d=t.append("g"),h=l*(s+r)+r;for(let n of a){let k=n.start%g*o+1,p=(n.end-n.start+1)*o-c;if(d.append("rect").attr("x",k).attr("y",h).attr("width",p).attr("height",s).attr("class","packetBlock"),d.append("text").attr("x",k+p/2).attr("y",h+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(n.label),!u)continue;let f=n.end===n.start,b=h-2;if(d.append("text").attr("x",k+(f?p/2:0)).attr("y",b).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",f?"middle":"start").text(n.start),!f)d.append("text").attr("x",k+p).attr("y",b).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(n.end)}},"drawWord"),R={draw:Y},U={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},X=e(({packet:t}={})=>{let a=ve(U,t);return`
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
	`},"styles"),Z={parser:L,db:m,renderer:R,styles:X};export{Z as diagram};
