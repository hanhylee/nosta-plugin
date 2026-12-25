import"./bin-srywkf4h.mjs";import{e,i,D,K,I,N,O,P,F,H,z,s,Cr,n0,Ft,ve,ce}from"./bin-d8tqrt8r.mjs";import{ft}from"./bin-h88z95cf.mjs";import{ze}from"./bin-7cqyte1x.mjs";import{da}from"./bin-xd5r10y7.mjs";import"./bin-b6058rhj.mjs";import"./bin-n3609ek5.mjs";var R=D.pie,y={sections:new Map,showData:!1,config:R},{sections:S,showData:T}=y,X=structuredClone(R),Y=e(()=>structuredClone(X),"getConfig"),ee=e(()=>{S=new Map,T=y.showData,I()},"clear"),te=e(({label:t,value:a})=>{if(!S.has(t))S.set(t,a),i.debug(`added new section: ${t}, with value: ${a}`)},"addSection"),ae=e(()=>S,"getSections"),re=e((t)=>{T=t},"setShowData"),ie=e(()=>T,"getShowData"),L={getConfig:Y,clear:ee,setDiagramTitle:H,getDiagramTitle:z,setAccTitle:N,getAccTitle:O,setAccDescription:P,getAccDescription:F,addSection:te,getSections:ae,setShowData:re,getShowData:ie},oe=e((t,a)=>{ft(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),ne={parse:e(async(t)=>{let a=await ze("pie",t);i.debug(a),oe(a,L)},"parse")},se=e((t)=>`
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
`,"getStyles"),le=se,de=e((t)=>{let a=[...t.entries()].map((n)=>({label:n[0],value:n[1]})).sort((n,c)=>c.value-n.value);return n0().value((n)=>n.value)(a)},"createPieArcs"),pe=e((t,a,B,n)=>{i.debug(`rendering pie chart
`+t);let c=n.db,A=s(),_=ve(c.getConfig(),A.pie),E=40,l=18,f=4,d=450,v=d,x=ce(a),p=x.append("g");p.attr("transform","translate("+v/2+","+d/2+")");let{themeVariables:r}=A,[b]=Ft(r.pieOuterStrokeWidth);b??=2;let k=_.textPosition,u=Math.min(v,d)/2-E,U=Cr().innerRadius(0).outerRadius(u),V=Cr().innerRadius(u*k).outerRadius(u*k);p.append("circle").attr("cx",0).attr("cy",0).attr("r",u+b/2).attr("class","pieOuterCircle");let G=c.getSections(),C=de(G),Z=[r.pie1,r.pie2,r.pie3,r.pie4,r.pie5,r.pie6,r.pie7,r.pie8,r.pie9,r.pie10,r.pie11,r.pie12],g=da(Z);p.selectAll("mySlices").data(C).enter().append("path").attr("d",U).attr("fill",(o)=>g(o.data.label)).attr("class","pieCircle");let W=0;G.forEach((o)=>{W+=o}),p.selectAll("mySlices").data(C).enter().append("text").text((o)=>(o.data.value/W*100).toFixed(0)+"%").attr("transform",(o)=>"translate("+V.centroid(o)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(c.getDiagramTitle()).attr("x",0).attr("y",-(d-50)/2).attr("class","pieTitleText");let w=p.selectAll(".legend").data(g.domain()).enter().append("g").attr("class","legend").attr("transform",(o,m)=>{let h=l+f,q=h*g.domain().length/2,J=12*l,Q=m*h-q;return"translate("+J+","+Q+")"});w.append("rect").attr("width",l).attr("height",l).style("fill",g).style("stroke",g),w.data(C).append("text").attr("x",l+f).attr("y",l-f).text((o)=>{let{label:m,value:h}=o.data;if(c.getShowData())return`${m} [${h}]`;return m});let j=Math.max(...w.selectAll("text").nodes().map((o)=>o?.getBoundingClientRect().width??0)),M=v+E+l+f+j;x.attr("viewBox",`0 0 ${M} ${d}`),K(x,d,M,_.useMaxWidth)},"draw"),ge={draw:pe},Ce={parser:ne,db:L,renderer:ge,styles:le};export{Ce as diagram};
