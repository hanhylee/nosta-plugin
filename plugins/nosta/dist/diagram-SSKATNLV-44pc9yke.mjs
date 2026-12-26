import"./bin-1146ezr8.mjs";import{e,a,Vn,M,q,D,N,O,F,B,H,U,ke,fe}from"./bin-c1v8aawy.mjs";import{gt}from"./bin-5c55w3hp.mjs";import{Ye}from"./bin-nwmhv05r.mjs";import"./bin-e7y76hx9.mjs";import"./bin-3r710727.mjs";var x={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},w={axes:[],curves:[],options:x},h=structuredClone(w),I=M.radar,E=e(()=>ke({...I,...q().radar}),"getConfig"),b=e(()=>h.axes,"getAxes"),_=e(()=>h.curves,"getCurves"),G=e(()=>h.options,"getOptions"),P=e((n)=>{h.axes=n.map((t)=>({name:t.name,label:t.label??t.name}))},"setAxes"),z=e((n)=>{h.curves=n.map((t)=>({name:t.name,label:t.label??t.name,entries:V(t.entries)}))},"setCurves"),V=e((n)=>{if(n[0].axis==null)return n.map((r)=>r.value);let t=b();if(t.length===0)throw Error("Axes must be populated before curves for reference entries");return t.map((r)=>{let s=n.find((o)=>o.axis?.$refText===r.name);if(s===void 0)throw Error("Missing entry for axis "+r.label);return s.value})},"computeCurveEntries"),W=e((n)=>{let t=n.reduce((r,s)=>(r[s.name]=s,r),{});h.options={showLegend:t.showLegend?.value??x.showLegend,ticks:t.ticks?.value??x.ticks,max:t.max?.value??x.max,min:t.min?.value??x.min,graticule:t.graticule?.value??x.graticule}},"setOptions"),j=e(()=>{D(),h=structuredClone(w)},"clear"),y={getAxes:b,getCurves:_,getOptions:G,setAxes:P,setCurves:z,setOptions:W,getConfig:E,clear:j,setAccTitle:N,getAccTitle:O,setDiagramTitle:H,getDiagramTitle:U,getAccDescription:B,setAccDescription:F},X=e((n)=>{gt(n,y);let{axes:t,curves:r,options:s}=n;y.setAxes(t),y.setCurves(r),y.setOptions(s)},"populate"),Y={parse:e(async(n)=>{let t=await Ye("radar",n);a.debug(t),X(t)},"parse")},Z=e((n,t,r,s)=>{let o=s.db,l=o.getAxes(),c=o.getCurves(),i=o.getOptions(),d=o.getConfig(),u=o.getDiagramTitle(),g=fe(t),p=J(g,d),m=i.max??Math.max(...c.map((C)=>Math.max(...C.entries))),v=i.min,f=Math.min(d.width,d.height)/2;K(p,l,f,i.ticks,i.graticule),Q(p,l,f,d),A(p,l,c,v,m,i.graticule,d),S(p,c,i.showLegend,d),p.append("text").attr("class","radarTitle").text(u).attr("x",0).attr("y",-d.height/2-d.marginTop)},"draw"),J=e((n,t)=>{let r=t.width+t.marginLeft+t.marginRight,s=t.height+t.marginTop+t.marginBottom,o={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return n.attr("viewbox",`0 0 ${r} ${s}`).attr("width",r).attr("height",s),n.append("g").attr("transform",`translate(${o.x}, ${o.y})`)},"drawFrame"),K=e((n,t,r,s,o)=>{if(o==="circle")for(let l=0;l<s;l++){let c=r*(l+1)/s;n.append("circle").attr("r",c).attr("class","radarGraticule")}else if(o==="polygon"){let l=t.length;for(let c=0;c<s;c++){let i=r*(c+1)/s,d=t.map((u,g)=>{let p=2*g*Math.PI/l-Math.PI/2,m=i*Math.cos(p),v=i*Math.sin(p);return`${m},${v}`}).join(" ");n.append("polygon").attr("points",d).attr("class","radarGraticule")}}},"drawGraticule"),Q=e((n,t,r,s)=>{let o=t.length;for(let l=0;l<o;l++){let c=t[l].label,i=2*l*Math.PI/o-Math.PI/2;n.append("line").attr("x1",0).attr("y1",0).attr("x2",r*s.axisScaleFactor*Math.cos(i)).attr("y2",r*s.axisScaleFactor*Math.sin(i)).attr("class","radarAxisLine"),n.append("text").text(c).attr("x",r*s.axisLabelFactor*Math.cos(i)).attr("y",r*s.axisLabelFactor*Math.sin(i)).attr("class","radarAxisLabel")}},"drawAxes");function A(n,t,r,s,o,l,c){let i=t.length,d=Math.min(c.width,c.height)/2;r.forEach((u,g)=>{if(u.entries.length!==i)return;let p=u.entries.map((m,v)=>{let f=2*Math.PI*v/i-Math.PI/2,C=L(m,s,o,d),k=C*Math.cos(f),R=C*Math.sin(f);return{x:k,y:R}});if(l==="circle")n.append("path").attr("d",T(p,c.curveTension)).attr("class",`radarCurve-${g}`);else if(l==="polygon")n.append("polygon").attr("points",p.map((m)=>`${m.x},${m.y}`).join(" ")).attr("class",`radarCurve-${g}`)})}e(A,"drawCurves");function L(n,t,r,s){let o=Math.min(Math.max(n,t),r);return s*(o-t)/(r-t)}e(L,"relativeRadius");function T(n,t){let r=n.length,s=`M${n[0].x},${n[0].y}`;for(let o=0;o<r;o++){let l=n[(o-1+r)%r],c=n[o],i=n[(o+1)%r],d=n[(o+2)%r],u={x:c.x+(i.x-l.x)*t,y:c.y+(i.y-l.y)*t},g={x:i.x-(d.x-c.x)*t,y:i.y-(d.y-c.y)*t};s+=` C${u.x},${u.y} ${g.x},${g.y} ${i.x},${i.y}`}return`${s} Z`}e(T,"closedRoundCurve");function S(n,t,r,s){if(!r)return;let o=(s.width/2+s.marginRight)*3/4,l=-(s.height/2+s.marginTop)*3/4,c=20;t.forEach((i,d)=>{let u=n.append("g").attr("transform",`translate(${o}, ${l+d*c})`);u.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${d}`),u.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(i.label)})}e(S,"drawLegend");var tt={draw:Z},et=e((n,t)=>{let r="";for(let s=0;s<n.THEME_COLOR_LIMIT;s++){let o=n[`cScale${s}`];r+=`
		.radarCurve-${s} {
			color: ${o};
			fill: ${o};
			fill-opacity: ${t.curveOpacity};
			stroke: ${o};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${s} {
			fill: ${o};
			fill-opacity: ${t.curveOpacity};
			stroke: ${o};
		}
		`}return r},"genIndexStyles"),at=e((n)=>{let t=Vn(),r=q(),s=ke(t,r.themeVariables),o=ke(s.radar,n);return{themeVariables:s,radarOptions:o}},"buildRadarStyleOptions"),rt=e(({radar:n}={})=>{let{themeVariables:t,radarOptions:r}=at(n);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${r.axisColor};
		stroke-width: ${r.axisStrokeWidth};
	}
	.radarAxisLabel {
		dominant-baseline: middle;
		text-anchor: middle;
		font-size: ${r.axisLabelFontSize}px;
		color: ${r.axisColor};
	}
	.radarGraticule {
		fill: ${r.graticuleColor};
		fill-opacity: ${r.graticuleOpacity};
		stroke: ${r.graticuleColor};
		stroke-width: ${r.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${r.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${et(t,r)}
	`},"styles"),ct={parser:Y,db:y,renderer:tt,styles:rt};export{ct as diagram};
