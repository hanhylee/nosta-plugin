import"./bin-1146ezr8.mjs";import{e,a,M,q,X,D,N,O,F,B,H,U,ke,fe}from"./bin-c1v8aawy.mjs";import{gt}from"./bin-5c55w3hp.mjs";import{Ye}from"./bin-nwmhv05r.mjs";import"./bin-e7y76hx9.mjs";import"./bin-3r710727.mjs";var x={packet:[]},v=structuredClone(x),w=M.packet,S=e(()=>{let t=ke({...w,...q().packet});if(t.showBits)t.paddingY+=10;return t},"getConfig"),z=e(()=>v.packet,"getPacket"),P=e((t)=>{if(t.length>0)v.packet.push(t)},"pushWord"),W=e(()=>{D(),v=structuredClone(x)},"clear"),m={pushWord:P,getPacket:z,getConfig:S,clear:W,setAccTitle:N,getAccTitle:O,setDiagramTitle:H,getDiagramTitle:U,getAccDescription:B,setAccDescription:F},T=1e4,A=e((t)=>{gt(t,m);let r=-1,n=[],s=1,{bitsPerRow:c}=m.getConfig();for(let{start:o,end:l,label:g}of t.blocks){if(l&&l<o)throw Error(`Packet block ${o} - ${l} is invalid. End must be greater than start.`);if(o!==r+1)throw Error(`Packet block ${o} - ${l??o} is not contiguous. It should start from ${r+1}.`);r=l??o,a.debug(`Packet block ${o} - ${r} with label ${g}`);while(n.length<=c+1&&m.getPacket().length<T){let[u,d]=E({start:o,end:l,label:g},s,c);if(n.push(u),u.end+1===s*c)m.pushWord(n),n=[],s++;if(!d)break;({start:o,end:l,label:g}=d)}}m.pushWord(n)},"populate"),E=e((t,r,n)=>{if(t.end===void 0)t.end=t.start;if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=r*n)return[t,void 0];return[{start:t.start,end:r*n-1,label:t.label},{start:r*n,end:t.end,label:t.label}]},"getNextFittingBlock"),_={parse:e(async(t)=>{let r=await Ye("packet",t);a.debug(r),A(r)},"parse")},L=e((t,r,n,s)=>{let c=s.db,o=c.getConfig(),{rowHeight:l,paddingY:g,bitWidth:u,bitsPerRow:d}=o,h=c.getPacket(),i=c.getDiagramTitle(),k=l+g,p=k*(h.length+1)-(i?0:l),f=u*d+2,b=fe(r);b.attr("viewbox",`0 0 ${f} ${p}`),X(b,p,f,o.useMaxWidth);for(let[C,y]of h.entries())Y(b,y,C,o);b.append("text").text(i).attr("x",f/2).attr("y",p-k/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),Y=e((t,r,n,{rowHeight:s,paddingX:c,paddingY:o,bitWidth:l,bitsPerRow:g,showBits:u})=>{let d=t.append("g"),h=n*(s+o)+o;for(let i of r){let k=i.start%g*l+1,p=(i.end-i.start+1)*l-c;if(d.append("rect").attr("x",k).attr("y",h).attr("width",p).attr("height",s).attr("class","packetBlock"),d.append("text").attr("x",k+p/2).attr("y",h+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(i.label),!u)continue;let f=i.end===i.start,b=h-2;if(d.append("text").attr("x",k+(f?p/2:0)).attr("y",b).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",f?"middle":"start").text(i.start),!f)d.append("text").attr("x",k+p).attr("y",b).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(i.end)}},"drawWord"),I={draw:L},G={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},K=e(({packet:t}={})=>{let r=ke(G,t);return`
	.packetByte {
		font-size: ${r.byteFontSize};
	}
	.packetByte.start {
		fill: ${r.startByteColor};
	}
	.packetByte.end {
		fill: ${r.endByteColor};
	}
	.packetLabel {
		fill: ${r.labelColor};
		font-size: ${r.labelFontSize};
	}
	.packetTitle {
		fill: ${r.titleColor};
		font-size: ${r.titleFontSize};
	}
	.packetBlock {
		stroke: ${r.blockStrokeColor};
		stroke-width: ${r.blockStrokeWidth};
		fill: ${r.blockFillColor};
	}
	`},"styles"),Z={parser:_,db:m,renderer:I,styles:K};export{Z as diagram};
