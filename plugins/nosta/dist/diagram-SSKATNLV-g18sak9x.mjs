import"./bin-2zn4pqpp.mjs";import{e,n,Xr,C,B,A,R,I,L,D,O,N,fe,ie}from"./bin-m3g0zbh7.mjs";import{Ze}from"./bin-fhhr8afz.mjs";import{Oe}from"./bin-9c9rqwpr.mjs";import"./bin-qyacxmps.mjs";import"./bin-a2me0esq.mjs";var x={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},b={axes:[],curves:[],options:x},h=structuredClone(b),G=C.radar,P=e(()=>fe({...G,...B().radar}),"getConfig"),M=e(()=>h.axes,"getAxes"),z=e(()=>h.curves,"getCurves"),V=e(()=>h.options,"getOptions"),W=e((r)=>{h.axes=r.map((t)=>({name:t.name,label:t.label??t.name}))},"setAxes"),H=e((r)=>{h.curves=r.map((t)=>({name:t.name,label:t.label??t.name,entries:j(t.entries)}))},"setCurves"),j=e((r)=>{if(r[0].axis==null)return r.map((a)=>a.value);let t=M();if(t.length===0)throw Error("Axes must be populated before curves for reference entries");return t.map((a)=>{let s=r.find((o)=>o.axis?.$refText===a.name);if(s===void 0)throw Error("Missing entry for axis "+a.label);return s.value})},"computeCurveEntries"),U=e((r)=>{let t=r.reduce((a,s)=>(a[s.name]=s,a),{});h.options={showLegend:t.showLegend?.value??x.showLegend,ticks:t.ticks?.value??x.ticks,max:t.max?.value??x.max,min:t.min?.value??x.min,graticule:t.graticule?.value??x.graticule}},"setOptions"),X=e(()=>{A(),h=structuredClone(b)},"clear"),y={getAxes:M,getCurves:z,getOptions:V,setAxes:W,setCurves:H,setOptions:U,getConfig:P,clear:X,setAccTitle:R,getAccTitle:I,setDiagramTitle:O,getDiagramTitle:N,getAccDescription:D,setAccDescription:L},Y=e((r)=>{Ze(r,y);let{axes:t,curves:a,options:s}=r;y.setAxes(t),y.setCurves(a),y.setOptions(s)},"populate"),Z={parse:e(async(r)=>{let t=await Oe("radar",r);n.debug(t),Y(t)},"parse")},q=e((r,t,a,s)=>{let o=s.db,l=o.getAxes(),c=o.getCurves(),i=o.getOptions(),d=o.getConfig(),u=o.getDiagramTitle(),g=ie(t),p=J(g,d),m=i.max??Math.max(...c.map((w)=>Math.max(...w.entries))),v=i.min,f=Math.min(d.width,d.height)/2;K(p,l,f,i.ticks,i.graticule),Q(p,l,f,d),T(p,l,c,v,m,i.graticule,d),E(p,c,i.showLegend,d),p.append("text").attr("class","radarTitle").text(u).attr("x",0).attr("y",-d.height/2-d.marginTop)},"draw"),J=e((r,t)=>{let a=t.width+t.marginLeft+t.marginRight,s=t.height+t.marginTop+t.marginBottom,o={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return r.attr("viewbox",`0 0 ${a} ${s}`).attr("width",a).attr("height",s),r.append("g").attr("transform",`translate(${o.x}, ${o.y})`)},"drawFrame"),K=e((r,t,a,s,o)=>{if(o==="circle")for(let l=0;l<s;l++){let c=a*(l+1)/s;r.append("circle").attr("r",c).attr("class","radarGraticule")}else if(o==="polygon"){let l=t.length;for(let c=0;c<s;c++){let i=a*(c+1)/s,d=t.map((u,g)=>{let p=2*g*Math.PI/l-Math.PI/2,m=i*Math.cos(p),v=i*Math.sin(p);return`${m},${v}`}).join(" ");r.append("polygon").attr("points",d).attr("class","radarGraticule")}}},"drawGraticule"),Q=e((r,t,a,s)=>{let o=t.length;for(let l=0;l<o;l++){let c=t[l].label,i=2*l*Math.PI/o-Math.PI/2;r.append("line").attr("x1",0).attr("y1",0).attr("x2",a*s.axisScaleFactor*Math.cos(i)).attr("y2",a*s.axisScaleFactor*Math.sin(i)).attr("class","radarAxisLine"),r.append("text").text(c).attr("x",a*s.axisLabelFactor*Math.cos(i)).attr("y",a*s.axisLabelFactor*Math.sin(i)).attr("class","radarAxisLabel")}},"drawAxes");function T(r,t,a,s,o,l,c){let i=t.length,d=Math.min(c.width,c.height)/2;a.forEach((u,g)=>{if(u.entries.length!==i)return;let p=u.entries.map((m,v)=>{let f=2*Math.PI*v/i-Math.PI/2,w=S(m,s,o,d),F=w*Math.cos(f),_=w*Math.sin(f);return{x:F,y:_}});if(l==="circle")r.append("path").attr("d",k(p,c.curveTension)).attr("class",`radarCurve-${g}`);else if(l==="polygon")r.append("polygon").attr("points",p.map((m)=>`${m.x},${m.y}`).join(" ")).attr("class",`radarCurve-${g}`)})}e(T,"drawCurves");function S(r,t,a,s){let o=Math.min(Math.max(r,t),a);return s*(o-t)/(a-t)}e(S,"relativeRadius");function k(r,t){let a=r.length,s=`M${r[0].x},${r[0].y}`;for(let o=0;o<a;o++){let l=r[(o-1+a)%a],c=r[o],i=r[(o+1)%a],d=r[(o+2)%a],u={x:c.x+(i.x-l.x)*t,y:c.y+(i.y-l.y)*t},g={x:i.x-(d.x-c.x)*t,y:i.y-(d.y-c.y)*t};s+=` C${u.x},${u.y} ${g.x},${g.y} ${i.x},${i.y}`}return`${s} Z`}e(k,"closedRoundCurve");function E(r,t,a,s){if(!a)return;let o=(s.width/2+s.marginRight)*3/4,l=-(s.height/2+s.marginTop)*3/4,c=20;t.forEach((i,d)=>{let u=r.append("g").attr("transform",`translate(${o}, ${l+d*c})`);u.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${d}`),u.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(i.label)})}e(E,"drawLegend");var tt={draw:q},et=e((r,t)=>{let a="";for(let s=0;s<r.THEME_COLOR_LIMIT;s++){let o=r[`cScale${s}`];a+=`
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
		`}return a},"genIndexStyles"),at=e((r)=>{let t=Xr(),a=B(),s=fe(t,a.themeVariables),o=fe(s.radar,r);return{themeVariables:s,radarOptions:o}},"buildRadarStyleOptions"),rt=e(({radar:r}={})=>{let{themeVariables:t,radarOptions:a}=at(r);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${a.axisColor};
		stroke-width: ${a.axisStrokeWidth};
	}
	.radarAxisLabel {
		dominant-baseline: middle;
		text-anchor: middle;
		font-size: ${a.axisLabelFontSize}px;
		color: ${a.axisColor};
	}
	.radarGraticule {
		fill: ${a.graticuleColor};
		fill-opacity: ${a.graticuleOpacity};
		stroke: ${a.graticuleColor};
		stroke-width: ${a.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${a.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${et(t,a)}
	`},"styles"),ct={parser:Z,db:y,renderer:tt,styles:rt};export{ct as diagram};
