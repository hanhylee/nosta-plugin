import"./bin-2zn4pqpp.mjs";import{e,n,C,B,q,A,R,I,L,D,O,N,fe,ie}from"./bin-m3g0zbh7.mjs";import{Ze}from"./bin-fhhr8afz.mjs";import{Oe}from"./bin-9c9rqwpr.mjs";import"./bin-qyacxmps.mjs";import"./bin-a2me0esq.mjs";var x={packet:[]},v=structuredClone(x),S=C.packet,F=e(()=>{let t=fe({...S,...B().packet});if(t.showBits)t.paddingY+=10;return t},"getConfig"),z=e(()=>v.packet,"getPacket"),P=e((t)=>{if(t.length>0)v.packet.push(t)},"pushWord"),W=e(()=>{A(),v=structuredClone(x)},"clear"),m={pushWord:P,getPacket:z,getConfig:F,clear:W,setAccTitle:R,getAccTitle:I,setDiagramTitle:O,getDiagramTitle:N,getAccDescription:D,setAccDescription:L},T=1e4,E=e((t)=>{Ze(t,m);let a=-1,l=[],s=1,{bitsPerRow:c}=m.getConfig();for(let{start:r,end:o,label:g}of t.blocks){if(o&&o<r)throw Error(`Packet block ${r} - ${o} is invalid. End must be greater than start.`);if(r!==a+1)throw Error(`Packet block ${r} - ${o??r} is not contiguous. It should start from ${a+1}.`);a=o??r,n.debug(`Packet block ${r} - ${a} with label ${g}`);while(l.length<=c+1&&m.getPacket().length<T){let[u,d]=_({start:r,end:o,label:g},s,c);if(l.push(u),u.end+1===s*c)m.pushWord(l),l=[],s++;if(!d)break;({start:r,end:o,label:g}=d)}}m.pushWord(l)},"populate"),_=e((t,a,l)=>{if(t.end===void 0)t.end=t.start;if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=a*l)return[t,void 0];return[{start:t.start,end:a*l-1,label:t.label},{start:a*l,end:t.end,label:t.label}]},"getNextFittingBlock"),Y={parse:e(async(t)=>{let a=await Oe("packet",t);n.debug(a),E(a)},"parse")},M=e((t,a,l,s)=>{let c=s.db,r=c.getConfig(),{rowHeight:o,paddingY:g,bitWidth:u,bitsPerRow:d}=r,h=c.getPacket(),i=c.getDiagramTitle(),k=o+g,p=k*(h.length+1)-(i?0:o),f=u*d+2,b=ie(a);b.attr("viewbox",`0 0 ${f} ${p}`),q(b,p,f,r.useMaxWidth);for(let[y,w]of h.entries())G(b,w,y,r);b.append("text").text(i).attr("x",f/2).attr("y",p-k/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),G=e((t,a,l,{rowHeight:s,paddingX:c,paddingY:r,bitWidth:o,bitsPerRow:g,showBits:u})=>{let d=t.append("g"),h=l*(s+r)+r;for(let i of a){let k=i.start%g*o+1,p=(i.end-i.start+1)*o-c;if(d.append("rect").attr("x",k).attr("y",h).attr("width",p).attr("height",s).attr("class","packetBlock"),d.append("text").attr("x",k+p/2).attr("y",h+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(i.label),!u)continue;let f=i.end===i.start,b=h-2;if(d.append("text").attr("x",k+(f?p/2:0)).attr("y",b).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",f?"middle":"start").text(i.start),!f)d.append("text").attr("x",k+p).attr("y",b).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(i.end)}},"drawWord"),H={draw:M},K={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},U=e(({packet:t}={})=>{let a=fe(K,t);return`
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
	`},"styles"),Z={parser:Y,db:m,renderer:H,styles:U};export{Z as diagram};
