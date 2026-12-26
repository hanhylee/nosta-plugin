import"./bin-1146ezr8.mjs";import{e,a,M,X,D,N,O,F,B,H,U,s,Br,uy,Ht,ke,fe}from"./bin-c1v8aawy.mjs";import{gt}from"./bin-5c55w3hp.mjs";import{Ye}from"./bin-nwmhv05r.mjs";import{Ca}from"./bin-r6j62g9d.mjs";import"./bin-e7y76hx9.mjs";import"./bin-3r710727.mjs";var P=M.pie,y={sections:new Map,showData:!1,config:P},{sections:S,showData:T}=y,Q=structuredClone(P),Y=e(()=>structuredClone(Q),"getConfig"),ee=e(()=>{S=new Map,T=y.showData,D()},"clear"),te=e(({label:t,value:r})=>{if(!S.has(t))S.set(t,r),a.debug(`added new section: ${t}, with value: ${r}`)},"addSection"),ae=e(()=>S,"getSections"),re=e((t)=>{T=t},"setShowData"),ie=e(()=>T,"getShowData"),R={getConfig:Y,clear:ee,setDiagramTitle:H,getDiagramTitle:U,setAccTitle:N,getAccTitle:O,setAccDescription:F,getAccDescription:B,addSection:te,getSections:ae,setShowData:re,getShowData:ie},oe=e((t,r)=>{gt(t,r),r.setShowData(t.showData),t.sections.map(r.addSection)},"populateDb"),ne={parse:e(async(t)=>{let r=await Ye("pie",t);a.debug(r),oe(r,R)},"parse")},se=e((t)=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),le=se,ce=e((t)=>{let r=[...t.entries()].map((n)=>({label:n[0],value:n[1]})).sort((n,c)=>c.value-n.value);return uy().value((n)=>n.value)(r)},"createPieArcs"),de=e((t,r,I,n)=>{a.debug(`rendering pie chart
`+t);let c=n.db,A=s(),_=ke(c.getConfig(),A.pie),E=40,l=18,f=4,d=450,v=d,x=fe(r),p=x.append("g");p.attr("transform","translate("+v/2+","+d/2+")");let{themeVariables:i}=A,[b]=Ht(i.pieOuterStrokeWidth);b??=2;let k=_.textPosition,u=Math.min(v,d)/2-E,L=Br().innerRadius(0).outerRadius(u),V=Br().innerRadius(u*k).outerRadius(u*k);p.append("circle").attr("cx",0).attr("cy",0).attr("r",u+b/2).attr("class","pieOuterCircle");let z=c.getSections(),C=ce(z),Z=[i.pie1,i.pie2,i.pie3,i.pie4,i.pie5,i.pie6,i.pie7,i.pie8,i.pie9,i.pie10,i.pie11,i.pie12],g=Ca(Z);p.selectAll("mySlices").data(C).enter().append("path").attr("d",L).attr("fill",(o)=>g(o.data.label)).attr("class","pieCircle");let G=0;z.forEach((o)=>{G+=o}),p.selectAll("mySlices").data(C).enter().append("text").text((o)=>(o.data.value/G*100).toFixed(0)+"%").attr("transform",(o)=>"translate("+V.centroid(o)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(c.getDiagramTitle()).attr("x",0).attr("y",-(d-50)/2).attr("class","pieTitleText");let w=p.selectAll(".legend").data(g.domain()).enter().append("g").attr("class","legend").attr("transform",(o,m)=>{let h=l+f,q=h*g.domain().length/2,J=12*l,K=m*h-q;return"translate("+J+","+K+")"});w.append("rect").attr("width",l).attr("height",l).style("fill",g).style("stroke",g),w.data(C).append("text").attr("x",l+f).attr("y",l-f).text((o)=>{let{label:m,value:h}=o.data;if(c.getShowData())return`${m} [${h}]`;return m});let j=Math.max(...w.selectAll("text").nodes().map((o)=>o?.getBoundingClientRect().width??0)),W=v+E+l+f+j;x.attr("viewBox",`0 0 ${W} ${d}`),X(x,d,W,_.useMaxWidth)},"draw"),pe={draw:de},xe={parser:ne,db:R,renderer:pe,styles:le};export{xe as diagram};
