import"./bin-e3527rg0.mjs";import{e,n,R,V,C,I,D,N,O,P,M,o,dr,Zm,At,ge,ce}from"./bin-ejt7ewwq.mjs";import{it}from"./bin-31dnmjnv.mjs";import{Pe}from"./bin-zcfc5awx.mjs";import{Ni}from"./bin-sgd72f27.mjs";import"./bin-d193dhgf.mjs";import"./bin-ns7c30s4.mjs";var L=R.pie,T={sections:new Map,showData:!1,config:L},{sections:S,showData:A}=T,X=structuredClone(L),Y=e(()=>structuredClone(X),"getConfig"),ee=e(()=>{S=new Map,A=T.showData,C()},"clear"),te=e(({label:t,value:a})=>{if(!S.has(t))S.set(t,a),n.debug(`added new section: ${t}, with value: ${a}`)},"addSection"),ae=e(()=>S,"getSections"),re=e((t)=>{A=t},"setShowData"),ie=e(()=>A,"getShowData"),B={getConfig:Y,clear:ee,setDiagramTitle:P,getDiagramTitle:M,setAccTitle:I,getAccTitle:D,setAccDescription:N,getAccDescription:O,addSection:te,getSections:ae,setShowData:re,getShowData:ie},oe=e((t,a)=>{it(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),ne={parse:e(async(t)=>{let a=await Pe("pie",t);n.debug(a),oe(a,B)},"parse")},se=e((t)=>`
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
`,"getStyles"),le=se,de=e((t)=>{let a=[...t.entries()].map((s)=>({label:s[0],value:s[1]})).sort((s,c)=>c.value-s.value);return Zm().value((s)=>s.value)(a)},"createPieArcs"),pe=e((t,a,U,s)=>{n.debug(`rendering pie chart
`+t);let c=s.db,_=o(),E=ge(c.getConfig(),_.pie),b=40,l=18,f=4,d=450,v=d,x=ce(a),p=x.append("g");p.attr("transform","translate("+v/2+","+d/2+")");let{themeVariables:r}=_,[k]=At(r.pieOuterStrokeWidth);k??=2;let z=E.textPosition,u=Math.min(v,d)/2-b,Z=dr().innerRadius(0).outerRadius(u),j=dr().innerRadius(u*z).outerRadius(u*z);p.append("circle").attr("cx",0).attr("cy",0).attr("r",u+k/2).attr("class","pieOuterCircle");let F=c.getSections(),w=de(F),q=[r.pie1,r.pie2,r.pie3,r.pie4,r.pie5,r.pie6,r.pie7,r.pie8,r.pie9,r.pie10,r.pie11,r.pie12],g=Ni(q);p.selectAll("mySlices").data(w).enter().append("path").attr("d",Z).attr("fill",(i)=>g(i.data.label)).attr("class","pieCircle");let G=0;F.forEach((i)=>{G+=i}),p.selectAll("mySlices").data(w).enter().append("text").text((i)=>(i.data.value/G*100).toFixed(0)+"%").attr("transform",(i)=>"translate("+j.centroid(i)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(c.getDiagramTitle()).attr("x",0).attr("y",-(d-50)/2).attr("class","pieTitleText");let y=p.selectAll(".legend").data(g.domain()).enter().append("g").attr("class","legend").attr("transform",(i,m)=>{let h=l+f,J=h*g.domain().length/2,K=12*l,Q=m*h-J;return"translate("+K+","+Q+")"});y.append("rect").attr("width",l).attr("height",l).style("fill",g).style("stroke",g),y.data(w).append("text").attr("x",l+f).attr("y",l-f).text((i)=>{let{label:m,value:h}=i.data;if(c.getShowData())return`${m} [${h}]`;return m});let H=Math.max(...y.selectAll("text").nodes().map((i)=>i?.getBoundingClientRect().width??0)),W=v+b+l+f+H;x.attr("viewBox",`0 0 ${W} ${d}`),V(x,d,W,E.useMaxWidth)},"draw"),fe={draw:pe},Ce={parser:ne,db:B,renderer:fe,styles:le};export{Ce as diagram};
