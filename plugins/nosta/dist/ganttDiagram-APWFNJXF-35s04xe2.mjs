import"./bin-2zn4pqpp.mjs";import{kl,e,n,h,q,A,R,I,L,D,O,N,s,Jr,d,S}from"./bin-m3g0zbh7.mjs";import{xp,wp,kp,ci,Yt,ui,di,yr,Tn,fi,Du,Nu,Hr,Ou,Mu,hi,ia,Kt,Tp}from"./bin-cjs8z45b.mjs";import{v,g}from"./bin-3h0136te.mjs";var ge=g(function(Gt,Xt){(function(t,r){typeof Gt=="object"&&typeof Xt<"u"?Xt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_isoWeek=r()})(Gt,function(){var t="day";return function(r,o,l){var a=function(z){return z.add(4-z.isoWeekday(),t)},m=o.prototype;m.isoWeekYear=function(){return a(this).year()},m.isoWeek=function(z){if(!this.$utils().u(z))return this.add(7*(z-this.isoWeek()),t);var M,B,P,Q,j=a(this),Y=(M=this.isoWeekYear(),B=this.$u,P=(B?l.utc:l)().year(M).startOf("year"),Q=4-P.isoWeekday(),P.isoWeekday()>4&&(Q+=7),P.add(Q,t));return j.diff(Y,"week")+1},m.isoWeekday=function(z){return this.$utils().u(z)?this.day()||7:this.day(this.day()%7?z:z-7)};var p=m.startOf;m.startOf=function(z,M){var B=this.$utils(),P=!!B.u(M)||M;return B.p(z)==="isoweek"?P?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):p.bind(this)(z,M)}}})});var pe=g(function(qt,Ut){(function(t,r){typeof qt=="object"&&typeof Ut<"u"?Ut.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_customParseFormat=r()})(qt,function(){var t={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},r=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,o=/\d/,l=/\d\d/,a=/\d\d?/,m=/\d*[^-_:/,()\s\d]+/,p={},z=function(w){return(w=+w)+(w>68?1900:2000)},M=function(w){return function(x){this[w]=+x}},B=[/[+-]\d\d:?(\d\d)?|Z/,function(w){(this.zone||(this.zone={})).offset=function(x){if(!x)return 0;if(x==="Z")return 0;var G=x.match(/([+-]|\d\d)/g),X=60*G[1]+(+G[2]||0);return X===0?0:G[0]==="+"?-X:X}(w)}],P=function(w){var x=p[w];return x&&(x.indexOf?x:x.s.concat(x.f))},Q=function(w,x){var G,X=p.meridiem;if(X){for(var rt=1;rt<=24;rt+=1)if(w.indexOf(X(rt,0,x))>-1){G=rt>12;break}}else G=w===(x?"pm":"PM");return G},j={A:[m,function(w){this.afternoon=Q(w,!1)}],a:[m,function(w){this.afternoon=Q(w,!0)}],Q:[o,function(w){this.month=3*(w-1)+1}],S:[o,function(w){this.milliseconds=100*+w}],SS:[l,function(w){this.milliseconds=10*+w}],SSS:[/\d{3}/,function(w){this.milliseconds=+w}],s:[a,M("seconds")],ss:[a,M("seconds")],m:[a,M("minutes")],mm:[a,M("minutes")],H:[a,M("hours")],h:[a,M("hours")],HH:[a,M("hours")],hh:[a,M("hours")],D:[a,M("day")],DD:[l,M("day")],Do:[m,function(w){var x=p.ordinal,G=w.match(/\d+/);if(this.day=G[0],x)for(var X=1;X<=31;X+=1)x(X).replace(/\[|\]/g,"")===w&&(this.day=X)}],w:[a,M("week")],ww:[l,M("week")],M:[a,M("month")],MM:[l,M("month")],MMM:[m,function(w){var x=P("months"),G=(P("monthsShort")||x.map(function(X){return X.slice(0,3)})).indexOf(w)+1;if(G<1)throw Error();this.month=G%12||G}],MMMM:[m,function(w){var x=P("months").indexOf(w)+1;if(x<1)throw Error();this.month=x%12||x}],Y:[/[+-]?\d+/,M("year")],YY:[l,function(w){this.year=z(w)}],YYYY:[/\d{4}/,M("year")],Z:B,ZZ:B};function Y(w){var x,G;x=w,G=p&&p.formats;for(var X=(w=x.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(_,F,C){var E=C&&C.toUpperCase();return F||G[C]||t[C]||G[E].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(T,V,u){return V||u.slice(1)})})).match(r),rt=X.length,nt=0;nt<rt;nt+=1){var ct=X[nt],it=j[ct],et=it&&it[0],K=it&&it[1];X[nt]=K?{regex:et,parser:K}:ct.replace(/^\[|\]$/g,"")}return function(_){for(var F={},C=0,E=0;C<rt;C+=1){var T=X[C];if(typeof T=="string")E+=T.length;else{var{regex:V,parser:u}=T,f=_.slice(E),b=V.exec(f)[0];u.call(F,b),_=_.replace(b,"")}}return function(y){var W=y.afternoon;if(W!==void 0){var i=y.hours;W?i<12&&(y.hours+=12):i===12&&(y.hours=0),delete y.afternoon}}(F),F}}return function(w,x,G){G.p.customParseFormat=!0,w&&w.parseTwoDigitYear&&(z=w.parseTwoDigitYear);var X=x.prototype,rt=X.parse;X.parse=function(nt){var{date:ct,utc:it,args:et}=nt;this.$u=it;var K=et[1];if(typeof K=="string"){var _=et[2]===!0,F=et[3]===!0,C=_||F,E=et[2];F&&(E=et[2]),p=this.$locale(),!_&&E&&(p=G.Ls[E]),this.$d=function(f,b,y,W){try{if(["x","X"].indexOf(b)>-1)return new Date((b==="X"?1000:1)*f);var i=Y(b)(f),{year:k,month:c,day:Z,hours:H,minutes:U,seconds:ot,milliseconds:J,zone:Tt,week:tt}=i,ft=new Date,gt=Z||(k||c?1:ft.getDate()),pt=k||ft.getFullYear(),xt=0;k&&!c||(xt=c>0?c-1:ft.getMonth());var wt,_t=H||0,at=U||0,vt=ot||0,ht=J||0;return Tt?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht+60*Tt.offset*1000)):y?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht)):(wt=new Date(pt,xt,gt,_t,at,vt,ht),tt&&(wt=W(wt).week(tt).toDate()),wt)}catch(lt){return new Date("")}}(ct,K,it,G),this.init(),E&&E!==!0&&(this.$L=this.locale(E).$L),C&&ct!=this.format(K)&&(this.$d=new Date("")),p={}}else if(K instanceof Array)for(var T=K.length,V=1;V<=T;V+=1){et[1]=K[V-1];var u=G.apply(this,et);if(u.isValid()){this.$d=u.$d,this.$L=u.$L,this.init();break}V===T&&(this.$d=new Date(""))}else rt.call(this,nt)}}})});var ve=g(function(Zt,Qt){(function(t,r){typeof Zt=="object"&&typeof Qt<"u"?Qt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_advancedFormat=r()})(Zt,function(){return function(t,r){var o=r.prototype,l=o.format;o.format=function(a){var m=this,p=this.$locale();if(!this.isValid())return l.bind(this)(a);var z=this.$utils(),M=(a||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(B){switch(B){case"Q":return Math.ceil((m.$M+1)/3);case"Do":return p.ordinal(m.$D);case"gggg":return m.weekYear();case"GGGG":return m.isoWeekYear();case"wo":return p.ordinal(m.week(),"W");case"w":case"ww":return z.s(m.week(),B==="w"?1:2,"0");case"W":case"WW":return z.s(m.isoWeek(),B==="W"?1:2,"0");case"k":case"kk":return z.s(String(m.$H===0?24:m.$H),B==="k"?1:2,"0");case"X":return Math.floor(m.$d.getTime()/1000);case"x":return m.$d.getTime();case"z":return"["+m.offsetName()+"]";case"zzz":return"["+m.offsetName("long")+"]";default:return B}});return l.bind(this)(M)}}})});function We(t){return t}var Wt=1,jt=2,Ht=3,Ft=4,he=0.000001;function Ve(t){return"translate("+t+",0)"}function Oe(t){return"translate(0,"+t+")"}function ze(t){return(r)=>+t(r)}function Pe(t,r){if(r=Math.max(0,t.bandwidth()-r*2)/2,t.round())r=Math.round(r);return(o)=>+t(o)+r}function Re(){return!this.__axis}function ke(t,r){var o=[],l=null,a=null,m=6,p=6,z=3,M=typeof window<"u"&&window.devicePixelRatio>1?0:0.5,B=t===Wt||t===Ft?-1:1,P=t===Ft||t===jt?"x":"y",Q=t===Wt||t===Ht?Ve:Oe;function j(Y){var w=l==null?r.ticks?r.ticks.apply(r,o):r.domain():l,x=a==null?r.tickFormat?r.tickFormat.apply(r,o):We:a,G=Math.max(m,0)+z,X=r.range(),rt=+X[0]+M,nt=+X[X.length-1]+M,ct=(r.bandwidth?Pe:ze)(r.copy(),M),it=Y.selection?Y.selection():Y,et=it.selectAll(".domain").data([null]),K=it.selectAll(".tick").data(w,r).order(),_=K.exit(),F=K.enter().append("g").attr("class","tick"),C=K.select("line"),E=K.select("text");if(et=et.merge(et.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),K=K.merge(F),C=C.merge(F.append("line").attr("stroke","currentColor").attr(P+"2",B*m)),E=E.merge(F.append("text").attr("fill","currentColor").attr(P,B*G).attr("dy",t===Wt?"0em":t===Ht?"0.71em":"0.32em")),Y!==it)et=et.transition(Y),K=K.transition(Y),C=C.transition(Y),E=E.transition(Y),_=_.transition(Y).attr("opacity",he).attr("transform",function(T){return isFinite(T=ct(T))?Q(T+M):this.getAttribute("transform")}),F.attr("opacity",he).attr("transform",function(T){var V=this.parentNode.__axis;return Q((V&&isFinite(V=V(T))?V:ct(T))+M)});_.remove(),et.attr("d",t===Ft||t===jt?p?"M"+B*p+","+rt+"H"+M+"V"+nt+"H"+B*p:"M"+M+","+rt+"V"+nt:p?"M"+rt+","+B*p+"V"+M+"H"+nt+"V"+B*p:"M"+rt+","+M+"H"+nt),K.attr("opacity",1).attr("transform",function(T){return Q(ct(T)+M)}),C.attr(P+"2",B*m),E.attr(P,B*G).text(x),it.filter(Re).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",t===jt?"start":t===Ft?"end":"middle"),it.each(function(){this.__axis=ct})}return j.scale=function(Y){return arguments.length?(r=Y,j):r},j.ticks=function(){return o=Array.from(arguments),j},j.tickArguments=function(Y){return arguments.length?(o=Y==null?[]:Array.from(Y),j):o.slice()},j.tickValues=function(Y){return arguments.length?(l=Y==null?null:Array.from(Y),j):l&&l.slice()},j.tickFormat=function(Y){return arguments.length?(a=Y,j):a},j.tickSize=function(Y){return arguments.length?(m=p=+Y,j):m},j.tickSizeInner=function(Y){return arguments.length?(m=+Y,j):m},j.tickSizeOuter=function(Y){return arguments.length?(p=+Y,j):p},j.tickPadding=function(Y){return arguments.length?(z=+Y,j):z},j.offset=function(Y){return arguments.length?(M=+Y,j):M},j}function me(t){return ke(Wt,t)}function ye(t){return ke(Ht,t)}var we=v(Jr(),1),ut=v(kl(),1),_e=v(ge(),1),De=v(pe(),1),Se=v(ve(),1),zt=v(kl(),1);var $t=function(){var t=e(function(V,u,f,b){for(f=f||{},b=V.length;b--;f[V[b]]=u);return f},"o"),r=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],o=[1,26],l=[1,27],a=[1,28],m=[1,29],p=[1,30],z=[1,31],M=[1,32],B=[1,33],P=[1,34],Q=[1,9],j=[1,10],Y=[1,11],w=[1,12],x=[1,13],G=[1,14],X=[1,15],rt=[1,16],nt=[1,19],ct=[1,20],it=[1,21],et=[1,22],K=[1,23],_=[1,25],F=[1,35],C={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:e(function(u,f,b,y,W,i,k){var c=i.length-1;switch(W){case 1:return i[c-1];case 2:this.$=[];break;case 3:i[c-1].push(i[c]),this.$=i[c-1];break;case 4:case 5:this.$=i[c];break;case 6:case 7:this.$=[];break;case 8:y.setWeekday("monday");break;case 9:y.setWeekday("tuesday");break;case 10:y.setWeekday("wednesday");break;case 11:y.setWeekday("thursday");break;case 12:y.setWeekday("friday");break;case 13:y.setWeekday("saturday");break;case 14:y.setWeekday("sunday");break;case 15:y.setWeekend("friday");break;case 16:y.setWeekend("saturday");break;case 17:y.setDateFormat(i[c].substr(11)),this.$=i[c].substr(11);break;case 18:y.enableInclusiveEndDates(),this.$=i[c].substr(18);break;case 19:y.TopAxis(),this.$=i[c].substr(8);break;case 20:y.setAxisFormat(i[c].substr(11)),this.$=i[c].substr(11);break;case 21:y.setTickInterval(i[c].substr(13)),this.$=i[c].substr(13);break;case 22:y.setExcludes(i[c].substr(9)),this.$=i[c].substr(9);break;case 23:y.setIncludes(i[c].substr(9)),this.$=i[c].substr(9);break;case 24:y.setTodayMarker(i[c].substr(12)),this.$=i[c].substr(12);break;case 27:y.setDiagramTitle(i[c].substr(6)),this.$=i[c].substr(6);break;case 28:this.$=i[c].trim(),y.setAccTitle(this.$);break;case 29:case 30:this.$=i[c].trim(),y.setAccDescription(this.$);break;case 31:y.addSection(i[c].substr(8)),this.$=i[c].substr(8);break;case 33:y.addTask(i[c-1],i[c]),this.$="task";break;case 34:this.$=i[c-1],y.setClickEvent(i[c-1],i[c],null);break;case 35:this.$=i[c-2],y.setClickEvent(i[c-2],i[c-1],i[c]);break;case 36:this.$=i[c-2],y.setClickEvent(i[c-2],i[c-1],null),y.setLink(i[c-2],i[c]);break;case 37:this.$=i[c-3],y.setClickEvent(i[c-3],i[c-2],i[c-1]),y.setLink(i[c-3],i[c]);break;case 38:this.$=i[c-2],y.setClickEvent(i[c-2],i[c],null),y.setLink(i[c-2],i[c-1]);break;case 39:this.$=i[c-3],y.setClickEvent(i[c-3],i[c-1],i[c]),y.setLink(i[c-3],i[c-2]);break;case 40:this.$=i[c-1],y.setLink(i[c-1],i[c]);break;case 41:case 47:this.$=i[c-1]+" "+i[c];break;case 42:case 43:case 45:this.$=i[c-2]+" "+i[c-1]+" "+i[c];break;case 44:case 46:this.$=i[c-3]+" "+i[c-2]+" "+i[c-1]+" "+i[c];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(r,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:o,13:l,14:a,15:m,16:p,17:z,18:M,19:18,20:B,21:P,22:Q,23:j,24:Y,25:w,26:x,27:G,28:X,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:_,40:F},t(r,[2,7],{1:[2,1]}),t(r,[2,3]),{9:36,11:17,12:o,13:l,14:a,15:m,16:p,17:z,18:M,19:18,20:B,21:P,22:Q,23:j,24:Y,25:w,26:x,27:G,28:X,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:_,40:F},t(r,[2,5]),t(r,[2,6]),t(r,[2,17]),t(r,[2,18]),t(r,[2,19]),t(r,[2,20]),t(r,[2,21]),t(r,[2,22]),t(r,[2,23]),t(r,[2,24]),t(r,[2,25]),t(r,[2,26]),t(r,[2,27]),{32:[1,37]},{34:[1,38]},t(r,[2,30]),t(r,[2,31]),t(r,[2,32]),{39:[1,39]},t(r,[2,8]),t(r,[2,9]),t(r,[2,10]),t(r,[2,11]),t(r,[2,12]),t(r,[2,13]),t(r,[2,14]),t(r,[2,15]),t(r,[2,16]),{41:[1,40],43:[1,41]},t(r,[2,4]),t(r,[2,28]),t(r,[2,29]),t(r,[2,33]),t(r,[2,34],{42:[1,42],43:[1,43]}),t(r,[2,40],{41:[1,44]}),t(r,[2,35],{43:[1,45]}),t(r,[2,36]),t(r,[2,38],{42:[1,46]}),t(r,[2,37]),t(r,[2,39])],defaultActions:{},parseError:e(function(u,f){if(f.recoverable)this.trace(u);else{var b=Error(u);throw b.hash=f,b}},"parseError"),parse:e(function(u){var f=this,b=[0],y=[],W=[null],i=[],k=this.table,c="",Z=0,H=0,U=0,ot=2,J=1,Tt=i.slice.call(arguments,1),tt=Object.create(this.lexer),ft={yy:{}};for(var gt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,gt))ft.yy[gt]=this.yy[gt];if(tt.setInput(u,ft.yy),ft.yy.lexer=tt,ft.yy.parser=this,typeof tt.yylloc>"u")tt.yylloc={};var pt=tt.yylloc;i.push(pt);var xt=tt.options&&tt.options.ranges;if(typeof ft.yy.parseError==="function")this.parseError=ft.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function wt(dt){b.length=b.length-2*dt,W.length=W.length-dt,i.length=i.length-dt}e(wt,"popStack");function _t(){var dt=y.pop()||tt.lex()||J;if(typeof dt!=="number"){if(dt instanceof Array)y=dt,dt=y.pop();dt=f.symbols_[dt]||dt}return dt}e(_t,"lex");var at,vt,ht,lt,Ir,Nt,Dt={},It,mt,fe,Lt;while(!0){if(ht=b[b.length-1],this.defaultActions[ht])lt=this.defaultActions[ht];else{if(at===null||typeof at>"u")at=_t();lt=k[ht]&&k[ht][at]}if(typeof lt>"u"||!lt.length||!lt[0]){var Bt="";Lt=[];for(It in k[ht])if(this.terminals_[It]&&It>ot)Lt.push("'"+this.terminals_[It]+"'");if(tt.showPosition)Bt="Parse error on line "+(Z+1)+`:
`+tt.showPosition()+`
Expecting `+Lt.join(", ")+", got '"+(this.terminals_[at]||at)+"'";else Bt="Parse error on line "+(Z+1)+": Unexpected "+(at==J?"end of input":"'"+(this.terminals_[at]||at)+"'");this.parseError(Bt,{text:tt.match,token:this.terminals_[at]||at,line:tt.yylineno,loc:pt,expected:Lt})}if(lt[0]instanceof Array&&lt.length>1)throw Error("Parse Error: multiple actions possible at state: "+ht+", token: "+at);switch(lt[0]){case 1:if(b.push(at),W.push(tt.yytext),i.push(tt.yylloc),b.push(lt[1]),at=null,!vt){if(H=tt.yyleng,c=tt.yytext,Z=tt.yylineno,pt=tt.yylloc,U>0)U--}else at=vt,vt=null;break;case 2:if(mt=this.productions_[lt[1]][1],Dt.$=W[W.length-mt],Dt._$={first_line:i[i.length-(mt||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(mt||1)].first_column,last_column:i[i.length-1].last_column},xt)Dt._$.range=[i[i.length-(mt||1)].range[0],i[i.length-1].range[1]];if(Nt=this.performAction.apply(Dt,[c,H,Z,ft.yy,lt[1],W,i].concat(Tt)),typeof Nt<"u")return Nt;if(mt)b=b.slice(0,-1*mt*2),W=W.slice(0,-1*mt),i=i.slice(0,-1*mt);b.push(this.productions_[lt[1]][0]),W.push(Dt.$),i.push(Dt._$),fe=k[b[b.length-2]][b[b.length-1]],b.push(fe);break;case 3:return!0}}return!0},"parse")},E=function(){var V={EOF:1,parseError:e(function(f,b){if(this.yy.parser)this.yy.parser.parseError(f,b);else throw Error(f)},"parseError"),setInput:e(function(u,f){if(this.yy=f||this.yy||{},this._input=u,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var u=this._input[0];this.yytext+=u,this.yyleng++,this.offset++,this.match+=u,this.matched+=u;var f=u.match(/(?:\r\n?|\n).*/g);if(f)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),u},"input"),unput:e(function(u){var f=u.length,b=u.split(/(?:\r\n?|\n)/g);this._input=u+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-f),this.offset-=f;var y=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),b.length-1)this.yylineno-=b.length-1;var W=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:b?(b.length===y.length?this.yylloc.first_column:0)+y[y.length-b.length].length-b[0].length:this.yylloc.first_column-f},this.options.ranges)this.yylloc.range=[W[0],W[0]+this.yyleng-f];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(u){this.unput(this.match.slice(u))},"less"),pastInput:e(function(){var u=this.matched.substr(0,this.matched.length-this.match.length);return(u.length>20?"...":"")+u.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var u=this.match;if(u.length<20)u+=this._input.substr(0,20-u.length);return(u.substr(0,20)+(u.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var u=this.pastInput(),f=Array(u.length+1).join("-");return u+this.upcomingInput()+`
`+f+"^"},"showPosition"),test_match:e(function(u,f){var b,y,W;if(this.options.backtrack_lexer){if(W={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)W.yylloc.range=this.yylloc.range.slice(0)}if(y=u[0].match(/(?:\r\n?|\n).*/g),y)this.yylineno+=y.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:y?y[y.length-1].length-y[y.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+u[0].length},this.yytext+=u[0],this.match+=u[0],this.matches=u,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(u[0].length),this.matched+=u[0],b=this.performAction.call(this,this.yy,this,f,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(b)return b;else if(this._backtrack){for(var i in W)this[i]=W[i];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var u,f,b,y;if(!this._more)this.yytext="",this.match="";var W=this._currentRules();for(var i=0;i<W.length;i++)if(b=this._input.match(this.rules[W[i]]),b&&(!f||b[0].length>f[0].length)){if(f=b,y=i,this.options.backtrack_lexer)if(u=this.test_match(b,W[i]),u!==!1)return u;else if(this._backtrack){f=!1;continue}else return!1;else if(!this.options.flex)break}if(f){if(u=this.test_match(f,W[y]),u!==!1)return u;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var f=this.next();if(f)return f;else return this.lex()},"lex"),begin:e(function(f){this.conditionStack.push(f)},"begin"),popState:e(function(){var f=this.conditionStack.length-1;if(f>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(f){if(f=this.conditionStack.length-1-Math.abs(f||0),f>=0)return this.conditionStack[f];else return"INITIAL"},"topState"),pushState:e(function(f){this.begin(f)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(f,b,y,W){var i=W;switch(y){case 0:return this.begin("open_directive"),"open_directive";break;case 1:return this.begin("acc_title"),31;break;case 2:return this.popState(),"acc_title_value";break;case 3:return this.begin("acc_descr"),33;break;case 4:return this.popState(),"acc_descr_value";break;case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return V}();C.lexer=E;function T(){this.yy={}}return e(T,"Parser"),T.prototype=C,C.Parser=T,new T}();$t.parser=$t;var Ne=$t;ut.default.extend(_e.default);ut.default.extend(De.default);ut.default.extend(Se.default);var be={friday:5,saturday:6},kt="",re="",ne=void 0,ie="",Et=[],Mt=[],ae=new Map,se=[],Pt=[],Ct="",oe="",Ce=["active","done","crit","milestone"],ce=[],At=!1,le=!1,ue="sunday",Rt="saturday",Jt=0,Be=e(function(){se=[],Pt=[],Ct="",ce=[],Vt=0,ee=void 0,Ot=void 0,st=[],kt="",re="",oe="",ne=void 0,ie="",Et=[],Mt=[],At=!1,le=!1,Jt=0,ae=new Map,A(),ue="sunday",Rt="saturday"},"clear"),je=e(function(t){re=t},"setAxisFormat"),He=e(function(){return re},"getAxisFormat"),Ge=e(function(t){ne=t},"setTickInterval"),Xe=e(function(){return ne},"getTickInterval"),qe=e(function(t){ie=t},"setTodayMarker"),Ue=e(function(){return ie},"getTodayMarker"),Ze=e(function(t){kt=t},"setDateFormat"),Qe=e(function(){At=!0},"enableInclusiveEndDates"),Ke=e(function(){return At},"endDatesAreInclusive"),$e=e(function(){le=!0},"enableTopAxis"),Je=e(function(){return le},"topAxisEnabled"),tr=e(function(t){oe=t},"setDisplayMode"),er=e(function(){return oe},"getDisplayMode"),rr=e(function(){return kt},"getDateFormat"),nr=e(function(t){Et=t.toLowerCase().split(/[\s,]+/)},"setIncludes"),ir=e(function(){return Et},"getIncludes"),ar=e(function(t){Mt=t.toLowerCase().split(/[\s,]+/)},"setExcludes"),sr=e(function(){return Mt},"getExcludes"),or=e(function(){return ae},"getLinks"),cr=e(function(t){Ct=t,se.push(t)},"addSection"),lr=e(function(){return se},"getSections"),ur=e(function(){let t=Te(),r=10,o=0;while(!t&&o<r)t=Te(),o++;return Pt=st,Pt},"getTasks"),Ee=e(function(t,r,o,l){if(l.includes(t.format(r.trim())))return!1;if(o.includes("weekends")&&(t.isoWeekday()===be[Rt]||t.isoWeekday()===be[Rt]+1))return!0;if(o.includes(t.format("dddd").toLowerCase()))return!0;return o.includes(t.format(r.trim()))},"isInvalidDate"),dr=e(function(t){ue=t},"setWeekday"),fr=e(function(){return ue},"getWeekday"),hr=e(function(t){Rt=t},"setWeekend"),Me=e(function(t,r,o,l){if(!o.length||t.manualEndTime)return;let a;if(t.startTime instanceof Date)a=ut.default(t.startTime);else a=ut.default(t.startTime,r,!0);a=a.add(1,"d");let m;if(t.endTime instanceof Date)m=ut.default(t.endTime);else m=ut.default(t.endTime,r,!0);let[p,z]=kr(a,m,r,o,l);t.endTime=p.toDate(),t.renderEndTime=z},"checkTaskDates"),kr=e(function(t,r,o,l,a){let m=!1,p=null;while(t<=r){if(!m)p=r.toDate();if(m=Ee(t,o,l,a),m)r=r.add(1,"d");t=t.add(1,"d")}return[r,p]},"fixTaskDates"),te=e(function(t,r,o){o=o.trim();let a=/^after\s+(?<ids>[\d\w- ]+)/.exec(o);if(a!==null){let p=null;for(let M of a.groups.ids.split(" ")){let B=bt(M);if(B!==void 0&&(!p||B.endTime>p.endTime))p=B}if(p)return p.endTime;let z=new Date;return z.setHours(0,0,0,0),z}let m=ut.default(o,r.trim(),!0);if(m.isValid())return m.toDate();else{n.debug("Invalid date:"+o),n.debug("With date format:"+r.trim());let p=new Date(o);if(p===void 0||isNaN(p.getTime())||p.getFullYear()<-1e4||p.getFullYear()>1e4)throw Error("Invalid date:"+o);return p}},"getStartDate"),Ae=e(function(t){let r=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());if(r!==null)return[Number.parseFloat(r[1]),r[2]];return[NaN,"ms"]},"parseDuration"),Ie=e(function(t,r,o,l=!1){o=o.trim();let m=/^until\s+(?<ids>[\d\w- ]+)/.exec(o);if(m!==null){let P=null;for(let j of m.groups.ids.split(" ")){let Y=bt(j);if(Y!==void 0&&(!P||Y.startTime<P.startTime))P=Y}if(P)return P.startTime;let Q=new Date;return Q.setHours(0,0,0,0),Q}let p=ut.default(o,r.trim(),!0);if(p.isValid()){if(l)p=p.add(1,"d");return p.toDate()}let z=ut.default(t),[M,B]=Ae(o);if(!Number.isNaN(M)){let P=z.add(M,B);if(P.isValid())z=P}return z.toDate()},"getEndDate"),Vt=0,St=e(function(t){if(t===void 0)return Vt=Vt+1,"task"+Vt;return t},"parseId"),mr=e(function(t,r){let o;if(r.substr(0,1)===":")o=r.substr(1,r.length);else o=r;let l=o.split(","),a={};de(l,a,Ce);for(let p=0;p<l.length;p++)l[p]=l[p].trim();let m="";switch(l.length){case 1:a.id=St(),a.startTime=t.endTime,m=l[0];break;case 2:a.id=St(),a.startTime=te(void 0,kt,l[0]),m=l[1];break;case 3:a.id=St(l[0]),a.startTime=te(void 0,kt,l[1]),m=l[2];break;default:}if(m)a.endTime=Ie(a.startTime,kt,m,At),a.manualEndTime=ut.default(m,"YYYY-MM-DD",!0).isValid(),Me(a,kt,Mt,Et);return a},"compileData"),gr=e(function(t,r){let o;if(r.substr(0,1)===":")o=r.substr(1,r.length);else o=r;let l=o.split(","),a={};de(l,a,Ce);for(let m=0;m<l.length;m++)l[m]=l[m].trim();switch(l.length){case 1:a.id=St(),a.startTime={type:"prevTaskEnd",id:t},a.endTime={data:l[0]};break;case 2:a.id=St(),a.startTime={type:"getStartDate",startData:l[0]},a.endTime={data:l[1]};break;case 3:a.id=St(l[0]),a.startTime={type:"getStartDate",startData:l[1]},a.endTime={data:l[2]};break;default:}return a},"parseData"),ee,Ot,st=[],Le={},pr=e(function(t,r){let o={section:Ct,type:Ct,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:r},task:t,classes:[]},l=gr(Ot,r);o.raw.startTime=l.startTime,o.raw.endTime=l.endTime,o.id=l.id,o.prevTaskId=Ot,o.active=l.active,o.done=l.done,o.crit=l.crit,o.milestone=l.milestone,o.order=Jt,Jt++;let a=st.push(o);Ot=o.id,Le[o.id]=a-1},"addTask"),bt=e(function(t){let r=Le[t];return st[r]},"findTaskById"),vr=e(function(t,r){let o={section:Ct,type:Ct,description:t,task:t,classes:[]},l=mr(ee,r);o.startTime=l.startTime,o.endTime=l.endTime,o.id=l.id,o.active=l.active,o.done=l.done,o.crit=l.crit,o.milestone=l.milestone,ee=o,Pt.push(o)},"addTaskOrg"),Te=e(function(){let t=e(function(o){let l=st[o],a="";switch(st[o].raw.startTime.type){case"prevTaskEnd":{let m=bt(l.prevTaskId);l.startTime=m.endTime;break}case"getStartDate":if(a=te(void 0,kt,st[o].raw.startTime.startData),a)st[o].startTime=a;break}if(st[o].startTime){if(st[o].endTime=Ie(st[o].startTime,kt,st[o].raw.endTime.data,At),st[o].endTime)st[o].processed=!0,st[o].manualEndTime=ut.default(st[o].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Me(st[o],kt,Mt,Et)}return st[o].processed},"compileTask"),r=!0;for(let[o,l]of st.entries())t(o),r=r&&l.processed;return r},"compileTasks"),br=e(function(t,r){let o=r;if(s().securityLevel!=="loose")o=we.sanitizeUrl(r);t.split(",").forEach(function(l){if(bt(l)!==void 0)Ye(l,()=>{window.open(o,"_self")}),ae.set(l,o)}),Fe(t,"clickable")},"setLink"),Fe=e(function(t,r){t.split(",").forEach(function(o){let l=bt(o);if(l!==void 0)l.classes.push(r)})},"setClass"),Tr=e(function(t,r,o){if(s().securityLevel!=="loose")return;if(r===void 0)return;let l=[];if(typeof o==="string"){l=o.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let m=0;m<l.length;m++){let p=l[m].trim();if(p.startsWith('"')&&p.endsWith('"'))p=p.substr(1,p.length-2);l[m]=p}}if(l.length===0)l.push(t);if(bt(t)!==void 0)Ye(t,()=>{S.runFunc(r,...l)})},"setClickFun"),Ye=e(function(t,r){ce.push(function(){let o=document.querySelector(`[id="${t}"]`);if(o!==null)o.addEventListener("click",function(){r()})},function(){let o=document.querySelector(`[id="${t}-text"]`);if(o!==null)o.addEventListener("click",function(){r()})})},"pushFun"),xr=e(function(t,r,o){t.split(",").forEach(function(l){Tr(l,r,o)}),Fe(t,"clickable")},"setClickEvent"),wr=e(function(t){ce.forEach(function(r){r(t)})},"bindFunctions"),_r={getConfig:e(()=>s().gantt,"getConfig"),clear:Be,setDateFormat:Ze,getDateFormat:rr,enableInclusiveEndDates:Qe,endDatesAreInclusive:Ke,enableTopAxis:$e,topAxisEnabled:Je,setAxisFormat:je,getAxisFormat:He,setTickInterval:Ge,getTickInterval:Xe,setTodayMarker:qe,getTodayMarker:Ue,setAccTitle:R,getAccTitle:I,setDiagramTitle:O,getDiagramTitle:N,setDisplayMode:tr,getDisplayMode:er,setAccDescription:L,getAccDescription:D,addSection:cr,getSections:lr,getTasks:ur,addTask:pr,findTaskById:bt,addTaskOrg:vr,setIncludes:nr,getIncludes:ir,setExcludes:ar,getExcludes:sr,setClickEvent:xr,setLink:br,getLinks:or,bindFunctions:wr,parseDuration:Ae,isInvalidDate:Ee,setWeekday:dr,getWeekday:fr,setWeekend:hr};function de(t,r,o){let l=!0;while(l)l=!1,o.forEach(function(a){let m="^\\s*"+a+"\\s*$",p=new RegExp(m);if(t[0].match(p))r[a]=!0,t.shift(1),l=!0})}e(de,"getTaskTags");var Dr=e(function(){n.debug("Something is calling, setConf, remove the call")},"setConf"),xe={monday:fi,tuesday:Du,wednesday:Nu,thursday:Hr,friday:Ou,saturday:Mu,sunday:Tn},Sr=e((t,r)=>{let o=[...t].map(()=>-1/0),l=[...t].sort((m,p)=>m.startTime-p.startTime||m.order-p.order),a=0;for(let m of l)for(let p=0;p<o.length;p++)if(m.startTime>=o[p]){if(o[p]=m.endTime,m.order=p+r,p>a)a=p;break}return a},"getMaxIntersections"),yt,Cr=e(function(t,r,o,l){let a=s().gantt,m=s().securityLevel,p;if(m==="sandbox")p=d("#i"+r);let z=m==="sandbox"?d(p.nodes()[0].contentDocument.body):d("body"),M=m==="sandbox"?p.nodes()[0].contentDocument:document,B=M.getElementById(r);if(yt=B.parentElement.offsetWidth,yt===void 0)yt=1200;if(a.useWidth!==void 0)yt=a.useWidth;let P=l.db.getTasks(),Q=[];for(let _ of P)Q.push(_.type);Q=K(Q);let j={},Y=2*a.topPadding;if(l.db.getDisplayMode()==="compact"||a.displayMode==="compact"){let _={};for(let C of P)if(_[C.section]===void 0)_[C.section]=[C];else _[C.section].push(C);let F=0;for(let C of Object.keys(_)){let E=Sr(_[C],F)+1;F+=E,Y+=E*(a.barHeight+a.barGap),j[C]=E}}else{Y+=P.length*(a.barHeight+a.barGap);for(let _ of Q)j[_]=P.filter((F)=>F.type===_).length}B.setAttribute("viewBox","0 0 "+yt+" "+Y);let w=z.select(`[id="${r}"]`),x=Tp().domain([wp(P,function(_){return _.startTime}),xp(P,function(_){return _.endTime})]).rangeRound([0,yt-a.leftPadding-a.rightPadding]);function G(_,F){let C=_.startTime,E=F.startTime,T=0;if(C>E)T=1;else if(C<E)T=-1;return T}e(G,"taskCompare"),P.sort(G),X(P,yt,Y),q(w,Y,yt,a.useMaxWidth),w.append("text").text(l.db.getDiagramTitle()).attr("x",yt/2).attr("y",a.titleTopMargin).attr("class","titleText");function X(_,F,C){let E=a.barHeight,T=E+a.barGap,{topPadding:V,leftPadding:u}=a,f=Kt().domain([0,Q.length]).range(["#00B9FA","#F95002"]).interpolate(kp);nt(T,V,u,F,C,_,l.db.getExcludes(),l.db.getIncludes()),ct(u,V,F,C),rt(_,T,V,u,E,f,F,C),it(T,V,u,E,f),et(u,V,F,C)}e(X,"makeGantt");function rt(_,F,C,E,T,V,u){let b=[...new Set(_.map((k)=>k.order))].map((k)=>_.find((c)=>c.order===k));w.append("g").selectAll("rect").data(b).enter().append("rect").attr("x",0).attr("y",function(k,c){return c=k.order,c*F+C-2}).attr("width",function(){return u-a.rightPadding/2}).attr("height",F).attr("class",function(k){for(let[c,Z]of Q.entries())if(k.type===Z)return"section section"+c%a.numberSectionStyles;return"section section0"});let y=w.append("g").selectAll("rect").data(_).enter(),W=l.db.getLinks();if(y.append("rect").attr("id",function(k){return k.id}).attr("rx",3).attr("ry",3).attr("x",function(k){if(k.milestone)return x(k.startTime)+E+0.5*(x(k.endTime)-x(k.startTime))-0.5*T;return x(k.startTime)+E}).attr("y",function(k,c){return c=k.order,c*F+C}).attr("width",function(k){if(k.milestone)return T;return x(k.renderEndTime||k.endTime)-x(k.startTime)}).attr("height",T).attr("transform-origin",function(k,c){return c=k.order,(x(k.startTime)+E+0.5*(x(k.endTime)-x(k.startTime))).toString()+"px "+(c*F+C+0.5*T).toString()+"px"}).attr("class",function(k){let Z="";if(k.classes.length>0)Z=k.classes.join(" ");let H=0;for(let[ot,J]of Q.entries())if(k.type===J)H=ot%a.numberSectionStyles;let U="";if(k.active)if(k.crit)U+=" activeCrit";else U=" active";else if(k.done)if(k.crit)U=" doneCrit";else U=" done";else if(k.crit)U+=" crit";if(U.length===0)U=" task";if(k.milestone)U=" milestone "+U;return U+=H,U+=" "+Z,"task"+U}),y.append("text").attr("id",function(k){return k.id+"-text"}).text(function(k){return k.task}).attr("font-size",a.fontSize).attr("x",function(k){let c=x(k.startTime),Z=x(k.renderEndTime||k.endTime);if(k.milestone)c+=0.5*(x(k.endTime)-x(k.startTime))-0.5*T;if(k.milestone)Z=c+T;let H=this.getBBox().width;if(H>Z-c)if(Z+H+1.5*a.leftPadding>u)return c+E-5;else return Z+E+5;else return(Z-c)/2+c+E}).attr("y",function(k,c){return c=k.order,c*F+a.barHeight/2+(a.fontSize/2-2)+C}).attr("text-height",T).attr("class",function(k){let c=x(k.startTime),Z=x(k.endTime);if(k.milestone)Z=c+T;let H=this.getBBox().width,U="";if(k.classes.length>0)U=k.classes.join(" ");let ot=0;for(let[Tt,tt]of Q.entries())if(k.type===tt)ot=Tt%a.numberSectionStyles;let J="";if(k.active)if(k.crit)J="activeCritText"+ot;else J="activeText"+ot;if(k.done)if(k.crit)J=J+" doneCritText"+ot;else J=J+" doneText"+ot;else if(k.crit)J=J+" critText"+ot;if(k.milestone)J+=" milestoneText";if(H>Z-c)if(Z+H+1.5*a.leftPadding>u)return U+" taskTextOutsideLeft taskTextOutside"+ot+" "+J;else return U+" taskTextOutsideRight taskTextOutside"+ot+" "+J+" width-"+H;else return U+" taskText taskText"+ot+" "+J+" width-"+H}),s().securityLevel==="sandbox"){let k;k=d("#i"+r);let c=k.nodes()[0].contentDocument;y.filter(function(Z){return W.has(Z.id)}).each(function(Z){var H=c.querySelector("#"+Z.id),U=c.querySelector("#"+Z.id+"-text");let ot=H.parentNode;var J=c.createElement("a");J.setAttribute("xlink:href",W.get(Z.id)),J.setAttribute("target","_top"),ot.appendChild(J),J.appendChild(H),J.appendChild(U)})}}e(rt,"drawRects");function nt(_,F,C,E,T,V,u,f){if(u.length===0&&f.length===0)return;let b,y;for(let{startTime:H,endTime:U}of V){if(b===void 0||H<b)b=H;if(y===void 0||U>y)y=U}if(!b||!y)return;if(zt.default(y).diff(zt.default(b),"year")>5){n.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}let W=l.db.getDateFormat(),i=[],k=null,c=zt.default(b);while(c.valueOf()<=y){if(l.db.isInvalidDate(c,W,u,f))if(!k)k={start:c,end:c};else k.end=c;else if(k)i.push(k),k=null;c=c.add(1,"d")}w.append("g").selectAll("rect").data(i).enter().append("rect").attr("id",function(H){return"exclude-"+H.start.format("YYYY-MM-DD")}).attr("x",function(H){return x(H.start)+C}).attr("y",a.gridLineStartPadding).attr("width",function(H){let U=H.end.add(1,"day");return x(U)-x(H.start)}).attr("height",T-F-a.gridLineStartPadding).attr("transform-origin",function(H,U){return(x(H.start)+C+0.5*(x(H.end)-x(H.start))).toString()+"px "+(U*_+0.5*T).toString()+"px"}).attr("class","exclude-range")}e(nt,"drawExcludeDays");function ct(_,F,C,E){let T=ye(x).tickSize(-E+F+a.gridLineStartPadding).tickFormat(ia(l.db.getAxisFormat()||a.axisFormat||"%Y-%m-%d")),u=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(l.db.getTickInterval()||a.tickInterval);if(u!==null){let f=u[1],b=u[2],y=l.db.getWeekday()||a.weekday;switch(b){case"millisecond":T.ticks(ci.every(f));break;case"second":T.ticks(Yt.every(f));break;case"minute":T.ticks(ui.every(f));break;case"hour":T.ticks(di.every(f));break;case"day":T.ticks(yr.every(f));break;case"week":T.ticks(xe[y].every(f));break;case"month":T.ticks(hi.every(f));break}}if(w.append("g").attr("class","grid").attr("transform","translate("+_+", "+(E-50)+")").call(T).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),l.db.topAxisEnabled()||a.topAxis){let f=me(x).tickSize(-E+F+a.gridLineStartPadding).tickFormat(ia(l.db.getAxisFormat()||a.axisFormat||"%Y-%m-%d"));if(u!==null){let b=u[1],y=u[2],W=l.db.getWeekday()||a.weekday;switch(y){case"millisecond":f.ticks(ci.every(b));break;case"second":f.ticks(Yt.every(b));break;case"minute":f.ticks(ui.every(b));break;case"hour":f.ticks(di.every(b));break;case"day":f.ticks(yr.every(b));break;case"week":f.ticks(xe[W].every(b));break;case"month":f.ticks(hi.every(b));break}}w.append("g").attr("class","grid").attr("transform","translate("+_+", "+F+")").call(f).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}e(ct,"makeGrid");function it(_,F){let C=0,E=Object.keys(j).map((T)=>[T,j[T]]);w.append("g").selectAll("text").data(E).enter().append(function(T){let V=T[0].split(h.lineBreakRegex),u=-(V.length-1)/2,f=M.createElementNS("http://www.w3.org/2000/svg","text");f.setAttribute("dy",u+"em");for(let[b,y]of V.entries()){let W=M.createElementNS("http://www.w3.org/2000/svg","tspan");if(W.setAttribute("alignment-baseline","central"),W.setAttribute("x","10"),b>0)W.setAttribute("dy","1em");W.textContent=y,f.appendChild(W)}return f}).attr("x",10).attr("y",function(T,V){if(V>0)for(let u=0;u<V;u++)return C+=E[V-1][1],T[1]*_/2+C*_+F;else return T[1]*_/2+F}).attr("font-size",a.sectionFontSize).attr("class",function(T){for(let[V,u]of Q.entries())if(T[0]===u)return"sectionTitle sectionTitle"+V%a.numberSectionStyles;return"sectionTitle"})}e(it,"vertLabels");function et(_,F,C,E){let T=l.db.getTodayMarker();if(T==="off")return;let V=w.append("g").attr("class","today"),u=new Date,f=V.append("line");if(f.attr("x1",x(u)+_).attr("x2",x(u)+_).attr("y1",a.titleTopMargin).attr("y2",E-a.titleTopMargin).attr("class","today"),T!=="")f.attr("style",T.replace(/,/g,";"))}e(et,"drawToday");function K(_){let F={},C=[];for(let E=0,T=_.length;E<T;++E)if(!Object.prototype.hasOwnProperty.call(F,_[E]))F[_[E]]=!0,C.push(_[E]);return C}e(K,"checkUnique")},"draw"),Er={setConf:Dr,draw:Cr},Mr=e((t)=>`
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
`,"getStyles"),Ar=Mr,Vr={parser:Ne,db:_r,renderer:Er,styles:Ar};export{Vr as diagram};
