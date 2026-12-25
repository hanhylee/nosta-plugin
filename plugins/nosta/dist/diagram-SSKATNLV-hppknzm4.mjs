import"./bin-srywkf4h.mjs";import{e,i,Nn,D,G,I,N,O,P,F,H,z,ve,ce}from"./bin-d8tqrt8r.mjs";import{ft}from"./bin-h88z95cf.mjs";import{ze}from"./bin-7cqyte1x.mjs";import"./bin-b6058rhj.mjs";import"./bin-n3609ek5.mjs";var x={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},w={axes:[],curves:[],options:x},h=structuredClone(w),R=D.radar,E=e(()=>ve({...R,...G().radar}),"getConfig"),b=e(()=>h.axes,"getAxes"),_=e(()=>h.curves,"getCurves"),V=e(()=>h.options,"getOptions"),W=e((r)=>{h.axes=r.map((t)=>({name:t.name,label:t.label??t.name}))},"setAxes"),B=e((r)=>{h.curves=r.map((t)=>({name:t.name,label:t.label??t.name,entries:j(t.entries)}))},"setCurves"),j=e((r)=>{if(r[0].axis==null)return r.map((a)=>a.value);let t=b();if(t.length===0)throw Error("Axes must be populated before curves for reference entries");return t.map((a)=>{let n=r.find((s)=>s.axis?.$refText===a.name);if(n===void 0)throw Error("Missing entry for axis "+a.label);return n.value})},"computeCurveEntries"),U=e((r)=>{let t=r.reduce((a,n)=>(a[n.name]=n,a),{});h.options={showLegend:t.showLegend?.value??x.showLegend,ticks:t.ticks?.value??x.ticks,max:t.max?.value??x.max,min:t.min?.value??x.min,graticule:t.graticule?.value??x.graticule}},"setOptions"),X=e(()=>{I(),h=structuredClone(w)},"clear"),y={getAxes:b,getCurves:_,getOptions:V,setAxes:W,setCurves:B,setOptions:U,getConfig:E,clear:X,setAccTitle:N,getAccTitle:O,setDiagramTitle:H,getDiagramTitle:z,getAccDescription:F,setAccDescription:P},Y=e((r)=>{ft(r,y);let{axes:t,curves:a,options:n}=r;y.setAxes(t),y.setCurves(a),y.setOptions(n)},"populate"),Z={parse:e(async(r)=>{let t=await ze("radar",r);i.debug(t),Y(t)},"parse")},q=e((r,t,a,n)=>{let s=n.db,l=s.getAxes(),c=s.getCurves(),o=s.getOptions(),d=s.getConfig(),u=s.getDiagramTitle(),g=ce(t),p=J(g,d),m=o.max??Math.max(...c.map((C)=>Math.max(...C.entries))),v=o.min,f=Math.min(d.width,d.height)/2;K(p,l,f,o.ticks,o.graticule),Q(p,l,f,d),M(p,l,c,v,m,o.graticule,d),T(p,c,o.showLegend,d),p.append("text").attr("class","radarTitle").text(u).attr("x",0).attr("y",-d.height/2-d.marginTop)},"draw"),J=e((r,t)=>{let a=t.width+t.marginLeft+t.marginRight,n=t.height+t.marginTop+t.marginBottom,s={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return r.attr("viewbox",`0 0 ${a} ${n}`).attr("width",a).attr("height",n),r.append("g").attr("transform",`translate(${s.x}, ${s.y})`)},"drawFrame"),K=e((r,t,a,n,s)=>{if(s==="circle")for(let l=0;l<n;l++){let c=a*(l+1)/n;r.append("circle").attr("r",c).attr("class","radarGraticule")}else if(s==="polygon"){let l=t.length;for(let c=0;c<n;c++){let o=a*(c+1)/n,d=t.map((u,g)=>{let p=2*g*Math.PI/l-Math.PI/2,m=o*Math.cos(p),v=o*Math.sin(p);return`${m},${v}`}).join(" ");r.append("polygon").attr("points",d).attr("class","radarGraticule")}}},"drawGraticule"),Q=e((r,t,a,n)=>{let s=t.length;for(let l=0;l<s;l++){let c=t[l].label,o=2*l*Math.PI/s-Math.PI/2;r.append("line").attr("x1",0).attr("y1",0).attr("x2",a*n.axisScaleFactor*Math.cos(o)).attr("y2",a*n.axisScaleFactor*Math.sin(o)).attr("class","radarAxisLine"),r.append("text").text(c).attr("x",a*n.axisLabelFactor*Math.cos(o)).attr("y",a*n.axisLabelFactor*Math.sin(o)).attr("class","radarAxisLabel")}},"drawAxes");function M(r,t,a,n,s,l,c){let o=t.length,d=Math.min(c.width,c.height)/2;a.forEach((u,g)=>{if(u.entries.length!==o)return;let p=u.entries.map((m,v)=>{let f=2*Math.PI*v/o-Math.PI/2,C=A(m,n,s,d),S=C*Math.cos(f),k=C*Math.sin(f);return{x:S,y:k}});if(l==="circle")r.append("path").attr("d",L(p,c.curveTension)).attr("class",`radarCurve-${g}`);else if(l==="polygon")r.append("polygon").attr("points",p.map((m)=>`${m.x},${m.y}`).join(" ")).attr("class",`radarCurve-${g}`)})}e(M,"drawCurves");function A(r,t,a,n){let s=Math.min(Math.max(r,t),a);return n*(s-t)/(a-t)}e(A,"relativeRadius");function L(r,t){let a=r.length,n=`M${r[0].x},${r[0].y}`;for(let s=0;s<a;s++){let l=r[(s-1+a)%a],c=r[s],o=r[(s+1)%a],d=r[(s+2)%a],u={x:c.x+(o.x-l.x)*t,y:c.y+(o.y-l.y)*t},g={x:o.x-(d.x-c.x)*t,y:o.y-(d.y-c.y)*t};n+=` C${u.x},${u.y} ${g.x},${g.y} ${o.x},${o.y}`}return`${n} Z`}e(L,"closedRoundCurve");function T(r,t,a,n){if(!a)return;let s=(n.width/2+n.marginRight)*3/4,l=-(n.height/2+n.marginTop)*3/4,c=20;t.forEach((o,d)=>{let u=r.append("g").attr("transform",`translate(${s}, ${l+d*c})`);u.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${d}`),u.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(o.label)})}e(T,"drawLegend");var tt={draw:q},et=e((r,t)=>{let a="";for(let n=0;n<r.THEME_COLOR_LIMIT;n++){let s=r[`cScale${n}`];a+=`
		.radarCurve-${n} {
			color: ${s};
			fill: ${s};
			fill-opacity: ${t.curveOpacity};
			stroke: ${s};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${n} {
			fill: ${s};
			fill-opacity: ${t.curveOpacity};
			stroke: ${s};
		}
		`}return a},"genIndexStyles"),at=e((r)=>{let t=Nn(),a=G(),n=ve(t,a.themeVariables),s=ve(n.radar,r);return{themeVariables:n,radarOptions:s}},"buildRadarStyleOptions"),rt=e(({radar:r}={})=>{let{themeVariables:t,radarOptions:a}=at(r);return`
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
