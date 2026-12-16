import"./bin-2zn4pqpp.mjs";import{e,n,C,q,A,R,I,L,D,O,N,s,Qt,bm,xt,fe,ie}from"./bin-m3g0zbh7.mjs";import{Ze}from"./bin-fhhr8afz.mjs";import{Oe}from"./bin-9c9rqwpr.mjs";import{pi}from"./bin-cjs8z45b.mjs";import"./bin-qyacxmps.mjs";import"./bin-a2me0esq.mjs";var P=C.pie,T={sections:new Map,showData:!1,config:P},{sections:S,showData:_}=T,X=structuredClone(P),Y=e(()=>structuredClone(X),"getConfig"),ee=e(()=>{S=new Map,_=T.showData,A()},"clear"),te=e(({label:t,value:a})=>{if(!S.has(t))S.set(t,a),n.debug(`added new section: ${t}, with value: ${a}`)},"addSection"),ae=e(()=>S,"getSections"),re=e((t)=>{_=t},"setShowData"),oe=e(()=>_,"getShowData"),B={getConfig:Y,clear:ee,setDiagramTitle:O,getDiagramTitle:N,setAccTitle:R,getAccTitle:I,setAccDescription:L,getAccDescription:D,addSection:te,getSections:ae,setShowData:re,getShowData:oe},ne=e((t,a)=>{Ze(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),se={parse:e(async(t)=>{let a=await Oe("pie",t);n.debug(a),ne(a,B)},"parse")},le=e((t)=>`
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
`,"getStyles"),ce=le,de=e((t)=>{let a=[...t.entries()].map((o)=>({label:o[0],value:o[1]})).sort((o,c)=>c.value-o.value);return bm().value((o)=>o.value)(a)},"createPieArcs"),pe=e((t,a,U,o)=>{n.debug(`rendering pie chart
`+t);let c=o.db,E=s(),b=fe(c.getConfig(),E.pie),k=40,l=18,f=4,d=450,v=d,x=ie(a),p=x.append("g");p.attr("transform","translate("+v/2+","+d/2+")");let{themeVariables:r}=E,[z]=xt(r.pieOuterStrokeWidth);z??=2;let F=b.textPosition,u=Math.min(v,d)/2-k,V=Qt().innerRadius(0).outerRadius(u),Z=Qt().innerRadius(u*F).outerRadius(u*F);p.append("circle").attr("cx",0).attr("cy",0).attr("r",u+z/2).attr("class","pieOuterCircle");let G=c.getSections(),w=de(G),j=[r.pie1,r.pie2,r.pie3,r.pie4,r.pie5,r.pie6,r.pie7,r.pie8,r.pie9,r.pie10,r.pie11,r.pie12],g=pi(j);p.selectAll("mySlices").data(w).enter().append("path").attr("d",V).attr("fill",(i)=>g(i.data.label)).attr("class","pieCircle");let W=0;G.forEach((i)=>{W+=i}),p.selectAll("mySlices").data(w).enter().append("text").text((i)=>(i.data.value/W*100).toFixed(0)+"%").attr("transform",(i)=>"translate("+Z.centroid(i)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(c.getDiagramTitle()).attr("x",0).attr("y",-(d-50)/2).attr("class","pieTitleText");let y=p.selectAll(".legend").data(g.domain()).enter().append("g").attr("class","legend").attr("transform",(i,m)=>{let h=l+f,J=h*g.domain().length/2,K=12*l,Q=m*h-J;return"translate("+K+","+Q+")"});y.append("rect").attr("width",l).attr("height",l).style("fill",g).style("stroke",g),y.data(w).append("text").attr("x",l+f).attr("y",l-f).text((i)=>{let{label:m,value:h}=i.data;if(c.getShowData())return`${m} [${h}]`;return m});let H=Math.max(...y.selectAll("text").nodes().map((i)=>i?.getBoundingClientRect().width??0)),M=v+k+l+f+H;x.attr("viewBox",`0 0 ${M} ${d}`),q(x,d,M,b.useMaxWidth)},"draw"),ge={draw:pe},Ce={parser:se,db:B,renderer:ge,styles:ce};export{Ce as diagram};
