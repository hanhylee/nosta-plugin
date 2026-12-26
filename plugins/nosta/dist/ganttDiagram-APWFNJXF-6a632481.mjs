import"./bin-1146ezr8.mjs";import{Pu,e,a,v,X,D,N,O,F,B,H,U,s,Kn,y,_}from"./bin-c1v8aawy.mjs";import{_g,Ag,Rg,ka,Cr,Ea,Ta,Qr,Ai,_a,Uf,Hf,Ln,jf,Wf,Aa,Co,Rr,Ig}from"./bin-r6j62g9d.mjs";import{S,x}from"./bin-fce55pdb.mjs";var me=x(function(Ht,Gt){(function(t,r){typeof Ht=="object"&&typeof Gt<"u"?Gt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_isoWeek=r()})(Ht,function(){var t="day";return function(r,o,l){var i=function(W){return W.add(4-W.isoWeekday(),t)},h=o.prototype;h.isoWeekYear=function(){return i(this).year()},h.isoWeek=function(W){if(!this.$utils().u(W))return this.add(7*(W-this.isoWeek()),t);var M,z,V,Q,P=i(this),I=(M=this.isoWeekYear(),z=this.$u,V=(z?l.utc:l)().year(M).startOf("year"),Q=4-V.isoWeekday(),V.isoWeekday()>4&&(Q+=7),V.add(Q,t));return P.diff(I,"week")+1},h.isoWeekday=function(W){return this.$utils().u(W)?this.day()||7:this.day(this.day()%7?W:W-7)};var m=h.startOf;h.startOf=function(W,M){var z=this.$utils(),V=!!z.u(M)||M;return z.p(W)==="isoweek"?V?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):m.bind(this)(W,M)}}})});var ye=x(function(Xt,qt){(function(t,r){typeof Xt=="object"&&typeof qt<"u"?qt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_customParseFormat=r()})(Xt,function(){var t={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},r=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,o=/\d/,l=/\d\d/,i=/\d\d?/,h=/\d*[^-_:/,()\s\d]+/,m={},W=function(T){return(T=+T)+(T>68?1900:2000)},M=function(T){return function(b){this[T]=+b}},z=[/[+-]\d\d:?(\d\d)?|Z/,function(T){(this.zone||(this.zone={})).offset=function(b){if(!b)return 0;if(b==="Z")return 0;var j=b.match(/([+-]|\d\d)/g),G=60*j[1]+(+j[2]||0);return G===0?0:j[0]==="+"?-G:G}(T)}],V=function(T){var b=m[T];return b&&(b.indexOf?b:b.s.concat(b.f))},Q=function(T,b){var j,G=m.meridiem;if(G){for(var rt=1;rt<=24;rt+=1)if(T.indexOf(G(rt,0,b))>-1){j=rt>12;break}}else j=T===(b?"pm":"PM");return j},P={A:[h,function(T){this.afternoon=Q(T,!1)}],a:[h,function(T){this.afternoon=Q(T,!0)}],Q:[o,function(T){this.month=3*(T-1)+1}],S:[o,function(T){this.milliseconds=100*+T}],SS:[l,function(T){this.milliseconds=10*+T}],SSS:[/\d{3}/,function(T){this.milliseconds=+T}],s:[i,M("seconds")],ss:[i,M("seconds")],m:[i,M("minutes")],mm:[i,M("minutes")],H:[i,M("hours")],h:[i,M("hours")],HH:[i,M("hours")],hh:[i,M("hours")],D:[i,M("day")],DD:[l,M("day")],Do:[h,function(T){var b=m.ordinal,j=T.match(/\d+/);if(this.day=j[0],b)for(var G=1;G<=31;G+=1)b(G).replace(/\[|\]/g,"")===T&&(this.day=G)}],w:[i,M("week")],ww:[l,M("week")],M:[i,M("month")],MM:[l,M("month")],MMM:[h,function(T){var b=V("months"),j=(V("monthsShort")||b.map(function(G){return G.slice(0,3)})).indexOf(T)+1;if(j<1)throw Error();this.month=j%12||j}],MMMM:[h,function(T){var b=V("months").indexOf(T)+1;if(b<1)throw Error();this.month=b%12||b}],Y:[/[+-]?\d+/,M("year")],YY:[l,function(T){this.year=W(T)}],YYYY:[/\d{4}/,M("year")],Z:z,ZZ:z};function I(T){var b,j;b=T,j=m&&m.formats;for(var G=(T=b.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(w,A,C){var E=C&&C.toUpperCase();return A||j[C]||t[C]||j[E].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(p,Y,u){return Y||u.slice(1)})})).match(r),rt=G.length,nt=0;nt<rt;nt+=1){var ct=G[nt],it=P[ct],et=it&&it[0],K=it&&it[1];G[nt]=K?{regex:et,parser:K}:ct.replace(/^\[|\]$/g,"")}return function(w){for(var A={},C=0,E=0;C<rt;C+=1){var p=G[C];if(typeof p=="string")E+=p.length;else{var{regex:Y,parser:u}=p,d=w.slice(E),g=Y.exec(d)[0];u.call(A,g),w=w.replace(g,"")}}return function(k){var L=k.afternoon;if(L!==void 0){var n=k.hours;L?n<12&&(k.hours+=12):n===12&&(k.hours=0),delete k.afternoon}}(A),A}}return function(T,b,j){j.p.customParseFormat=!0,T&&T.parseTwoDigitYear&&(W=T.parseTwoDigitYear);var G=b.prototype,rt=G.parse;G.parse=function(nt){var{date:ct,utc:it,args:et}=nt;this.$u=it;var K=et[1];if(typeof K=="string"){var w=et[2]===!0,A=et[3]===!0,C=w||A,E=et[2];A&&(E=et[2]),m=this.$locale(),!w&&E&&(m=j.Ls[E]),this.$d=function(d,g,k,L){try{if(["x","X"].indexOf(g)>-1)return new Date((g==="X"?1000:1)*d);var n=I(g)(d),{year:f,month:c,day:Z,hours:R,minutes:q,seconds:ot,milliseconds:J,zone:Tt,week:tt}=n,ft=new Date,gt=Z||(f||c?1:ft.getDate()),pt=f||ft.getFullYear(),xt=0;f&&!c||(xt=c>0?c-1:ft.getMonth());var wt,_t=R||0,at=q||0,vt=ot||0,ht=J||0;return Tt?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht+60*Tt.offset*1000)):k?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht)):(wt=new Date(pt,xt,gt,_t,at,vt,ht),tt&&(wt=L(wt).week(tt).toDate()),wt)}catch(lt){return new Date("")}}(ct,K,it,j),this.init(),E&&E!==!0&&(this.$L=this.locale(E).$L),C&&ct!=this.format(K)&&(this.$d=new Date("")),m={}}else if(K instanceof Array)for(var p=K.length,Y=1;Y<=p;Y+=1){et[1]=K[Y-1];var u=j.apply(this,et);if(u.isValid()){this.$d=u.$d,this.$L=u.$L,this.init();break}Y===p&&(this.$d=new Date(""))}else rt.call(this,nt)}}})});var ge=x(function(Ut,Zt){(function(t,r){typeof Ut=="object"&&typeof Zt<"u"?Zt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_advancedFormat=r()})(Ut,function(){return function(t,r){var o=r.prototype,l=o.format;o.format=function(i){var h=this,m=this.$locale();if(!this.isValid())return l.bind(this)(i);var W=this.$utils(),M=(i||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(z){switch(z){case"Q":return Math.ceil((h.$M+1)/3);case"Do":return m.ordinal(h.$D);case"gggg":return h.weekYear();case"GGGG":return h.isoWeekYear();case"wo":return m.ordinal(h.week(),"W");case"w":case"ww":return W.s(h.week(),z==="w"?1:2,"0");case"W":case"WW":return W.s(h.isoWeek(),z==="W"?1:2,"0");case"k":case"kk":return W.s(String(h.$H===0?24:h.$H),z==="k"?1:2,"0");case"X":return Math.floor(h.$d.getTime()/1000);case"x":return h.$d.getTime();case"z":return"["+h.offsetName()+"]";case"zzz":return"["+h.offsetName("long")+"]";default:return z}});return l.bind(this)(M)}}})});function Fe(t){return t}var Yt=1,Bt=2,jt=3,Ft=4,de=0.000001;function Ye(t){return"translate("+t+",0)"}function We(t){return"translate(0,"+t+")"}function Ve(t){return(r)=>+t(r)}function Oe(t,r){if(r=Math.max(0,t.bandwidth()-r*2)/2,t.round())r=Math.round(r);return(o)=>+t(o)+r}function ze(){return!this.__axis}function fe(t,r){var o=[],l=null,i=null,h=6,m=6,W=3,M=typeof window<"u"&&window.devicePixelRatio>1?0:0.5,z=t===Yt||t===Ft?-1:1,V=t===Ft||t===Bt?"x":"y",Q=t===Yt||t===jt?Ye:We;function P(I){var T=l==null?r.ticks?r.ticks.apply(r,o):r.domain():l,b=i==null?r.tickFormat?r.tickFormat.apply(r,o):Fe:i,j=Math.max(h,0)+W,G=r.range(),rt=+G[0]+M,nt=+G[G.length-1]+M,ct=(r.bandwidth?Oe:Ve)(r.copy(),M),it=I.selection?I.selection():I,et=it.selectAll(".domain").data([null]),K=it.selectAll(".tick").data(T,r).order(),w=K.exit(),A=K.enter().append("g").attr("class","tick"),C=K.select("line"),E=K.select("text");if(et=et.merge(et.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),K=K.merge(A),C=C.merge(A.append("line").attr("stroke","currentColor").attr(V+"2",z*h)),E=E.merge(A.append("text").attr("fill","currentColor").attr(V,z*j).attr("dy",t===Yt?"0em":t===jt?"0.71em":"0.32em")),I!==it)et=et.transition(I),K=K.transition(I),C=C.transition(I),E=E.transition(I),w=w.transition(I).attr("opacity",de).attr("transform",function(p){return isFinite(p=ct(p))?Q(p+M):this.getAttribute("transform")}),A.attr("opacity",de).attr("transform",function(p){var Y=this.parentNode.__axis;return Q((Y&&isFinite(Y=Y(p))?Y:ct(p))+M)});w.remove(),et.attr("d",t===Ft||t===Bt?m?"M"+z*m+","+rt+"H"+M+"V"+nt+"H"+z*m:"M"+M+","+rt+"V"+nt:m?"M"+rt+","+z*m+"V"+M+"H"+nt+"V"+z*m:"M"+rt+","+M+"H"+nt),K.attr("opacity",1).attr("transform",function(p){return Q(ct(p)+M)}),C.attr(V+"2",z*h),E.attr(V,z*j).text(b),it.filter(ze).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",t===Bt?"start":t===Ft?"end":"middle"),it.each(function(){this.__axis=ct})}return P.scale=function(I){return arguments.length?(r=I,P):r},P.ticks=function(){return o=Array.from(arguments),P},P.tickArguments=function(I){return arguments.length?(o=I==null?[]:Array.from(I),P):o.slice()},P.tickValues=function(I){return arguments.length?(l=I==null?null:Array.from(I),P):l&&l.slice()},P.tickFormat=function(I){return arguments.length?(i=I,P):i},P.tickSize=function(I){return arguments.length?(h=m=+I,P):h},P.tickSizeInner=function(I){return arguments.length?(h=+I,P):h},P.tickSizeOuter=function(I){return arguments.length?(m=+I,P):m},P.tickPadding=function(I){return arguments.length?(W=+I,P):W},P.offset=function(I){return arguments.length?(M=+I,P):M},P}function he(t){return fe(Yt,t)}function ke(t){return fe(jt,t)}var Te=S(Kn(),1),ut=S(Pu(),1),xe=S(me(),1),we=S(ye(),1),_e=S(ge(),1),Ot=S(Pu(),1);var Qt=function(){var t=e(function(Y,u,d,g){for(d=d||{},g=Y.length;g--;d[Y[g]]=u);return d},"o"),r=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],o=[1,26],l=[1,27],i=[1,28],h=[1,29],m=[1,30],W=[1,31],M=[1,32],z=[1,33],V=[1,34],Q=[1,9],P=[1,10],I=[1,11],T=[1,12],b=[1,13],j=[1,14],G=[1,15],rt=[1,16],nt=[1,19],ct=[1,20],it=[1,21],et=[1,22],K=[1,23],w=[1,25],A=[1,35],C={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:e(function(u,d,g,k,L,n,f){var c=n.length-1;switch(L){case 1:return n[c-1];case 2:this.$=[];break;case 3:n[c-1].push(n[c]),this.$=n[c-1];break;case 4:case 5:this.$=n[c];break;case 6:case 7:this.$=[];break;case 8:k.setWeekday("monday");break;case 9:k.setWeekday("tuesday");break;case 10:k.setWeekday("wednesday");break;case 11:k.setWeekday("thursday");break;case 12:k.setWeekday("friday");break;case 13:k.setWeekday("saturday");break;case 14:k.setWeekday("sunday");break;case 15:k.setWeekend("friday");break;case 16:k.setWeekend("saturday");break;case 17:k.setDateFormat(n[c].substr(11)),this.$=n[c].substr(11);break;case 18:k.enableInclusiveEndDates(),this.$=n[c].substr(18);break;case 19:k.TopAxis(),this.$=n[c].substr(8);break;case 20:k.setAxisFormat(n[c].substr(11)),this.$=n[c].substr(11);break;case 21:k.setTickInterval(n[c].substr(13)),this.$=n[c].substr(13);break;case 22:k.setExcludes(n[c].substr(9)),this.$=n[c].substr(9);break;case 23:k.setIncludes(n[c].substr(9)),this.$=n[c].substr(9);break;case 24:k.setTodayMarker(n[c].substr(12)),this.$=n[c].substr(12);break;case 27:k.setDiagramTitle(n[c].substr(6)),this.$=n[c].substr(6);break;case 28:this.$=n[c].trim(),k.setAccTitle(this.$);break;case 29:case 30:this.$=n[c].trim(),k.setAccDescription(this.$);break;case 31:k.addSection(n[c].substr(8)),this.$=n[c].substr(8);break;case 33:k.addTask(n[c-1],n[c]),this.$="task";break;case 34:this.$=n[c-1],k.setClickEvent(n[c-1],n[c],null);break;case 35:this.$=n[c-2],k.setClickEvent(n[c-2],n[c-1],n[c]);break;case 36:this.$=n[c-2],k.setClickEvent(n[c-2],n[c-1],null),k.setLink(n[c-2],n[c]);break;case 37:this.$=n[c-3],k.setClickEvent(n[c-3],n[c-2],n[c-1]),k.setLink(n[c-3],n[c]);break;case 38:this.$=n[c-2],k.setClickEvent(n[c-2],n[c],null),k.setLink(n[c-2],n[c-1]);break;case 39:this.$=n[c-3],k.setClickEvent(n[c-3],n[c-1],n[c]),k.setLink(n[c-3],n[c-2]);break;case 40:this.$=n[c-1],k.setLink(n[c-1],n[c]);break;case 41:case 47:this.$=n[c-1]+" "+n[c];break;case 42:case 43:case 45:this.$=n[c-2]+" "+n[c-1]+" "+n[c];break;case 44:case 46:this.$=n[c-3]+" "+n[c-2]+" "+n[c-1]+" "+n[c];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(r,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:o,13:l,14:i,15:h,16:m,17:W,18:M,19:18,20:z,21:V,22:Q,23:P,24:I,25:T,26:b,27:j,28:G,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:w,40:A},t(r,[2,7],{1:[2,1]}),t(r,[2,3]),{9:36,11:17,12:o,13:l,14:i,15:h,16:m,17:W,18:M,19:18,20:z,21:V,22:Q,23:P,24:I,25:T,26:b,27:j,28:G,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:w,40:A},t(r,[2,5]),t(r,[2,6]),t(r,[2,17]),t(r,[2,18]),t(r,[2,19]),t(r,[2,20]),t(r,[2,21]),t(r,[2,22]),t(r,[2,23]),t(r,[2,24]),t(r,[2,25]),t(r,[2,26]),t(r,[2,27]),{32:[1,37]},{34:[1,38]},t(r,[2,30]),t(r,[2,31]),t(r,[2,32]),{39:[1,39]},t(r,[2,8]),t(r,[2,9]),t(r,[2,10]),t(r,[2,11]),t(r,[2,12]),t(r,[2,13]),t(r,[2,14]),t(r,[2,15]),t(r,[2,16]),{41:[1,40],43:[1,41]},t(r,[2,4]),t(r,[2,28]),t(r,[2,29]),t(r,[2,33]),t(r,[2,34],{42:[1,42],43:[1,43]}),t(r,[2,40],{41:[1,44]}),t(r,[2,35],{43:[1,45]}),t(r,[2,36]),t(r,[2,38],{42:[1,46]}),t(r,[2,37]),t(r,[2,39])],defaultActions:{},parseError:e(function(u,d){if(d.recoverable)this.trace(u);else{var g=Error(u);throw g.hash=d,g}},"parseError"),parse:e(function(u){var d=this,g=[0],k=[],L=[null],n=[],f=this.table,c="",Z=0,R=0,q=0,ot=2,J=1,Tt=n.slice.call(arguments,1),tt=Object.create(this.lexer),ft={yy:{}};for(var gt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,gt))ft.yy[gt]=this.yy[gt];if(tt.setInput(u,ft.yy),ft.yy.lexer=tt,ft.yy.parser=this,typeof tt.yylloc>"u")tt.yylloc={};var pt=tt.yylloc;n.push(pt);var xt=tt.options&&tt.options.ranges;if(typeof ft.yy.parseError==="function")this.parseError=ft.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function wt(dt){g.length=g.length-2*dt,L.length=L.length-dt,n.length=n.length-dt}e(wt,"popStack");function _t(){var dt=k.pop()||tt.lex()||J;if(typeof dt!=="number"){if(dt instanceof Array)k=dt,dt=k.pop();dt=d.symbols_[dt]||dt}return dt}e(_t,"lex");var at,vt,ht,lt,Mr,Rt,Dt={},It,mt,ue,Lt;while(!0){if(ht=g[g.length-1],this.defaultActions[ht])lt=this.defaultActions[ht];else{if(at===null||typeof at>"u")at=_t();lt=f[ht]&&f[ht][at]}if(typeof lt>"u"||!lt.length||!lt[0]){var Nt="";Lt=[];for(It in f[ht])if(this.terminals_[It]&&It>ot)Lt.push("'"+this.terminals_[It]+"'");if(tt.showPosition)Nt="Parse error on line "+(Z+1)+`:
`+tt.showPosition()+`
Expecting `+Lt.join(", ")+", got '"+(this.terminals_[at]||at)+"'";else Nt="Parse error on line "+(Z+1)+": Unexpected "+(at==J?"end of input":"'"+(this.terminals_[at]||at)+"'");this.parseError(Nt,{text:tt.match,token:this.terminals_[at]||at,line:tt.yylineno,loc:pt,expected:Lt})}if(lt[0]instanceof Array&&lt.length>1)throw Error("Parse Error: multiple actions possible at state: "+ht+", token: "+at);switch(lt[0]){case 1:if(g.push(at),L.push(tt.yytext),n.push(tt.yylloc),g.push(lt[1]),at=null,!vt){if(R=tt.yyleng,c=tt.yytext,Z=tt.yylineno,pt=tt.yylloc,q>0)q--}else at=vt,vt=null;break;case 2:if(mt=this.productions_[lt[1]][1],Dt.$=L[L.length-mt],Dt._$={first_line:n[n.length-(mt||1)].first_line,last_line:n[n.length-1].last_line,first_column:n[n.length-(mt||1)].first_column,last_column:n[n.length-1].last_column},xt)Dt._$.range=[n[n.length-(mt||1)].range[0],n[n.length-1].range[1]];if(Rt=this.performAction.apply(Dt,[c,R,Z,ft.yy,lt[1],L,n].concat(Tt)),typeof Rt<"u")return Rt;if(mt)g=g.slice(0,-1*mt*2),L=L.slice(0,-1*mt),n=n.slice(0,-1*mt);g.push(this.productions_[lt[1]][0]),L.push(Dt.$),n.push(Dt._$),ue=f[g[g.length-2]][g[g.length-1]],g.push(ue);break;case 3:return!0}}return!0},"parse")},E=function(){var Y={EOF:1,parseError:e(function(d,g){if(this.yy.parser)this.yy.parser.parseError(d,g);else throw Error(d)},"parseError"),setInput:e(function(u,d){if(this.yy=d||this.yy||{},this._input=u,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var u=this._input[0];this.yytext+=u,this.yyleng++,this.offset++,this.match+=u,this.matched+=u;var d=u.match(/(?:\r\n?|\n).*/g);if(d)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),u},"input"),unput:e(function(u){var d=u.length,g=u.split(/(?:\r\n?|\n)/g);this._input=u+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var k=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),g.length-1)this.yylineno-=g.length-1;var L=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:g?(g.length===k.length?this.yylloc.first_column:0)+k[k.length-g.length].length-g[0].length:this.yylloc.first_column-d},this.options.ranges)this.yylloc.range=[L[0],L[0]+this.yyleng-d];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(u){this.unput(this.match.slice(u))},"less"),pastInput:e(function(){var u=this.matched.substr(0,this.matched.length-this.match.length);return(u.length>20?"...":"")+u.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var u=this.match;if(u.length<20)u+=this._input.substr(0,20-u.length);return(u.substr(0,20)+(u.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var u=this.pastInput(),d=Array(u.length+1).join("-");return u+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:e(function(u,d){var g,k,L;if(this.options.backtrack_lexer){if(L={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)L.yylloc.range=this.yylloc.range.slice(0)}if(k=u[0].match(/(?:\r\n?|\n).*/g),k)this.yylineno+=k.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:k?k[k.length-1].length-k[k.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+u[0].length},this.yytext+=u[0],this.match+=u[0],this.matches=u,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(u[0].length),this.matched+=u[0],g=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(g)return g;else if(this._backtrack){for(var n in L)this[n]=L[n];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var u,d,g,k;if(!this._more)this.yytext="",this.match="";var L=this._currentRules();for(var n=0;n<L.length;n++)if(g=this._input.match(this.rules[L[n]]),g&&(!d||g[0].length>d[0].length)){if(d=g,k=n,this.options.backtrack_lexer)if(u=this.test_match(g,L[n]),u!==!1)return u;else if(this._backtrack){d=!1;continue}else return!1;else if(!this.options.flex)break}if(d){if(u=this.test_match(d,L[k]),u!==!1)return u;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var d=this.next();if(d)return d;else return this.lex()},"lex"),begin:e(function(d){this.conditionStack.push(d)},"begin"),popState:e(function(){var d=this.conditionStack.length-1;if(d>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(d){if(d=this.conditionStack.length-1-Math.abs(d||0),d>=0)return this.conditionStack[d];else return"INITIAL"},"topState"),pushState:e(function(d){this.begin(d)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(d,g,k,L){var n=L;switch(k){case 0:return this.begin("open_directive"),"open_directive";break;case 1:return this.begin("acc_title"),31;break;case 2:return this.popState(),"acc_title_value";break;case 3:return this.begin("acc_descr"),33;break;case 4:return this.popState(),"acc_descr_value";break;case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return Y}();C.lexer=E;function p(){this.yy={}}return e(p,"Parser"),p.prototype=C,C.Parser=p,new p}();Qt.parser=Qt;var Pe=Qt;ut.default.extend(xe.default);ut.default.extend(we.default);ut.default.extend(_e.default);var pe={friday:5,saturday:6},kt="",te="",ee=void 0,re="",Et=[],Mt=[],ne=new Map,ie=[],zt=[],Ct="",ae="",De=["active","done","crit","milestone"],se=[],At=!1,oe=!1,ce="sunday",Pt="saturday",Kt=0,Re=e(function(){ie=[],zt=[],Ct="",se=[],Wt=0,Jt=void 0,Vt=void 0,st=[],kt="",te="",ae="",ee=void 0,re="",Et=[],Mt=[],At=!1,oe=!1,Kt=0,ne=new Map,D(),ce="sunday",Pt="saturday"},"clear"),Ne=e(function(t){te=t},"setAxisFormat"),Be=e(function(){return te},"getAxisFormat"),je=e(function(t){ee=t},"setTickInterval"),He=e(function(){return ee},"getTickInterval"),Ge=e(function(t){re=t},"setTodayMarker"),Xe=e(function(){return re},"getTodayMarker"),qe=e(function(t){kt=t},"setDateFormat"),Ue=e(function(){At=!0},"enableInclusiveEndDates"),Ze=e(function(){return At},"endDatesAreInclusive"),Qe=e(function(){oe=!0},"enableTopAxis"),Ke=e(function(){return oe},"topAxisEnabled"),$e=e(function(t){ae=t},"setDisplayMode"),Je=e(function(){return ae},"getDisplayMode"),tr=e(function(){return kt},"getDateFormat"),er=e(function(t){Et=t.toLowerCase().split(/[\s,]+/)},"setIncludes"),rr=e(function(){return Et},"getIncludes"),nr=e(function(t){Mt=t.toLowerCase().split(/[\s,]+/)},"setExcludes"),ir=e(function(){return Mt},"getExcludes"),ar=e(function(){return ne},"getLinks"),sr=e(function(t){Ct=t,ie.push(t)},"addSection"),or=e(function(){return ie},"getSections"),cr=e(function(){let t=ve(),r=10,o=0;while(!t&&o<r)t=ve(),o++;return zt=st,zt},"getTasks"),Se=e(function(t,r,o,l){if(l.includes(t.format(r.trim())))return!1;if(o.includes("weekends")&&(t.isoWeekday()===pe[Pt]||t.isoWeekday()===pe[Pt]+1))return!0;if(o.includes(t.format("dddd").toLowerCase()))return!0;return o.includes(t.format(r.trim()))},"isInvalidDate"),lr=e(function(t){ce=t},"setWeekday"),ur=e(function(){return ce},"getWeekday"),dr=e(function(t){Pt=t},"setWeekend"),Ce=e(function(t,r,o,l){if(!o.length||t.manualEndTime)return;let i;if(t.startTime instanceof Date)i=ut.default(t.startTime);else i=ut.default(t.startTime,r,!0);i=i.add(1,"d");let h;if(t.endTime instanceof Date)h=ut.default(t.endTime);else h=ut.default(t.endTime,r,!0);let[m,W]=fr(i,h,r,o,l);t.endTime=m.toDate(),t.renderEndTime=W},"checkTaskDates"),fr=e(function(t,r,o,l,i){let h=!1,m=null;while(t<=r){if(!h)m=r.toDate();if(h=Se(t,o,l,i),h)r=r.add(1,"d");t=t.add(1,"d")}return[r,m]},"fixTaskDates"),$t=e(function(t,r,o){o=o.trim();let i=/^after\s+(?<ids>[\d\w- ]+)/.exec(o);if(i!==null){let m=null;for(let M of i.groups.ids.split(" ")){let z=bt(M);if(z!==void 0&&(!m||z.endTime>m.endTime))m=z}if(m)return m.endTime;let W=new Date;return W.setHours(0,0,0,0),W}let h=ut.default(o,r.trim(),!0);if(h.isValid())return h.toDate();else{a.debug("Invalid date:"+o),a.debug("With date format:"+r.trim());let m=new Date(o);if(m===void 0||isNaN(m.getTime())||m.getFullYear()<-1e4||m.getFullYear()>1e4)throw Error("Invalid date:"+o);return m}},"getStartDate"),Ee=e(function(t){let r=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());if(r!==null)return[Number.parseFloat(r[1]),r[2]];return[NaN,"ms"]},"parseDuration"),Me=e(function(t,r,o,l=!1){o=o.trim();let h=/^until\s+(?<ids>[\d\w- ]+)/.exec(o);if(h!==null){let V=null;for(let P of h.groups.ids.split(" ")){let I=bt(P);if(I!==void 0&&(!V||I.startTime<V.startTime))V=I}if(V)return V.startTime;let Q=new Date;return Q.setHours(0,0,0,0),Q}let m=ut.default(o,r.trim(),!0);if(m.isValid()){if(l)m=m.add(1,"d");return m.toDate()}let W=ut.default(t),[M,z]=Ee(o);if(!Number.isNaN(M)){let V=W.add(M,z);if(V.isValid())W=V}return W.toDate()},"getEndDate"),Wt=0,St=e(function(t){if(t===void 0)return Wt=Wt+1,"task"+Wt;return t},"parseId"),hr=e(function(t,r){let o;if(r.substr(0,1)===":")o=r.substr(1,r.length);else o=r;let l=o.split(","),i={};le(l,i,De);for(let m=0;m<l.length;m++)l[m]=l[m].trim();let h="";switch(l.length){case 1:i.id=St(),i.startTime=t.endTime,h=l[0];break;case 2:i.id=St(),i.startTime=$t(void 0,kt,l[0]),h=l[1];break;case 3:i.id=St(l[0]),i.startTime=$t(void 0,kt,l[1]),h=l[2];break;default:}if(h)i.endTime=Me(i.startTime,kt,h,At),i.manualEndTime=ut.default(h,"YYYY-MM-DD",!0).isValid(),Ce(i,kt,Mt,Et);return i},"compileData"),kr=e(function(t,r){let o;if(r.substr(0,1)===":")o=r.substr(1,r.length);else o=r;let l=o.split(","),i={};le(l,i,De);for(let h=0;h<l.length;h++)l[h]=l[h].trim();switch(l.length){case 1:i.id=St(),i.startTime={type:"prevTaskEnd",id:t},i.endTime={data:l[0]};break;case 2:i.id=St(),i.startTime={type:"getStartDate",startData:l[0]},i.endTime={data:l[1]};break;case 3:i.id=St(l[0]),i.startTime={type:"getStartDate",startData:l[1]},i.endTime={data:l[2]};break;default:}return i},"parseData"),Jt,Vt,st=[],Ae={},mr=e(function(t,r){let o={section:Ct,type:Ct,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:r},task:t,classes:[]},l=kr(Vt,r);o.raw.startTime=l.startTime,o.raw.endTime=l.endTime,o.id=l.id,o.prevTaskId=Vt,o.active=l.active,o.done=l.done,o.crit=l.crit,o.milestone=l.milestone,o.order=Kt,Kt++;let i=st.push(o);Vt=o.id,Ae[o.id]=i-1},"addTask"),bt=e(function(t){let r=Ae[t];return st[r]},"findTaskById"),yr=e(function(t,r){let o={section:Ct,type:Ct,description:t,task:t,classes:[]},l=hr(Jt,r);o.startTime=l.startTime,o.endTime=l.endTime,o.id=l.id,o.active=l.active,o.done=l.done,o.crit=l.crit,o.milestone=l.milestone,Jt=o,zt.push(o)},"addTaskOrg"),ve=e(function(){let t=e(function(o){let l=st[o],i="";switch(st[o].raw.startTime.type){case"prevTaskEnd":{let h=bt(l.prevTaskId);l.startTime=h.endTime;break}case"getStartDate":if(i=$t(void 0,kt,st[o].raw.startTime.startData),i)st[o].startTime=i;break}if(st[o].startTime){if(st[o].endTime=Me(st[o].startTime,kt,st[o].raw.endTime.data,At),st[o].endTime)st[o].processed=!0,st[o].manualEndTime=ut.default(st[o].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Ce(st[o],kt,Mt,Et)}return st[o].processed},"compileTask"),r=!0;for(let[o,l]of st.entries())t(o),r=r&&l.processed;return r},"compileTasks"),gr=e(function(t,r){let o=r;if(s().securityLevel!=="loose")o=Te.sanitizeUrl(r);t.split(",").forEach(function(l){if(bt(l)!==void 0)Le(l,()=>{window.open(o,"_self")}),ne.set(l,o)}),Ie(t,"clickable")},"setLink"),Ie=e(function(t,r){t.split(",").forEach(function(o){let l=bt(o);if(l!==void 0)l.classes.push(r)})},"setClass"),pr=e(function(t,r,o){if(s().securityLevel!=="loose")return;if(r===void 0)return;let l=[];if(typeof o==="string"){l=o.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let h=0;h<l.length;h++){let m=l[h].trim();if(m.startsWith('"')&&m.endsWith('"'))m=m.substr(1,m.length-2);l[h]=m}}if(l.length===0)l.push(t);if(bt(t)!==void 0)Le(t,()=>{_.runFunc(r,...l)})},"setClickFun"),Le=e(function(t,r){se.push(function(){let o=document.querySelector(`[id="${t}"]`);if(o!==null)o.addEventListener("click",function(){r()})},function(){let o=document.querySelector(`[id="${t}-text"]`);if(o!==null)o.addEventListener("click",function(){r()})})},"pushFun"),vr=e(function(t,r,o){t.split(",").forEach(function(l){pr(l,r,o)}),Ie(t,"clickable")},"setClickEvent"),br=e(function(t){se.forEach(function(r){r(t)})},"bindFunctions"),Tr={getConfig:e(()=>s().gantt,"getConfig"),clear:Re,setDateFormat:qe,getDateFormat:tr,enableInclusiveEndDates:Ue,endDatesAreInclusive:Ze,enableTopAxis:Qe,topAxisEnabled:Ke,setAxisFormat:Ne,getAxisFormat:Be,setTickInterval:je,getTickInterval:He,setTodayMarker:Ge,getTodayMarker:Xe,setAccTitle:N,getAccTitle:O,setDiagramTitle:H,getDiagramTitle:U,setDisplayMode:$e,getDisplayMode:Je,setAccDescription:F,getAccDescription:B,addSection:sr,getSections:or,getTasks:cr,addTask:mr,findTaskById:bt,addTaskOrg:yr,setIncludes:er,getIncludes:rr,setExcludes:nr,getExcludes:ir,setClickEvent:vr,setLink:gr,getLinks:ar,bindFunctions:br,parseDuration:Ee,isInvalidDate:Se,setWeekday:lr,getWeekday:ur,setWeekend:dr};function le(t,r,o){let l=!0;while(l)l=!1,o.forEach(function(i){let h="^\\s*"+i+"\\s*$",m=new RegExp(h);if(t[0].match(m))r[i]=!0,t.shift(1),l=!0})}e(le,"getTaskTags");var xr=e(function(){a.debug("Something is calling, setConf, remove the call")},"setConf"),be={monday:_a,tuesday:Uf,wednesday:Hf,thursday:Ln,friday:jf,saturday:Wf,sunday:Ai},wr=e((t,r)=>{let o=[...t].map(()=>-1/0),l=[...t].sort((h,m)=>h.startTime-m.startTime||h.order-m.order),i=0;for(let h of l)for(let m=0;m<o.length;m++)if(h.startTime>=o[m]){if(o[m]=h.endTime,h.order=m+r,m>i)i=m;break}return i},"getMaxIntersections"),yt,_r=e(function(t,r,o,l){let i=s().gantt,h=s().securityLevel,m;if(h==="sandbox")m=y("#i"+r);let W=h==="sandbox"?y(m.nodes()[0].contentDocument.body):y("body"),M=h==="sandbox"?m.nodes()[0].contentDocument:document,z=M.getElementById(r);if(yt=z.parentElement.offsetWidth,yt===void 0)yt=1200;if(i.useWidth!==void 0)yt=i.useWidth;let V=l.db.getTasks(),Q=[];for(let w of V)Q.push(w.type);Q=K(Q);let P={},I=2*i.topPadding;if(l.db.getDisplayMode()==="compact"||i.displayMode==="compact"){let w={};for(let C of V)if(w[C.section]===void 0)w[C.section]=[C];else w[C.section].push(C);let A=0;for(let C of Object.keys(w)){let E=wr(w[C],A)+1;A+=E,I+=E*(i.barHeight+i.barGap),P[C]=E}}else{I+=V.length*(i.barHeight+i.barGap);for(let w of Q)P[w]=V.filter((A)=>A.type===w).length}z.setAttribute("viewBox","0 0 "+yt+" "+I);let T=W.select(`[id="${r}"]`),b=Ig().domain([Ag(V,function(w){return w.startTime}),_g(V,function(w){return w.endTime})]).rangeRound([0,yt-i.leftPadding-i.rightPadding]);function j(w,A){let C=w.startTime,E=A.startTime,p=0;if(C>E)p=1;else if(C<E)p=-1;return p}e(j,"taskCompare"),V.sort(j),G(V,yt,I),X(T,I,yt,i.useMaxWidth),T.append("text").text(l.db.getDiagramTitle()).attr("x",yt/2).attr("y",i.titleTopMargin).attr("class","titleText");function G(w,A,C){let E=i.barHeight,p=E+i.barGap,{topPadding:Y,leftPadding:u}=i,d=Rr().domain([0,Q.length]).range(["#00B9FA","#F95002"]).interpolate(Rg);nt(p,Y,u,A,C,w,l.db.getExcludes(),l.db.getIncludes()),ct(u,Y,A,C),rt(w,p,Y,u,E,d,A,C),it(p,Y,u,E,d),et(u,Y,A,C)}e(G,"makeGantt");function rt(w,A,C,E,p,Y,u){let g=[...new Set(w.map((f)=>f.order))].map((f)=>w.find((c)=>c.order===f));T.append("g").selectAll("rect").data(g).enter().append("rect").attr("x",0).attr("y",function(f,c){return c=f.order,c*A+C-2}).attr("width",function(){return u-i.rightPadding/2}).attr("height",A).attr("class",function(f){for(let[c,Z]of Q.entries())if(f.type===Z)return"section section"+c%i.numberSectionStyles;return"section section0"});let k=T.append("g").selectAll("rect").data(w).enter(),L=l.db.getLinks();if(k.append("rect").attr("id",function(f){return f.id}).attr("rx",3).attr("ry",3).attr("x",function(f){if(f.milestone)return b(f.startTime)+E+0.5*(b(f.endTime)-b(f.startTime))-0.5*p;return b(f.startTime)+E}).attr("y",function(f,c){return c=f.order,c*A+C}).attr("width",function(f){if(f.milestone)return p;return b(f.renderEndTime||f.endTime)-b(f.startTime)}).attr("height",p).attr("transform-origin",function(f,c){return c=f.order,(b(f.startTime)+E+0.5*(b(f.endTime)-b(f.startTime))).toString()+"px "+(c*A+C+0.5*p).toString()+"px"}).attr("class",function(f){let Z="";if(f.classes.length>0)Z=f.classes.join(" ");let R=0;for(let[ot,J]of Q.entries())if(f.type===J)R=ot%i.numberSectionStyles;let q="";if(f.active)if(f.crit)q+=" activeCrit";else q=" active";else if(f.done)if(f.crit)q=" doneCrit";else q=" done";else if(f.crit)q+=" crit";if(q.length===0)q=" task";if(f.milestone)q=" milestone "+q;return q+=R,q+=" "+Z,"task"+q}),k.append("text").attr("id",function(f){return f.id+"-text"}).text(function(f){return f.task}).attr("font-size",i.fontSize).attr("x",function(f){let c=b(f.startTime),Z=b(f.renderEndTime||f.endTime);if(f.milestone)c+=0.5*(b(f.endTime)-b(f.startTime))-0.5*p;if(f.milestone)Z=c+p;let R=this.getBBox().width;if(R>Z-c)if(Z+R+1.5*i.leftPadding>u)return c+E-5;else return Z+E+5;else return(Z-c)/2+c+E}).attr("y",function(f,c){return c=f.order,c*A+i.barHeight/2+(i.fontSize/2-2)+C}).attr("text-height",p).attr("class",function(f){let c=b(f.startTime),Z=b(f.endTime);if(f.milestone)Z=c+p;let R=this.getBBox().width,q="";if(f.classes.length>0)q=f.classes.join(" ");let ot=0;for(let[Tt,tt]of Q.entries())if(f.type===tt)ot=Tt%i.numberSectionStyles;let J="";if(f.active)if(f.crit)J="activeCritText"+ot;else J="activeText"+ot;if(f.done)if(f.crit)J=J+" doneCritText"+ot;else J=J+" doneText"+ot;else if(f.crit)J=J+" critText"+ot;if(f.milestone)J+=" milestoneText";if(R>Z-c)if(Z+R+1.5*i.leftPadding>u)return q+" taskTextOutsideLeft taskTextOutside"+ot+" "+J;else return q+" taskTextOutsideRight taskTextOutside"+ot+" "+J+" width-"+R;else return q+" taskText taskText"+ot+" "+J+" width-"+R}),s().securityLevel==="sandbox"){let f;f=y("#i"+r);let c=f.nodes()[0].contentDocument;k.filter(function(Z){return L.has(Z.id)}).each(function(Z){var R=c.querySelector("#"+Z.id),q=c.querySelector("#"+Z.id+"-text");let ot=R.parentNode;var J=c.createElement("a");J.setAttribute("xlink:href",L.get(Z.id)),J.setAttribute("target","_top"),ot.appendChild(J),J.appendChild(R),J.appendChild(q)})}}e(rt,"drawRects");function nt(w,A,C,E,p,Y,u,d){if(u.length===0&&d.length===0)return;let g,k;for(let{startTime:R,endTime:q}of Y){if(g===void 0||R<g)g=R;if(k===void 0||q>k)k=q}if(!g||!k)return;if(Ot.default(k).diff(Ot.default(g),"year")>5){a.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}let L=l.db.getDateFormat(),n=[],f=null,c=Ot.default(g);while(c.valueOf()<=k){if(l.db.isInvalidDate(c,L,u,d))if(!f)f={start:c,end:c};else f.end=c;else if(f)n.push(f),f=null;c=c.add(1,"d")}T.append("g").selectAll("rect").data(n).enter().append("rect").attr("id",function(R){return"exclude-"+R.start.format("YYYY-MM-DD")}).attr("x",function(R){return b(R.start)+C}).attr("y",i.gridLineStartPadding).attr("width",function(R){let q=R.end.add(1,"day");return b(q)-b(R.start)}).attr("height",p-A-i.gridLineStartPadding).attr("transform-origin",function(R,q){return(b(R.start)+C+0.5*(b(R.end)-b(R.start))).toString()+"px "+(q*w+0.5*p).toString()+"px"}).attr("class","exclude-range")}e(nt,"drawExcludeDays");function ct(w,A,C,E){let p=ke(b).tickSize(-E+A+i.gridLineStartPadding).tickFormat(Co(l.db.getAxisFormat()||i.axisFormat||"%Y-%m-%d")),u=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(l.db.getTickInterval()||i.tickInterval);if(u!==null){let d=u[1],g=u[2],k=l.db.getWeekday()||i.weekday;switch(g){case"millisecond":p.ticks(ka.every(d));break;case"second":p.ticks(Cr.every(d));break;case"minute":p.ticks(Ea.every(d));break;case"hour":p.ticks(Ta.every(d));break;case"day":p.ticks(Qr.every(d));break;case"week":p.ticks(be[k].every(d));break;case"month":p.ticks(Aa.every(d));break}}if(T.append("g").attr("class","grid").attr("transform","translate("+w+", "+(E-50)+")").call(p).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),l.db.topAxisEnabled()||i.topAxis){let d=he(b).tickSize(-E+A+i.gridLineStartPadding).tickFormat(Co(l.db.getAxisFormat()||i.axisFormat||"%Y-%m-%d"));if(u!==null){let g=u[1],k=u[2],L=l.db.getWeekday()||i.weekday;switch(k){case"millisecond":d.ticks(ka.every(g));break;case"second":d.ticks(Cr.every(g));break;case"minute":d.ticks(Ea.every(g));break;case"hour":d.ticks(Ta.every(g));break;case"day":d.ticks(Qr.every(g));break;case"week":d.ticks(be[L].every(g));break;case"month":d.ticks(Aa.every(g));break}}T.append("g").attr("class","grid").attr("transform","translate("+w+", "+A+")").call(d).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}e(ct,"makeGrid");function it(w,A){let C=0,E=Object.keys(P).map((p)=>[p,P[p]]);T.append("g").selectAll("text").data(E).enter().append(function(p){let Y=p[0].split(v.lineBreakRegex),u=-(Y.length-1)/2,d=M.createElementNS("http://www.w3.org/2000/svg","text");d.setAttribute("dy",u+"em");for(let[g,k]of Y.entries()){let L=M.createElementNS("http://www.w3.org/2000/svg","tspan");if(L.setAttribute("alignment-baseline","central"),L.setAttribute("x","10"),g>0)L.setAttribute("dy","1em");L.textContent=k,d.appendChild(L)}return d}).attr("x",10).attr("y",function(p,Y){if(Y>0)for(let u=0;u<Y;u++)return C+=E[Y-1][1],p[1]*w/2+C*w+A;else return p[1]*w/2+A}).attr("font-size",i.sectionFontSize).attr("class",function(p){for(let[Y,u]of Q.entries())if(p[0]===u)return"sectionTitle sectionTitle"+Y%i.numberSectionStyles;return"sectionTitle"})}e(it,"vertLabels");function et(w,A,C,E){let p=l.db.getTodayMarker();if(p==="off")return;let Y=T.append("g").attr("class","today"),u=new Date,d=Y.append("line");if(d.attr("x1",b(u)+w).attr("x2",b(u)+w).attr("y1",i.titleTopMargin).attr("y2",E-i.titleTopMargin).attr("class","today"),p!=="")d.attr("style",p.replace(/,/g,";"))}e(et,"drawToday");function K(w){let A={},C=[];for(let E=0,p=w.length;E<p;++E)if(!Object.prototype.hasOwnProperty.call(A,w[E]))A[w[E]]=!0,C.push(w[E]);return C}e(K,"checkUnique")},"draw"),Dr={setConf:xr,draw:_r},Sr=e((t)=>`
  .mermaid-main-font {
        font-family: ${t.fontFamily};
  }

  .exclude-range {
    fill: ${t.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${t.sectionBkgColor};
  }

  .section2 {
    fill: ${t.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${t.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${t.titleColor};
  }

  .sectionTitle1 {
    fill: ${t.titleColor};
  }

  .sectionTitle2 {
    fill: ${t.titleColor};
  }

  .sectionTitle3 {
    fill: ${t.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: ${t.fontFamily};
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${t.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${t.fontFamily};
    fill: ${t.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${t.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideRight {
    fill: ${t.taskTextDarkColor};
    text-anchor: start;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideLeft {
    fill: ${t.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${t.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${t.taskBkgColor};
    stroke: ${t.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${t.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${t.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${t.activeTaskBkgColor};
    stroke: ${t.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${t.doneTaskBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.titleColor||t.textColor};
    font-family: ${t.fontFamily};
  }
`,"getStyles"),Er=Sr,Yr={parser:Pe,db:Tr,renderer:Dr,styles:Er};export{Yr as diagram};
