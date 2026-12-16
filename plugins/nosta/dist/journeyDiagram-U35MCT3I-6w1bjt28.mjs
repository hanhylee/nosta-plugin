import"./bin-2zn4pqpp.mjs";import{e,q,A,R,I,L,D,O,N,s,d,Qt}from"./bin-m3g0zbh7.mjs";import{Yr,zs,um,qt}from"./bin-zmc4r3e3.mjs";var it=function(){var t=e(function(x,i,l,o){for(l=l||{},o=x.length;o--;l[x[o]]=i);return l},"o"),r=[6,8,10,11,12,14,16,17,18],a=[1,9],h=[1,10],n=[1,11],y=[1,12],u=[1,13],m=[1,14],f={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,journey:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NEWLINE:10,title:11,acc_title:12,acc_title_value:13,acc_descr:14,acc_descr_value:15,acc_descr_multiline_value:16,section:17,taskName:18,taskData:19,$accept:0,$end:1},terminals_:{2:"error",4:"journey",6:"EOF",8:"SPACE",10:"NEWLINE",11:"title",12:"acc_title",13:"acc_title_value",14:"acc_descr",15:"acc_descr_value",16:"acc_descr_multiline_value",17:"section",18:"taskName",19:"taskData"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,2]],performAction:e(function(i,l,o,p,g,c,E){var v=c.length-1;switch(g){case 1:return c[v-1];case 2:this.$=[];break;case 3:c[v-1].push(c[v]),this.$=c[v-1];break;case 4:case 5:this.$=c[v];break;case 6:case 7:this.$=[];break;case 8:p.setDiagramTitle(c[v].substr(6)),this.$=c[v].substr(6);break;case 9:this.$=c[v].trim(),p.setAccTitle(this.$);break;case 10:case 11:this.$=c[v].trim(),p.setAccDescription(this.$);break;case 12:p.addSection(c[v].substr(8)),this.$=c[v].substr(8);break;case 13:p.addTask(c[v-1],c[v]),this.$="task";break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(r,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:a,12:h,14:n,16:y,17:u,18:m},t(r,[2,7],{1:[2,1]}),t(r,[2,3]),{9:15,11:a,12:h,14:n,16:y,17:u,18:m},t(r,[2,5]),t(r,[2,6]),t(r,[2,8]),{13:[1,16]},{15:[1,17]},t(r,[2,11]),t(r,[2,12]),{19:[1,18]},t(r,[2,4]),t(r,[2,9]),t(r,[2,10]),t(r,[2,13])],defaultActions:{},parseError:e(function(i,l){if(l.recoverable)this.trace(i);else{var o=Error(i);throw o.hash=l,o}},"parseError"),parse:e(function(i){var l=this,o=[0],p=[],g=[null],c=[],E=this.table,v="",X=0,at=0,lt=0,_t=2,ot=1,bt=c.slice.call(arguments,1),b=Object.create(this.lexer),V={yy:{}};for(var J in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,J))V.yy[J]=this.yy[J];if(b.setInput(i,V.yy),V.yy.lexer=b,V.yy.parser=this,typeof b.yylloc>"u")b.yylloc={};var K=b.yylloc;c.push(K);var vt=b.options&&b.options.ranges;if(typeof V.yy.parseError==="function")this.parseError=V.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function wt(S){o.length=o.length-2*S,g.length=g.length-S,c.length=c.length-S}e(wt,"popStack");function ct(){var S=p.pop()||b.lex()||ot;if(typeof S!=="number"){if(S instanceof Array)p=S,S=p.pop();S=l.symbols_[S]||S}return S}e(ct,"lex");var w,Q,F,T,Wt,tt,j={},H,P,ht,U;while(!0){if(F=o[o.length-1],this.defaultActions[F])T=this.defaultActions[F];else{if(w===null||typeof w>"u")w=ct();T=E[F]&&E[F][w]}if(typeof T>"u"||!T.length||!T[0]){var et="";U=[];for(H in E[F])if(this.terminals_[H]&&H>_t)U.push("'"+this.terminals_[H]+"'");if(b.showPosition)et="Parse error on line "+(X+1)+`:
`+b.showPosition()+`
Expecting `+U.join(", ")+", got '"+(this.terminals_[w]||w)+"'";else et="Parse error on line "+(X+1)+": Unexpected "+(w==ot?"end of input":"'"+(this.terminals_[w]||w)+"'");this.parseError(et,{text:b.match,token:this.terminals_[w]||w,line:b.yylineno,loc:K,expected:U})}if(T[0]instanceof Array&&T.length>1)throw Error("Parse Error: multiple actions possible at state: "+F+", token: "+w);switch(T[0]){case 1:if(o.push(w),g.push(b.yytext),c.push(b.yylloc),o.push(T[1]),w=null,!Q){if(at=b.yyleng,v=b.yytext,X=b.yylineno,K=b.yylloc,lt>0)lt--}else w=Q,Q=null;break;case 2:if(P=this.productions_[T[1]][1],j.$=g[g.length-P],j._$={first_line:c[c.length-(P||1)].first_line,last_line:c[c.length-1].last_line,first_column:c[c.length-(P||1)].first_column,last_column:c[c.length-1].last_column},vt)j._$.range=[c[c.length-(P||1)].range[0],c[c.length-1].range[1]];if(tt=this.performAction.apply(j,[v,at,X,V.yy,T[1],g,c].concat(bt)),typeof tt<"u")return tt;if(P)o=o.slice(0,-1*P*2),g=g.slice(0,-1*P),c=c.slice(0,-1*P);o.push(this.productions_[T[1]][0]),g.push(j.$),c.push(j._$),ht=E[o[o.length-2]][o[o.length-1]],o.push(ht);break;case 3:return!0}}return!0},"parse")},_=function(){var x={EOF:1,parseError:e(function(l,o){if(this.yy.parser)this.yy.parser.parseError(l,o);else throw Error(l)},"parseError"),setInput:e(function(i,l){if(this.yy=l||this.yy||{},this._input=i,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var i=this._input[0];this.yytext+=i,this.yyleng++,this.offset++,this.match+=i,this.matched+=i;var l=i.match(/(?:\r\n?|\n).*/g);if(l)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),i},"input"),unput:e(function(i){var l=i.length,o=i.split(/(?:\r\n?|\n)/g);this._input=i+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-l),this.offset-=l;var p=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),o.length-1)this.yylineno-=o.length-1;var g=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:o?(o.length===p.length?this.yylloc.first_column:0)+p[p.length-o.length].length-o[0].length:this.yylloc.first_column-l},this.options.ranges)this.yylloc.range=[g[0],g[0]+this.yyleng-l];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(i){this.unput(this.match.slice(i))},"less"),pastInput:e(function(){var i=this.matched.substr(0,this.matched.length-this.match.length);return(i.length>20?"...":"")+i.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var i=this.match;if(i.length<20)i+=this._input.substr(0,20-i.length);return(i.substr(0,20)+(i.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var i=this.pastInput(),l=Array(i.length+1).join("-");return i+this.upcomingInput()+`
`+l+"^"},"showPosition"),test_match:e(function(i,l){var o,p,g;if(this.options.backtrack_lexer){if(g={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)g.yylloc.range=this.yylloc.range.slice(0)}if(p=i[0].match(/(?:\r\n?|\n).*/g),p)this.yylineno+=p.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:p?p[p.length-1].length-p[p.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+i[0].length},this.yytext+=i[0],this.match+=i[0],this.matches=i,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(i[0].length),this.matched+=i[0],o=this.performAction.call(this,this.yy,this,l,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(o)return o;else if(this._backtrack){for(var c in g)this[c]=g[c];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var i,l,o,p;if(!this._more)this.yytext="",this.match="";var g=this._currentRules();for(var c=0;c<g.length;c++)if(o=this._input.match(this.rules[g[c]]),o&&(!l||o[0].length>l[0].length)){if(l=o,p=c,this.options.backtrack_lexer)if(i=this.test_match(o,g[c]),i!==!1)return i;else if(this._backtrack){l=!1;continue}else return!1;else if(!this.options.flex)break}if(l){if(i=this.test_match(l,g[p]),i!==!1)return i;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var l=this.next();if(l)return l;else return this.lex()},"lex"),begin:e(function(l){this.conditionStack.push(l)},"begin"),popState:e(function(){var l=this.conditionStack.length-1;if(l>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(l){if(l=this.conditionStack.length-1-Math.abs(l||0),l>=0)return this.conditionStack[l];else return"INITIAL"},"topState"),pushState:e(function(l){this.begin(l)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(l,o,p,g){var c=g;switch(p){case 0:break;case 1:break;case 2:return 10;case 3:break;case 4:break;case 5:return 4;case 6:return 11;case 7:return this.begin("acc_title"),12;break;case 8:return this.popState(),"acc_title_value";break;case 9:return this.begin("acc_descr"),14;break;case 10:return this.popState(),"acc_descr_value";break;case 11:this.begin("acc_descr_multiline");break;case 12:this.popState();break;case 13:return"acc_descr_multiline_value";case 14:return 17;case 15:return 18;case 16:return 19;case 17:return":";case 18:return 6;case 19:return"INVALID"}},"anonymous"),rules:[/^(?:%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:#[^\n]*)/i,/^(?:journey\b)/i,/^(?:title\s[^#\n;]+)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:section\s[^#:\n;]+)/i,/^(?:[^#:\n;]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[12,13],inclusive:!1},acc_descr:{rules:[10],inclusive:!1},acc_title:{rules:[8],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,9,11,14,15,16,17,18,19],inclusive:!0}}};return x}();f.lexer=_;function k(){this.yy={}}return e(k,"Parser"),k.prototype=f,f.Parser=k,new k}();it.parser=it;var Tt=it,z="",nt=[],Y=[],G=[],St=e(function(){nt.length=0,Y.length=0,z="",G.length=0,A()},"clear"),$t=e(function(t){z=t,nt.push(t)},"addSection"),Mt=e(function(){return nt},"getSections"),Et=e(function(){let t=ut(),r=100,a=0;while(!t&&a<r)t=ut(),a++;return Y.push(...G),Y},"getTasks"),Pt=e(function(){let t=[];return Y.forEach((a)=>{if(a.people)t.push(...a.people)}),[...new Set(t)].sort()},"updateActors"),It=e(function(t,r){let a=r.substr(1).split(":"),h=0,n=[];if(a.length===1)h=Number(a[0]),n=[];else h=Number(a[0]),n=a[1].split(",");let y=n.map((m)=>m.trim()),u={section:z,type:z,people:y,task:t,score:h};G.push(u)},"addTask"),At=e(function(t){let r={section:z,type:z,description:t,task:t,classes:[]};Y.push(r)},"addTaskOrg"),ut=e(function(){let t=e(function(a){return G[a].processed},"compileTask"),r=!0;for(let[a,h]of G.entries())t(a),r=r&&h.processed;return r},"compileTasks"),Ct=e(function(){return Pt()},"getActors"),yt={getConfig:e(()=>s().journey,"getConfig"),clear:St,setDiagramTitle:O,getDiagramTitle:N,setAccTitle:R,getAccTitle:I,setAccDescription:L,getAccDescription:D,addSection:$t,getSections:Mt,getTasks:Et,addTask:It,addTaskOrg:At,getActors:Ct},Vt=e((t)=>`.label {
    font-family: ${t.fontFamily};
    color: ${t.textColor};
  }
  .mouth {
    stroke: #666;
  }

  line {
    stroke: ${t.textColor}
  }

  .legend {
    fill: ${t.textColor};
    font-family: ${t.fontFamily};
  }

  .label text {
    fill: #333;
  }
  .label {
    color: ${t.textColor}
  }

  .face {
    ${t.faceColor?`fill: ${t.faceColor}`:"fill: #FFF8DC"};
    stroke: #999;
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${t.mainBkg};
    stroke: ${t.nodeBorder};
    stroke-width: 1px;
  }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${t.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${t.lineColor};
    stroke-width: 1.5px;
  }

  .flowchart-link {
    stroke: ${t.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${t.edgeLabelBackground};
    rect {
      opacity: 0.5;
    }
    text-align: center;
  }

  .cluster rect {
  }

  .cluster text {
    fill: ${t.titleColor};
  }

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${t.fontFamily};
    font-size: 12px;
    background: ${t.tertiaryColor};
    border: 1px solid ${t.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .task-type-0, .section-type-0  {
    ${t.fillType0?`fill: ${t.fillType0}`:""};
  }
  .task-type-1, .section-type-1  {
    ${t.fillType0?`fill: ${t.fillType1}`:""};
  }
  .task-type-2, .section-type-2  {
    ${t.fillType0?`fill: ${t.fillType2}`:""};
  }
  .task-type-3, .section-type-3  {
    ${t.fillType0?`fill: ${t.fillType3}`:""};
  }
  .task-type-4, .section-type-4  {
    ${t.fillType0?`fill: ${t.fillType4}`:""};
  }
  .task-type-5, .section-type-5  {
    ${t.fillType0?`fill: ${t.fillType5}`:""};
  }
  .task-type-6, .section-type-6  {
    ${t.fillType0?`fill: ${t.fillType6}`:""};
  }
  .task-type-7, .section-type-7  {
    ${t.fillType0?`fill: ${t.fillType7}`:""};
  }

  .actor-0 {
    ${t.actor0?`fill: ${t.actor0}`:""};
  }
  .actor-1 {
    ${t.actor1?`fill: ${t.actor1}`:""};
  }
  .actor-2 {
    ${t.actor2?`fill: ${t.actor2}`:""};
  }
  .actor-3 {
    ${t.actor3?`fill: ${t.actor3}`:""};
  }
  .actor-4 {
    ${t.actor4?`fill: ${t.actor4}`:""};
  }
  .actor-5 {
    ${t.actor5?`fill: ${t.actor5}`:""};
  }
`,"getStyles"),Ft=Vt,st=e(function(t,r){return Yr(t,r)},"drawRect"),Rt=e(function(t,r){let h=t.append("circle").attr("cx",r.cx).attr("cy",r.cy).attr("class","face").attr("r",15).attr("stroke-width",2).attr("overflow","visible"),n=t.append("g");n.append("circle").attr("cx",r.cx-5).attr("cy",r.cy-5).attr("r",1.5).attr("stroke-width",2).attr("fill","#666").attr("stroke","#666"),n.append("circle").attr("cx",r.cx+5).attr("cy",r.cy-5).attr("r",1.5).attr("stroke-width",2).attr("fill","#666").attr("stroke","#666");function y(f){let _=Qt().startAngle(Math.PI/2).endAngle(3*(Math.PI/2)).innerRadius(7.5).outerRadius(6.8181818181818175);f.append("path").attr("class","mouth").attr("d",_).attr("transform","translate("+r.cx+","+(r.cy+2)+")")}e(y,"smile");function u(f){let _=Qt().startAngle(3*Math.PI/2).endAngle(5*(Math.PI/2)).innerRadius(7.5).outerRadius(6.8181818181818175);f.append("path").attr("class","mouth").attr("d",_).attr("transform","translate("+r.cx+","+(r.cy+7)+")")}e(u,"sad");function m(f){f.append("line").attr("class","mouth").attr("stroke",2).attr("x1",r.cx-5).attr("y1",r.cy+7).attr("x2",r.cx+5).attr("y2",r.cy+7).attr("class","mouth").attr("stroke-width","1px").attr("stroke","#666")}if(e(m,"ambivalent"),r.score>3)y(n);else if(r.score<3)u(n);else m(n);return h},"drawFace"),gt=e(function(t,r){let a=t.append("circle");if(a.attr("cx",r.cx),a.attr("cy",r.cy),a.attr("class","actor-"+r.pos),a.attr("fill",r.fill),a.attr("stroke",r.stroke),a.attr("r",r.r),a.class!==void 0)a.attr("class",a.class);if(r.title!==void 0)a.append("title").text(r.title);return a},"drawCircle"),mt=e(function(t,r){return um(t,r)},"drawText"),Lt=e(function(t,r){function a(n,y,u,m,f){return n+","+y+" "+(n+u)+","+y+" "+(n+u)+","+(y+m-f)+" "+(n+u-f*1.2)+","+(y+m)+" "+n+","+(y+m)}e(a,"genPoints");let h=t.append("polygon");h.attr("points",a(r.x,r.y,50,20,7)),h.attr("class","labelBox"),r.y=r.y+r.labelMargin,r.x=r.x+0.5*r.labelMargin,mt(t,r)},"drawLabel"),Bt=e(function(t,r,a){let h=t.append("g"),n=qt();n.x=r.x,n.y=r.y,n.fill=r.fill,n.width=a.width*r.taskCount+a.diagramMarginX*(r.taskCount-1),n.height=a.height,n.class="journey-section section-type-"+r.num,n.rx=3,n.ry=3,st(h,n),xt(a)(r.text,h,n.x,n.y,n.width,n.height,{class:"journey-section section-type-"+r.num},a,r.colour)},"drawSection"),dt=-1,Nt=e(function(t,r,a){let h=r.x+a.width/2,n=t.append("g");dt++;let y=450;n.append("line").attr("id","task"+dt).attr("x1",h).attr("y1",r.y).attr("x2",h).attr("y2",y).attr("class","task-line").attr("stroke-width","1px").attr("stroke-dasharray","4 2").attr("stroke","#666"),Rt(n,{cx:h,cy:300+(5-r.score)*30,score:r.score});let u=qt();u.x=r.x,u.y=r.y,u.fill=r.fill,u.width=a.width,u.height=a.height,u.class="task task-type-"+r.num,u.rx=3,u.ry=3,st(n,u);let m=r.x+14;r.people.forEach((f)=>{let _=r.actors[f].color,k={cx:m,cy:r.y,r:7,fill:_,stroke:"#000",title:f,pos:r.actors[f].position};gt(n,k),m+=10}),xt(a)(r.task,n,u.x,u.y,u.width,u.height,{class:"task"},a,r.colour)},"drawTask"),jt=e(function(t,r){zs(t,r)},"drawBackgroundRect"),xt=function(){function t(n,y,u,m,f,_,k,x){let i=y.append("text").attr("x",u+f/2).attr("y",m+_/2+5).style("font-color",x).style("text-anchor","middle").text(n);h(i,k)}e(t,"byText");function r(n,y,u,m,f,_,k,x,i){let{taskFontSize:l,taskFontFamily:o}=x,p=n.split(/<br\s*\/?>/gi);for(let g=0;g<p.length;g++){let c=g*l-l*(p.length-1)/2,E=y.append("text").attr("x",u+f/2).attr("y",m).attr("fill",i).style("text-anchor","middle").style("font-size",l).style("font-family",o);E.append("tspan").attr("x",u+f/2).attr("dy",c).text(p[g]),E.attr("y",m+_/2).attr("dominant-baseline","central").attr("alignment-baseline","central"),h(E,k)}}e(r,"byTspan");function a(n,y,u,m,f,_,k,x){let i=y.append("switch"),o=i.append("foreignObject").attr("x",u).attr("y",m).attr("width",f).attr("height",_).attr("position","fixed").append("xhtml:div").style("display","table").style("height","100%").style("width","100%");o.append("div").attr("class","label").style("display","table-cell").style("text-align","center").style("vertical-align","middle").text(n),r(n,i,u,m,f,_,k,x),h(o,k)}e(a,"byFo");function h(n,y){for(let u in y)if(u in y)n.attr(u,y[u])}return e(h,"_setTextAttrs"),function(n){return n.textPlacement==="fo"?a:n.textPlacement==="old"?t:r}}(),zt=e(function(t){t.append("defs").append("marker").attr("id","arrowhead").attr("refX",5).attr("refY",2).attr("markerWidth",6).attr("markerHeight",4).attr("orient","auto").append("path").attr("d","M 0,0 V 4 L6,2 Z")},"initGraphics"),W={drawRect:st,drawCircle:gt,drawSection:Bt,drawText:mt,drawLabel:Lt,drawTask:Nt,drawBackgroundRect:jt,initGraphics:zt},Ot=e(function(t){Object.keys(t).forEach(function(a){Z[a]=t[a]})},"setConf"),C={};function kt(t){let r=s().journey,a=60;Object.keys(C).forEach((h)=>{let n=C[h].color,y={cx:20,cy:a,r:7,fill:n,stroke:"#000",pos:C[h].position};W.drawCircle(t,y);let u={x:40,y:a+7,fill:"#666",text:h,textMargin:r.boxTextMargin|5};W.drawText(t,u),a+=20})}e(kt,"drawActorLegend");var Z=s().journey,B=Z.leftMargin,Yt=e(function(t,r,a,h){let n=s().journey,y=s().securityLevel,u;if(y==="sandbox")u=d("#i"+r);let m=y==="sandbox"?d(u.nodes()[0].contentDocument.body):d("body");M.init();let f=m.select("#"+r);W.initGraphics(f);let _=h.db.getTasks(),k=h.db.getDiagramTitle(),x=h.db.getActors();for(let c in C)delete C[c];let i=0;x.forEach((c)=>{C[c]={color:n.actorColours[i%n.actorColours.length],position:i},i++}),kt(f),M.insert(0,0,B,Object.keys(C).length*50),Gt(f,_,0);let l=M.getBounds();if(k)f.append("text").text(k).attr("x",B).attr("font-size","4ex").attr("font-weight","bold").attr("y",25);let o=l.stopy-l.starty+2*n.diagramMarginY,p=B+l.stopx+2*n.diagramMarginX;q(f,o,p,n.useMaxWidth),f.append("line").attr("x1",B).attr("y1",n.height*4).attr("x2",p-B-4).attr("y2",n.height*4).attr("stroke-width",4).attr("stroke","black").attr("marker-end","url(#arrowhead)");let g=k?70:0;f.attr("viewBox",`${l.startx} -25 ${p} ${o+g}`),f.attr("preserveAspectRatio","xMinYMin meet"),f.attr("height",o+g+25)},"draw"),M={data:{startx:void 0,stopx:void 0,starty:void 0,stopy:void 0},verticalPos:0,sequenceItems:[],init:e(function(){this.sequenceItems=[],this.data={startx:void 0,stopx:void 0,starty:void 0,stopy:void 0},this.verticalPos=0},"init"),updateVal:e(function(t,r,a,h){if(t[r]===void 0)t[r]=a;else t[r]=h(a,t[r])},"updateVal"),updateBounds:e(function(t,r,a,h){let n=s().journey,y=this,u=0;function m(f){return e(function(k){u++;let x=y.sequenceItems.length-u+1;if(y.updateVal(k,"starty",r-x*n.boxMargin,Math.min),y.updateVal(k,"stopy",h+x*n.boxMargin,Math.max),y.updateVal(M.data,"startx",t-x*n.boxMargin,Math.min),y.updateVal(M.data,"stopx",a+x*n.boxMargin,Math.max),f!=="activation")y.updateVal(k,"startx",t-x*n.boxMargin,Math.min),y.updateVal(k,"stopx",a+x*n.boxMargin,Math.max),y.updateVal(M.data,"starty",r-x*n.boxMargin,Math.min),y.updateVal(M.data,"stopy",h+x*n.boxMargin,Math.max)},"updateItemBounds")}e(m,"updateFn"),this.sequenceItems.forEach(m())},"updateBounds"),insert:e(function(t,r,a,h){let n=Math.min(t,a),y=Math.max(t,a),u=Math.min(r,h),m=Math.max(r,h);this.updateVal(M.data,"startx",n,Math.min),this.updateVal(M.data,"starty",u,Math.min),this.updateVal(M.data,"stopx",y,Math.max),this.updateVal(M.data,"stopy",m,Math.max),this.updateBounds(n,u,y,m)},"insert"),bumpVerticalPos:e(function(t){this.verticalPos=this.verticalPos+t,this.data.stopy=this.verticalPos},"bumpVerticalPos"),getVerticalPos:e(function(){return this.verticalPos},"getVerticalPos"),getBounds:e(function(){return this.data},"getBounds")},{sectionFills:rt,sectionColours:pt}=Z,Gt=e(function(t,r,a){let h=s().journey,n="",y=h.height*2+h.diagramMarginY,u=a+y,m=0,f="#CCC",_="black",k=0;for(let[x,i]of r.entries()){if(n!==i.section){f=rt[m%rt.length],k=m%rt.length,_=pt[m%pt.length];let o=0,p=i.section;for(let c=x;c<r.length;c++)if(r[c].section==p)o=o+1;else break;let g={x:x*h.taskMargin+x*h.width+B,y:50,text:i.section,fill:f,num:k,colour:_,taskCount:o};W.drawSection(t,g,h),n=i.section,m++}let l=i.people.reduce((o,p)=>{if(C[p])o[p]=C[p];return o},{});i.x=x*h.taskMargin+x*h.width+B,i.y=u,i.width=h.diagramMarginX,i.height=h.diagramMarginY,i.colour=_,i.fill=f,i.num=k,i.actors=l,W.drawTask(t,i,h),M.insert(i.x,i.y,i.x+i.width+h.taskMargin,450)}},"drawTasks"),ft={setConf:Ot,draw:Yt},Jt={parser:Tt,db:yt,renderer:ft,styles:Ft,init:e((t)=>{ft.setConf(t.journey),yt.clear()},"init")};export{Jt as diagram};
