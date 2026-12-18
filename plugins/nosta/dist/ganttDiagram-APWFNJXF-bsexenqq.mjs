import"./bin-e3527rg0.mjs";import{ic,e,n,g,V,C,I,D,N,O,P,M,o,dn,f,T}from"./bin-ejt7ewwq.mjs";import{nm,im,om,Ci,or,Ri,Ii,Ir,zn,Li,Td,Ed,nn,_d,Ad,Di,Sa,sr,sm}from"./bin-sgd72f27.mjs";import{x,b}from"./bin-xgwdbcp0.mjs";var me=b(function(Ht,Gt){(function(t,r){typeof Ht=="object"&&typeof Gt<"u"?Gt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_isoWeek=r()})(Ht,function(){var t="day";return function(r,s,l){var a=function(R){return R.add(4-R.isoWeekday(),t)},k=s.prototype;k.isoWeekYear=function(){return a(this).year()},k.isoWeek=function(R){if(!this.$utils().u(R))return this.add(7*(R-this.isoWeek()),t);var L,j,B,Q,H=a(this),Y=(L=this.isoWeekYear(),j=this.$u,B=(j?l.utc:l)().year(L).startOf("year"),Q=4-B.isoWeekday(),B.isoWeekday()>4&&(Q+=7),B.add(Q,t));return H.diff(Y,"week")+1},k.isoWeekday=function(R){return this.$utils().u(R)?this.day()||7:this.day(this.day()%7?R:R-7)};var y=k.startOf;k.startOf=function(R,L){var j=this.$utils(),B=!!j.u(L)||L;return j.p(R)==="isoweek"?B?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):y.bind(this)(R,L)}}})});var ye=b(function(Xt,qt){(function(t,r){typeof Xt=="object"&&typeof qt<"u"?qt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_customParseFormat=r()})(Xt,function(){var t={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},r=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,s=/\d/,l=/\d\d/,a=/\d\d?/,k=/\d*[^-_:/,()\s\d]+/,y={},R=function(_){return(_=+_)+(_>68?1900:2000)},L=function(_){return function(w){this[_]=+w}},j=[/[+-]\d\d:?(\d\d)?|Z/,function(_){(this.zone||(this.zone={})).offset=function(w){if(!w)return 0;if(w==="Z")return 0;var X=w.match(/([+-]|\d\d)/g),q=60*X[1]+(+X[2]||0);return q===0?0:X[0]==="+"?-q:q}(_)}],B=function(_){var w=y[_];return w&&(w.indexOf?w:w.s.concat(w.f))},Q=function(_,w){var X,q=y.meridiem;if(q){for(var rt=1;rt<=24;rt+=1)if(_.indexOf(q(rt,0,w))>-1){X=rt>12;break}}else X=_===(w?"pm":"PM");return X},H={A:[k,function(_){this.afternoon=Q(_,!1)}],a:[k,function(_){this.afternoon=Q(_,!0)}],Q:[s,function(_){this.month=3*(_-1)+1}],S:[s,function(_){this.milliseconds=100*+_}],SS:[l,function(_){this.milliseconds=10*+_}],SSS:[/\d{3}/,function(_){this.milliseconds=+_}],s:[a,L("seconds")],ss:[a,L("seconds")],m:[a,L("minutes")],mm:[a,L("minutes")],H:[a,L("hours")],h:[a,L("hours")],HH:[a,L("hours")],hh:[a,L("hours")],D:[a,L("day")],DD:[l,L("day")],Do:[k,function(_){var w=y.ordinal,X=_.match(/\d+/);if(this.day=X[0],w)for(var q=1;q<=31;q+=1)w(q).replace(/\[|\]/g,"")===_&&(this.day=q)}],w:[a,L("week")],ww:[l,L("week")],M:[a,L("month")],MM:[l,L("month")],MMM:[k,function(_){var w=B("months"),X=(B("monthsShort")||w.map(function(q){return q.slice(0,3)})).indexOf(_)+1;if(X<1)throw Error();this.month=X%12||X}],MMMM:[k,function(_){var w=B("months").indexOf(_)+1;if(w<1)throw Error();this.month=w%12||w}],Y:[/[+-]?\d+/,L("year")],YY:[l,function(_){this.year=R(_)}],YYYY:[/\d{4}/,L("year")],Z:j,ZZ:j};function Y(_){var w,X;w=_,X=y&&y.formats;for(var q=(_=w.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(S,F,E){var A=E&&E.toUpperCase();return F||X[E]||t[E]||X[A].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(v,z,u){return z||u.slice(1)})})).match(r),rt=q.length,nt=0;nt<rt;nt+=1){var ct=q[nt],it=H[ct],et=it&&it[0],K=it&&it[1];q[nt]=K?{regex:et,parser:K}:ct.replace(/^\[|\]$/g,"")}return function(S){for(var F={},E=0,A=0;E<rt;E+=1){var v=q[E];if(typeof v=="string")A+=v.length;else{var{regex:z,parser:u}=v,d=S.slice(A),p=z.exec(d)[0];u.call(F,p),S=S.replace(p,"")}}return function(m){var W=m.afternoon;if(W!==void 0){var i=m.hours;W?i<12&&(m.hours+=12):i===12&&(m.hours=0),delete m.afternoon}}(F),F}}return function(_,w,X){X.p.customParseFormat=!0,_&&_.parseTwoDigitYear&&(R=_.parseTwoDigitYear);var q=w.prototype,rt=q.parse;q.parse=function(nt){var{date:ct,utc:it,args:et}=nt;this.$u=it;var K=et[1];if(typeof K=="string"){var S=et[2]===!0,F=et[3]===!0,E=S||F,A=et[2];F&&(A=et[2]),y=this.$locale(),!S&&A&&(y=X.Ls[A]),this.$d=function(d,p,m,W){try{if(["x","X"].indexOf(p)>-1)return new Date((p==="X"?1000:1)*d);var i=Y(p)(d),{year:h,month:c,day:Z,hours:G,minutes:U,seconds:ot,milliseconds:J,zone:Tt,week:tt}=i,ft=new Date,gt=Z||(h||c?1:ft.getDate()),pt=h||ft.getFullYear(),xt=0;h&&!c||(xt=c>0?c-1:ft.getMonth());var wt,_t=G||0,at=U||0,vt=ot||0,ht=J||0;return Tt?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht+60*Tt.offset*1000)):m?new Date(Date.UTC(pt,xt,gt,_t,at,vt,ht)):(wt=new Date(pt,xt,gt,_t,at,vt,ht),tt&&(wt=W(wt).week(tt).toDate()),wt)}catch(lt){return new Date("")}}(ct,K,it,X),this.init(),A&&A!==!0&&(this.$L=this.locale(A).$L),E&&ct!=this.format(K)&&(this.$d=new Date("")),y={}}else if(K instanceof Array)for(var v=K.length,z=1;z<=v;z+=1){et[1]=K[z-1];var u=X.apply(this,et);if(u.isValid()){this.$d=u.$d,this.$L=u.$L,this.init();break}z===v&&(this.$d=new Date(""))}else rt.call(this,nt)}}})});var ge=b(function(Ut,Zt){(function(t,r){typeof Ut=="object"&&typeof Zt<"u"?Zt.exports=r():typeof define=="function"&&define.amd?define(r):(t=typeof globalThis<"u"?globalThis:t||self).dayjs_plugin_advancedFormat=r()})(Ut,function(){return function(t,r){var s=r.prototype,l=s.format;s.format=function(a){var k=this,y=this.$locale();if(!this.isValid())return l.bind(this)(a);var R=this.$utils(),L=(a||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(j){switch(j){case"Q":return Math.ceil((k.$M+1)/3);case"Do":return y.ordinal(k.$D);case"gggg":return k.weekYear();case"GGGG":return k.isoWeekYear();case"wo":return y.ordinal(k.week(),"W");case"w":case"ww":return R.s(k.week(),j==="w"?1:2,"0");case"W":case"WW":return R.s(k.isoWeek(),j==="W"?1:2,"0");case"k":case"kk":return R.s(String(k.$H===0?24:k.$H),j==="k"?1:2,"0");case"X":return Math.floor(k.$d.getTime()/1000);case"x":return k.$d.getTime();case"z":return"["+k.offsetName()+"]";case"zzz":return"["+k.offsetName("long")+"]";default:return j}});return l.bind(this)(L)}}})});function Fe(t){return t}var Yt=1,Bt=2,jt=3,Ft=4,de=0.000001;function Ye(t){return"translate("+t+",0)"}function We(t){return"translate(0,"+t+")"}function Ve(t){return(r)=>+t(r)}function Oe(t,r){if(r=Math.max(0,t.bandwidth()-r*2)/2,t.round())r=Math.round(r);return(s)=>+t(s)+r}function ze(){return!this.__axis}function fe(t,r){var s=[],l=null,a=null,k=6,y=6,R=3,L=typeof window<"u"&&window.devicePixelRatio>1?0:0.5,j=t===Yt||t===Ft?-1:1,B=t===Ft||t===Bt?"x":"y",Q=t===Yt||t===jt?Ye:We;function H(Y){var _=l==null?r.ticks?r.ticks.apply(r,s):r.domain():l,w=a==null?r.tickFormat?r.tickFormat.apply(r,s):Fe:a,X=Math.max(k,0)+R,q=r.range(),rt=+q[0]+L,nt=+q[q.length-1]+L,ct=(r.bandwidth?Oe:Ve)(r.copy(),L),it=Y.selection?Y.selection():Y,et=it.selectAll(".domain").data([null]),K=it.selectAll(".tick").data(_,r).order(),S=K.exit(),F=K.enter().append("g").attr("class","tick"),E=K.select("line"),A=K.select("text");if(et=et.merge(et.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),K=K.merge(F),E=E.merge(F.append("line").attr("stroke","currentColor").attr(B+"2",j*k)),A=A.merge(F.append("text").attr("fill","currentColor").attr(B,j*X).attr("dy",t===Yt?"0em":t===jt?"0.71em":"0.32em")),Y!==it)et=et.transition(Y),K=K.transition(Y),E=E.transition(Y),A=A.transition(Y),S=S.transition(Y).attr("opacity",de).attr("transform",function(v){return isFinite(v=ct(v))?Q(v+L):this.getAttribute("transform")}),F.attr("opacity",de).attr("transform",function(v){var z=this.parentNode.__axis;return Q((z&&isFinite(z=z(v))?z:ct(v))+L)});S.remove(),et.attr("d",t===Ft||t===Bt?y?"M"+j*y+","+rt+"H"+L+"V"+nt+"H"+j*y:"M"+L+","+rt+"V"+nt:y?"M"+rt+","+j*y+"V"+L+"H"+nt+"V"+j*y:"M"+rt+","+L+"H"+nt),K.attr("opacity",1).attr("transform",function(v){return Q(ct(v)+L)}),E.attr(B+"2",j*k),A.attr(B,j*X).text(w),it.filter(ze).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",t===Bt?"start":t===Ft?"end":"middle"),it.each(function(){this.__axis=ct})}return H.scale=function(Y){return arguments.length?(r=Y,H):r},H.ticks=function(){return s=Array.from(arguments),H},H.tickArguments=function(Y){return arguments.length?(s=Y==null?[]:Array.from(Y),H):s.slice()},H.tickValues=function(Y){return arguments.length?(l=Y==null?null:Array.from(Y),H):l&&l.slice()},H.tickFormat=function(Y){return arguments.length?(a=Y,H):a},H.tickSize=function(Y){return arguments.length?(k=y=+Y,H):k},H.tickSizeInner=function(Y){return arguments.length?(k=+Y,H):k},H.tickSizeOuter=function(Y){return arguments.length?(y=+Y,H):y},H.tickPadding=function(Y){return arguments.length?(R=+Y,H):R},H.offset=function(Y){return arguments.length?(L=+Y,H):L},H}function he(t){return fe(Yt,t)}function ke(t){return fe(jt,t)}var Te=x(dn(),1),ut=x(ic(),1),xe=x(me(),1),we=x(ye(),1),_e=x(ge(),1),Ot=x(ic(),1);var Qt=function(){var t=e(function(z,u,d,p){for(d=d||{},p=z.length;p--;d[z[p]]=u);return d},"o"),r=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],s=[1,26],l=[1,27],a=[1,28],k=[1,29],y=[1,30],R=[1,31],L=[1,32],j=[1,33],B=[1,34],Q=[1,9],H=[1,10],Y=[1,11],_=[1,12],w=[1,13],X=[1,14],q=[1,15],rt=[1,16],nt=[1,19],ct=[1,20],it=[1,21],et=[1,22],K=[1,23],S=[1,25],F=[1,35],E={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:e(function(u,d,p,m,W,i,h){var c=i.length-1;switch(W){case 1:return i[c-1];case 2:this.$=[];break;case 3:i[c-1].push(i[c]),this.$=i[c-1];break;case 4:case 5:this.$=i[c];break;case 6:case 7:this.$=[];break;case 8:m.setWeekday("monday");break;case 9:m.setWeekday("tuesday");break;case 10:m.setWeekday("wednesday");break;case 11:m.setWeekday("thursday");break;case 12:m.setWeekday("friday");break;case 13:m.setWeekday("saturday");break;case 14:m.setWeekday("sunday");break;case 15:m.setWeekend("friday");break;case 16:m.setWeekend("saturday");break;case 17:m.setDateFormat(i[c].substr(11)),this.$=i[c].substr(11);break;case 18:m.enableInclusiveEndDates(),this.$=i[c].substr(18);break;case 19:m.TopAxis(),this.$=i[c].substr(8);break;case 20:m.setAxisFormat(i[c].substr(11)),this.$=i[c].substr(11);break;case 21:m.setTickInterval(i[c].substr(13)),this.$=i[c].substr(13);break;case 22:m.setExcludes(i[c].substr(9)),this.$=i[c].substr(9);break;case 23:m.setIncludes(i[c].substr(9)),this.$=i[c].substr(9);break;case 24:m.setTodayMarker(i[c].substr(12)),this.$=i[c].substr(12);break;case 27:m.setDiagramTitle(i[c].substr(6)),this.$=i[c].substr(6);break;case 28:this.$=i[c].trim(),m.setAccTitle(this.$);break;case 29:case 30:this.$=i[c].trim(),m.setAccDescription(this.$);break;case 31:m.addSection(i[c].substr(8)),this.$=i[c].substr(8);break;case 33:m.addTask(i[c-1],i[c]),this.$="task";break;case 34:this.$=i[c-1],m.setClickEvent(i[c-1],i[c],null);break;case 35:this.$=i[c-2],m.setClickEvent(i[c-2],i[c-1],i[c]);break;case 36:this.$=i[c-2],m.setClickEvent(i[c-2],i[c-1],null),m.setLink(i[c-2],i[c]);break;case 37:this.$=i[c-3],m.setClickEvent(i[c-3],i[c-2],i[c-1]),m.setLink(i[c-3],i[c]);break;case 38:this.$=i[c-2],m.setClickEvent(i[c-2],i[c],null),m.setLink(i[c-2],i[c-1]);break;case 39:this.$=i[c-3],m.setClickEvent(i[c-3],i[c-1],i[c]),m.setLink(i[c-3],i[c-2]);break;case 40:this.$=i[c-1],m.setLink(i[c-1],i[c]);break;case 41:case 47:this.$=i[c-1]+" "+i[c];break;case 42:case 43:case 45:this.$=i[c-2]+" "+i[c-1]+" "+i[c];break;case 44:case 46:this.$=i[c-3]+" "+i[c-2]+" "+i[c-1]+" "+i[c];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(r,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:s,13:l,14:a,15:k,16:y,17:R,18:L,19:18,20:j,21:B,22:Q,23:H,24:Y,25:_,26:w,27:X,28:q,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:S,40:F},t(r,[2,7],{1:[2,1]}),t(r,[2,3]),{9:36,11:17,12:s,13:l,14:a,15:k,16:y,17:R,18:L,19:18,20:j,21:B,22:Q,23:H,24:Y,25:_,26:w,27:X,28:q,29:rt,30:nt,31:ct,33:it,35:et,36:K,37:24,38:S,40:F},t(r,[2,5]),t(r,[2,6]),t(r,[2,17]),t(r,[2,18]),t(r,[2,19]),t(r,[2,20]),t(r,[2,21]),t(r,[2,22]),t(r,[2,23]),t(r,[2,24]),t(r,[2,25]),t(r,[2,26]),t(r,[2,27]),{32:[1,37]},{34:[1,38]},t(r,[2,30]),t(r,[2,31]),t(r,[2,32]),{39:[1,39]},t(r,[2,8]),t(r,[2,9]),t(r,[2,10]),t(r,[2,11]),t(r,[2,12]),t(r,[2,13]),t(r,[2,14]),t(r,[2,15]),t(r,[2,16]),{41:[1,40],43:[1,41]},t(r,[2,4]),t(r,[2,28]),t(r,[2,29]),t(r,[2,33]),t(r,[2,34],{42:[1,42],43:[1,43]}),t(r,[2,40],{41:[1,44]}),t(r,[2,35],{43:[1,45]}),t(r,[2,36]),t(r,[2,38],{42:[1,46]}),t(r,[2,37]),t(r,[2,39])],defaultActions:{},parseError:e(function(u,d){if(d.recoverable)this.trace(u);else{var p=Error(u);throw p.hash=d,p}},"parseError"),parse:e(function(u){var d=this,p=[0],m=[],W=[null],i=[],h=this.table,c="",Z=0,G=0,U=0,ot=2,J=1,Tt=i.slice.call(arguments,1),tt=Object.create(this.lexer),ft={yy:{}};for(var gt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,gt))ft.yy[gt]=this.yy[gt];if(tt.setInput(u,ft.yy),ft.yy.lexer=tt,ft.yy.parser=this,typeof tt.yylloc>"u")tt.yylloc={};var pt=tt.yylloc;i.push(pt);var xt=tt.options&&tt.options.ranges;if(typeof ft.yy.parseError==="function")this.parseError=ft.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function wt(dt){p.length=p.length-2*dt,W.length=W.length-dt,i.length=i.length-dt}e(wt,"popStack");function _t(){var dt=m.pop()||tt.lex()||J;if(typeof dt!=="number"){if(dt instanceof Array)m=dt,dt=m.pop();dt=d.symbols_[dt]||dt}return dt}e(_t,"lex");var at,vt,ht,lt,Ar,Rt,Dt={},It,mt,ue,Lt;while(!0){if(ht=p[p.length-1],this.defaultActions[ht])lt=this.defaultActions[ht];else{if(at===null||typeof at>"u")at=_t();lt=h[ht]&&h[ht][at]}if(typeof lt>"u"||!lt.length||!lt[0]){var Nt="";Lt=[];for(It in h[ht])if(this.terminals_[It]&&It>ot)Lt.push("'"+this.terminals_[It]+"'");if(tt.showPosition)Nt="Parse error on line "+(Z+1)+`:
`+tt.showPosition()+`
Expecting `+Lt.join(", ")+", got '"+(this.terminals_[at]||at)+"'";else Nt="Parse error on line "+(Z+1)+": Unexpected "+(at==J?"end of input":"'"+(this.terminals_[at]||at)+"'");this.parseError(Nt,{text:tt.match,token:this.terminals_[at]||at,line:tt.yylineno,loc:pt,expected:Lt})}if(lt[0]instanceof Array&&lt.length>1)throw Error("Parse Error: multiple actions possible at state: "+ht+", token: "+at);switch(lt[0]){case 1:if(p.push(at),W.push(tt.yytext),i.push(tt.yylloc),p.push(lt[1]),at=null,!vt){if(G=tt.yyleng,c=tt.yytext,Z=tt.yylineno,pt=tt.yylloc,U>0)U--}else at=vt,vt=null;break;case 2:if(mt=this.productions_[lt[1]][1],Dt.$=W[W.length-mt],Dt._$={first_line:i[i.length-(mt||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(mt||1)].first_column,last_column:i[i.length-1].last_column},xt)Dt._$.range=[i[i.length-(mt||1)].range[0],i[i.length-1].range[1]];if(Rt=this.performAction.apply(Dt,[c,G,Z,ft.yy,lt[1],W,i].concat(Tt)),typeof Rt<"u")return Rt;if(mt)p=p.slice(0,-1*mt*2),W=W.slice(0,-1*mt),i=i.slice(0,-1*mt);p.push(this.productions_[lt[1]][0]),W.push(Dt.$),i.push(Dt._$),ue=h[p[p.length-2]][p[p.length-1]],p.push(ue);break;case 3:return!0}}return!0},"parse")},A=function(){var z={EOF:1,parseError:e(function(d,p){if(this.yy.parser)this.yy.parser.parseError(d,p);else throw Error(d)},"parseError"),setInput:e(function(u,d){if(this.yy=d||this.yy||{},this._input=u,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var u=this._input[0];this.yytext+=u,this.yyleng++,this.offset++,this.match+=u,this.matched+=u;var d=u.match(/(?:\r\n?|\n).*/g);if(d)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),u},"input"),unput:e(function(u){var d=u.length,p=u.split(/(?:\r\n?|\n)/g);this._input=u+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var m=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),p.length-1)this.yylineno-=p.length-1;var W=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:p?(p.length===m.length?this.yylloc.first_column:0)+m[m.length-p.length].length-p[0].length:this.yylloc.first_column-d},this.options.ranges)this.yylloc.range=[W[0],W[0]+this.yyleng-d];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(u){this.unput(this.match.slice(u))},"less"),pastInput:e(function(){var u=this.matched.substr(0,this.matched.length-this.match.length);return(u.length>20?"...":"")+u.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var u=this.match;if(u.length<20)u+=this._input.substr(0,20-u.length);return(u.substr(0,20)+(u.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var u=this.pastInput(),d=Array(u.length+1).join("-");return u+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:e(function(u,d){var p,m,W;if(this.options.backtrack_lexer){if(W={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)W.yylloc.range=this.yylloc.range.slice(0)}if(m=u[0].match(/(?:\r\n?|\n).*/g),m)this.yylineno+=m.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:m?m[m.length-1].length-m[m.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+u[0].length},this.yytext+=u[0],this.match+=u[0],this.matches=u,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(u[0].length),this.matched+=u[0],p=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(p)return p;else if(this._backtrack){for(var i in W)this[i]=W[i];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var u,d,p,m;if(!this._more)this.yytext="",this.match="";var W=this._currentRules();for(var i=0;i<W.length;i++)if(p=this._input.match(this.rules[W[i]]),p&&(!d||p[0].length>d[0].length)){if(d=p,m=i,this.options.backtrack_lexer)if(u=this.test_match(p,W[i]),u!==!1)return u;else if(this._backtrack){d=!1;continue}else return!1;else if(!this.options.flex)break}if(d){if(u=this.test_match(d,W[m]),u!==!1)return u;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var d=this.next();if(d)return d;else return this.lex()},"lex"),begin:e(function(d){this.conditionStack.push(d)},"begin"),popState:e(function(){var d=this.conditionStack.length-1;if(d>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(d){if(d=this.conditionStack.length-1-Math.abs(d||0),d>=0)return this.conditionStack[d];else return"INITIAL"},"topState"),pushState:e(function(d){this.begin(d)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(d,p,m,W){var i=W;switch(m){case 0:return this.begin("open_directive"),"open_directive";break;case 1:return this.begin("acc_title"),31;break;case 2:return this.popState(),"acc_title_value";break;case 3:return this.begin("acc_descr"),33;break;case 4:return this.popState(),"acc_descr_value";break;case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return z}();E.lexer=A;function v(){this.yy={}}return e(v,"Parser"),v.prototype=E,E.Parser=v,new v}();Qt.parser=Qt;var Pe=Qt;ut.default.extend(xe.default);ut.default.extend(we.default);ut.default.extend(_e.default);var pe={friday:5,saturday:6},kt="",te="",ee=void 0,re="",Et=[],Mt=[],ne=new Map,ie=[],zt=[],Ct="",ae="",De=["active","done","crit","milestone"],se=[],At=!1,oe=!1,ce="sunday",Pt="saturday",Kt=0,Re=e(function(){ie=[],zt=[],Ct="",se=[],Wt=0,Jt=void 0,Vt=void 0,st=[],kt="",te="",ae="",ee=void 0,re="",Et=[],Mt=[],At=!1,oe=!1,Kt=0,ne=new Map,C(),ce="sunday",Pt="saturday"},"clear"),Ne=e(function(t){te=t},"setAxisFormat"),Be=e(function(){return te},"getAxisFormat"),je=e(function(t){ee=t},"setTickInterval"),He=e(function(){return ee},"getTickInterval"),Ge=e(function(t){re=t},"setTodayMarker"),Xe=e(function(){return re},"getTodayMarker"),qe=e(function(t){kt=t},"setDateFormat"),Ue=e(function(){At=!0},"enableInclusiveEndDates"),Ze=e(function(){return At},"endDatesAreInclusive"),Qe=e(function(){oe=!0},"enableTopAxis"),Ke=e(function(){return oe},"topAxisEnabled"),$e=e(function(t){ae=t},"setDisplayMode"),Je=e(function(){return ae},"getDisplayMode"),tr=e(function(){return kt},"getDateFormat"),er=e(function(t){Et=t.toLowerCase().split(/[\s,]+/)},"setIncludes"),rr=e(function(){return Et},"getIncludes"),nr=e(function(t){Mt=t.toLowerCase().split(/[\s,]+/)},"setExcludes"),ir=e(function(){return Mt},"getExcludes"),ar=e(function(){return ne},"getLinks"),cr=e(function(t){Ct=t,ie.push(t)},"addSection"),lr=e(function(){return ie},"getSections"),ur=e(function(){let t=ve(),r=10,s=0;while(!t&&s<r)t=ve(),s++;return zt=st,zt},"getTasks"),Se=e(function(t,r,s,l){if(l.includes(t.format(r.trim())))return!1;if(s.includes("weekends")&&(t.isoWeekday()===pe[Pt]||t.isoWeekday()===pe[Pt]+1))return!0;if(s.includes(t.format("dddd").toLowerCase()))return!0;return s.includes(t.format(r.trim()))},"isInvalidDate"),dr=e(function(t){ce=t},"setWeekday"),fr=e(function(){return ce},"getWeekday"),hr=e(function(t){Pt=t},"setWeekend"),Ce=e(function(t,r,s,l){if(!s.length||t.manualEndTime)return;let a;if(t.startTime instanceof Date)a=ut.default(t.startTime);else a=ut.default(t.startTime,r,!0);a=a.add(1,"d");let k;if(t.endTime instanceof Date)k=ut.default(t.endTime);else k=ut.default(t.endTime,r,!0);let[y,R]=kr(a,k,r,s,l);t.endTime=y.toDate(),t.renderEndTime=R},"checkTaskDates"),kr=e(function(t,r,s,l,a){let k=!1,y=null;while(t<=r){if(!k)y=r.toDate();if(k=Se(t,s,l,a),k)r=r.add(1,"d");t=t.add(1,"d")}return[r,y]},"fixTaskDates"),$t=e(function(t,r,s){s=s.trim();let a=/^after\s+(?<ids>[\d\w- ]+)/.exec(s);if(a!==null){let y=null;for(let L of a.groups.ids.split(" ")){let j=bt(L);if(j!==void 0&&(!y||j.endTime>y.endTime))y=j}if(y)return y.endTime;let R=new Date;return R.setHours(0,0,0,0),R}let k=ut.default(s,r.trim(),!0);if(k.isValid())return k.toDate();else{n.debug("Invalid date:"+s),n.debug("With date format:"+r.trim());let y=new Date(s);if(y===void 0||isNaN(y.getTime())||y.getFullYear()<-1e4||y.getFullYear()>1e4)throw Error("Invalid date:"+s);return y}},"getStartDate"),Ee=e(function(t){let r=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());if(r!==null)return[Number.parseFloat(r[1]),r[2]];return[NaN,"ms"]},"parseDuration"),Me=e(function(t,r,s,l=!1){s=s.trim();let k=/^until\s+(?<ids>[\d\w- ]+)/.exec(s);if(k!==null){let B=null;for(let H of k.groups.ids.split(" ")){let Y=bt(H);if(Y!==void 0&&(!B||Y.startTime<B.startTime))B=Y}if(B)return B.startTime;let Q=new Date;return Q.setHours(0,0,0,0),Q}let y=ut.default(s,r.trim(),!0);if(y.isValid()){if(l)y=y.add(1,"d");return y.toDate()}let R=ut.default(t),[L,j]=Ee(s);if(!Number.isNaN(L)){let B=R.add(L,j);if(B.isValid())R=B}return R.toDate()},"getEndDate"),Wt=0,St=e(function(t){if(t===void 0)return Wt=Wt+1,"task"+Wt;return t},"parseId"),mr=e(function(t,r){let s;if(r.substr(0,1)===":")s=r.substr(1,r.length);else s=r;let l=s.split(","),a={};le(l,a,De);for(let y=0;y<l.length;y++)l[y]=l[y].trim();let k="";switch(l.length){case 1:a.id=St(),a.startTime=t.endTime,k=l[0];break;case 2:a.id=St(),a.startTime=$t(void 0,kt,l[0]),k=l[1];break;case 3:a.id=St(l[0]),a.startTime=$t(void 0,kt,l[1]),k=l[2];break;default:}if(k)a.endTime=Me(a.startTime,kt,k,At),a.manualEndTime=ut.default(k,"YYYY-MM-DD",!0).isValid(),Ce(a,kt,Mt,Et);return a},"compileData"),yr=e(function(t,r){let s;if(r.substr(0,1)===":")s=r.substr(1,r.length);else s=r;let l=s.split(","),a={};le(l,a,De);for(let k=0;k<l.length;k++)l[k]=l[k].trim();switch(l.length){case 1:a.id=St(),a.startTime={type:"prevTaskEnd",id:t},a.endTime={data:l[0]};break;case 2:a.id=St(),a.startTime={type:"getStartDate",startData:l[0]},a.endTime={data:l[1]};break;case 3:a.id=St(l[0]),a.startTime={type:"getStartDate",startData:l[1]},a.endTime={data:l[2]};break;default:}return a},"parseData"),Jt,Vt,st=[],Ae={},gr=e(function(t,r){let s={section:Ct,type:Ct,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:r},task:t,classes:[]},l=yr(Vt,r);s.raw.startTime=l.startTime,s.raw.endTime=l.endTime,s.id=l.id,s.prevTaskId=Vt,s.active=l.active,s.done=l.done,s.crit=l.crit,s.milestone=l.milestone,s.order=Kt,Kt++;let a=st.push(s);Vt=s.id,Ae[s.id]=a-1},"addTask"),bt=e(function(t){let r=Ae[t];return st[r]},"findTaskById"),pr=e(function(t,r){let s={section:Ct,type:Ct,description:t,task:t,classes:[]},l=mr(Jt,r);s.startTime=l.startTime,s.endTime=l.endTime,s.id=l.id,s.active=l.active,s.done=l.done,s.crit=l.crit,s.milestone=l.milestone,Jt=s,zt.push(s)},"addTaskOrg"),ve=e(function(){let t=e(function(s){let l=st[s],a="";switch(st[s].raw.startTime.type){case"prevTaskEnd":{let k=bt(l.prevTaskId);l.startTime=k.endTime;break}case"getStartDate":if(a=$t(void 0,kt,st[s].raw.startTime.startData),a)st[s].startTime=a;break}if(st[s].startTime){if(st[s].endTime=Me(st[s].startTime,kt,st[s].raw.endTime.data,At),st[s].endTime)st[s].processed=!0,st[s].manualEndTime=ut.default(st[s].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Ce(st[s],kt,Mt,Et)}return st[s].processed},"compileTask"),r=!0;for(let[s,l]of st.entries())t(s),r=r&&l.processed;return r},"compileTasks"),vr=e(function(t,r){let s=r;if(o().securityLevel!=="loose")s=Te.sanitizeUrl(r);t.split(",").forEach(function(l){if(bt(l)!==void 0)Le(l,()=>{window.open(s,"_self")}),ne.set(l,s)}),Ie(t,"clickable")},"setLink"),Ie=e(function(t,r){t.split(",").forEach(function(s){let l=bt(s);if(l!==void 0)l.classes.push(r)})},"setClass"),br=e(function(t,r,s){if(o().securityLevel!=="loose")return;if(r===void 0)return;let l=[];if(typeof s==="string"){l=s.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let k=0;k<l.length;k++){let y=l[k].trim();if(y.startsWith('"')&&y.endsWith('"'))y=y.substr(1,y.length-2);l[k]=y}}if(l.length===0)l.push(t);if(bt(t)!==void 0)Le(t,()=>{T.runFunc(r,...l)})},"setClickFun"),Le=e(function(t,r){se.push(function(){let s=document.querySelector(`[id="${t}"]`);if(s!==null)s.addEventListener("click",function(){r()})},function(){let s=document.querySelector(`[id="${t}-text"]`);if(s!==null)s.addEventListener("click",function(){r()})})},"pushFun"),Tr=e(function(t,r,s){t.split(",").forEach(function(l){br(l,r,s)}),Ie(t,"clickable")},"setClickEvent"),xr=e(function(t){se.forEach(function(r){r(t)})},"bindFunctions"),wr={getConfig:e(()=>o().gantt,"getConfig"),clear:Re,setDateFormat:qe,getDateFormat:tr,enableInclusiveEndDates:Ue,endDatesAreInclusive:Ze,enableTopAxis:Qe,topAxisEnabled:Ke,setAxisFormat:Ne,getAxisFormat:Be,setTickInterval:je,getTickInterval:He,setTodayMarker:Ge,getTodayMarker:Xe,setAccTitle:I,getAccTitle:D,setDiagramTitle:P,getDiagramTitle:M,setDisplayMode:$e,getDisplayMode:Je,setAccDescription:N,getAccDescription:O,addSection:cr,getSections:lr,getTasks:ur,addTask:gr,findTaskById:bt,addTaskOrg:pr,setIncludes:er,getIncludes:rr,setExcludes:nr,getExcludes:ir,setClickEvent:Tr,setLink:vr,getLinks:ar,bindFunctions:xr,parseDuration:Ee,isInvalidDate:Se,setWeekday:dr,getWeekday:fr,setWeekend:hr};function le(t,r,s){let l=!0;while(l)l=!1,s.forEach(function(a){let k="^\\s*"+a+"\\s*$",y=new RegExp(k);if(t[0].match(y))r[a]=!0,t.shift(1),l=!0})}e(le,"getTaskTags");var _r=e(function(){n.debug("Something is calling, setConf, remove the call")},"setConf"),be={monday:Li,tuesday:Td,wednesday:Ed,thursday:nn,friday:_d,saturday:Ad,sunday:zn},Dr=e((t,r)=>{let s=[...t].map(()=>-1/0),l=[...t].sort((k,y)=>k.startTime-y.startTime||k.order-y.order),a=0;for(let k of l)for(let y=0;y<s.length;y++)if(k.startTime>=s[y]){if(s[y]=k.endTime,k.order=y+r,y>a)a=y;break}return a},"getMaxIntersections"),yt,Sr=e(function(t,r,s,l){let a=o().gantt,k=o().securityLevel,y;if(k==="sandbox")y=f("#i"+r);let R=k==="sandbox"?f(y.nodes()[0].contentDocument.body):f("body"),L=k==="sandbox"?y.nodes()[0].contentDocument:document,j=L.getElementById(r);if(yt=j.parentElement.offsetWidth,yt===void 0)yt=1200;if(a.useWidth!==void 0)yt=a.useWidth;let B=l.db.getTasks(),Q=[];for(let S of B)Q.push(S.type);Q=K(Q);let H={},Y=2*a.topPadding;if(l.db.getDisplayMode()==="compact"||a.displayMode==="compact"){let S={};for(let E of B)if(S[E.section]===void 0)S[E.section]=[E];else S[E.section].push(E);let F=0;for(let E of Object.keys(S)){let A=Dr(S[E],F)+1;F+=A,Y+=A*(a.barHeight+a.barGap),H[E]=A}}else{Y+=B.length*(a.barHeight+a.barGap);for(let S of Q)H[S]=B.filter((F)=>F.type===S).length}j.setAttribute("viewBox","0 0 "+yt+" "+Y);let _=R.select(`[id="${r}"]`),w=sm().domain([im(B,function(S){return S.startTime}),nm(B,function(S){return S.endTime})]).rangeRound([0,yt-a.leftPadding-a.rightPadding]);function X(S,F){let E=S.startTime,A=F.startTime,v=0;if(E>A)v=1;else if(E<A)v=-1;return v}e(X,"taskCompare"),B.sort(X),q(B,yt,Y),V(_,Y,yt,a.useMaxWidth),_.append("text").text(l.db.getDiagramTitle()).attr("x",yt/2).attr("y",a.titleTopMargin).attr("class","titleText");function q(S,F,E){let A=a.barHeight,v=A+a.barGap,{topPadding:z,leftPadding:u}=a,d=sr().domain([0,Q.length]).range(["#00B9FA","#F95002"]).interpolate(om);nt(v,z,u,F,E,S,l.db.getExcludes(),l.db.getIncludes()),ct(u,z,F,E),rt(S,v,z,u,A,d,F,E),it(v,z,u,A,d),et(u,z,F,E)}e(q,"makeGantt");function rt(S,F,E,A,v,z,u){let p=[...new Set(S.map((h)=>h.order))].map((h)=>S.find((c)=>c.order===h));_.append("g").selectAll("rect").data(p).enter().append("rect").attr("x",0).attr("y",function(h,c){return c=h.order,c*F+E-2}).attr("width",function(){return u-a.rightPadding/2}).attr("height",F).attr("class",function(h){for(let[c,Z]of Q.entries())if(h.type===Z)return"section section"+c%a.numberSectionStyles;return"section section0"});let m=_.append("g").selectAll("rect").data(S).enter(),W=l.db.getLinks();if(m.append("rect").attr("id",function(h){return h.id}).attr("rx",3).attr("ry",3).attr("x",function(h){if(h.milestone)return w(h.startTime)+A+0.5*(w(h.endTime)-w(h.startTime))-0.5*v;return w(h.startTime)+A}).attr("y",function(h,c){return c=h.order,c*F+E}).attr("width",function(h){if(h.milestone)return v;return w(h.renderEndTime||h.endTime)-w(h.startTime)}).attr("height",v).attr("transform-origin",function(h,c){return c=h.order,(w(h.startTime)+A+0.5*(w(h.endTime)-w(h.startTime))).toString()+"px "+(c*F+E+0.5*v).toString()+"px"}).attr("class",function(h){let Z="";if(h.classes.length>0)Z=h.classes.join(" ");let G=0;for(let[ot,J]of Q.entries())if(h.type===J)G=ot%a.numberSectionStyles;let U="";if(h.active)if(h.crit)U+=" activeCrit";else U=" active";else if(h.done)if(h.crit)U=" doneCrit";else U=" done";else if(h.crit)U+=" crit";if(U.length===0)U=" task";if(h.milestone)U=" milestone "+U;return U+=G,U+=" "+Z,"task"+U}),m.append("text").attr("id",function(h){return h.id+"-text"}).text(function(h){return h.task}).attr("font-size",a.fontSize).attr("x",function(h){let c=w(h.startTime),Z=w(h.renderEndTime||h.endTime);if(h.milestone)c+=0.5*(w(h.endTime)-w(h.startTime))-0.5*v;if(h.milestone)Z=c+v;let G=this.getBBox().width;if(G>Z-c)if(Z+G+1.5*a.leftPadding>u)return c+A-5;else return Z+A+5;else return(Z-c)/2+c+A}).attr("y",function(h,c){return c=h.order,c*F+a.barHeight/2+(a.fontSize/2-2)+E}).attr("text-height",v).attr("class",function(h){let c=w(h.startTime),Z=w(h.endTime);if(h.milestone)Z=c+v;let G=this.getBBox().width,U="";if(h.classes.length>0)U=h.classes.join(" ");let ot=0;for(let[Tt,tt]of Q.entries())if(h.type===tt)ot=Tt%a.numberSectionStyles;let J="";if(h.active)if(h.crit)J="activeCritText"+ot;else J="activeText"+ot;if(h.done)if(h.crit)J=J+" doneCritText"+ot;else J=J+" doneText"+ot;else if(h.crit)J=J+" critText"+ot;if(h.milestone)J+=" milestoneText";if(G>Z-c)if(Z+G+1.5*a.leftPadding>u)return U+" taskTextOutsideLeft taskTextOutside"+ot+" "+J;else return U+" taskTextOutsideRight taskTextOutside"+ot+" "+J+" width-"+G;else return U+" taskText taskText"+ot+" "+J+" width-"+G}),o().securityLevel==="sandbox"){let h;h=f("#i"+r);let c=h.nodes()[0].contentDocument;m.filter(function(Z){return W.has(Z.id)}).each(function(Z){var G=c.querySelector("#"+Z.id),U=c.querySelector("#"+Z.id+"-text");let ot=G.parentNode;var J=c.createElement("a");J.setAttribute("xlink:href",W.get(Z.id)),J.setAttribute("target","_top"),ot.appendChild(J),J.appendChild(G),J.appendChild(U)})}}e(rt,"drawRects");function nt(S,F,E,A,v,z,u,d){if(u.length===0&&d.length===0)return;let p,m;for(let{startTime:G,endTime:U}of z){if(p===void 0||G<p)p=G;if(m===void 0||U>m)m=U}if(!p||!m)return;if(Ot.default(m).diff(Ot.default(p),"year")>5){n.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}let W=l.db.getDateFormat(),i=[],h=null,c=Ot.default(p);while(c.valueOf()<=m){if(l.db.isInvalidDate(c,W,u,d))if(!h)h={start:c,end:c};else h.end=c;else if(h)i.push(h),h=null;c=c.add(1,"d")}_.append("g").selectAll("rect").data(i).enter().append("rect").attr("id",function(G){return"exclude-"+G.start.format("YYYY-MM-DD")}).attr("x",function(G){return w(G.start)+E}).attr("y",a.gridLineStartPadding).attr("width",function(G){let U=G.end.add(1,"day");return w(U)-w(G.start)}).attr("height",v-F-a.gridLineStartPadding).attr("transform-origin",function(G,U){return(w(G.start)+E+0.5*(w(G.end)-w(G.start))).toString()+"px "+(U*S+0.5*v).toString()+"px"}).attr("class","exclude-range")}e(nt,"drawExcludeDays");function ct(S,F,E,A){let v=ke(w).tickSize(-A+F+a.gridLineStartPadding).tickFormat(Sa(l.db.getAxisFormat()||a.axisFormat||"%Y-%m-%d")),u=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(l.db.getTickInterval()||a.tickInterval);if(u!==null){let d=u[1],p=u[2],m=l.db.getWeekday()||a.weekday;switch(p){case"millisecond":v.ticks(Ci.every(d));break;case"second":v.ticks(or.every(d));break;case"minute":v.ticks(Ri.every(d));break;case"hour":v.ticks(Ii.every(d));break;case"day":v.ticks(Ir.every(d));break;case"week":v.ticks(be[m].every(d));break;case"month":v.ticks(Di.every(d));break}}if(_.append("g").attr("class","grid").attr("transform","translate("+S+", "+(A-50)+")").call(v).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),l.db.topAxisEnabled()||a.topAxis){let d=he(w).tickSize(-A+F+a.gridLineStartPadding).tickFormat(Sa(l.db.getAxisFormat()||a.axisFormat||"%Y-%m-%d"));if(u!==null){let p=u[1],m=u[2],W=l.db.getWeekday()||a.weekday;switch(m){case"millisecond":d.ticks(Ci.every(p));break;case"second":d.ticks(or.every(p));break;case"minute":d.ticks(Ri.every(p));break;case"hour":d.ticks(Ii.every(p));break;case"day":d.ticks(Ir.every(p));break;case"week":d.ticks(be[W].every(p));break;case"month":d.ticks(Di.every(p));break}}_.append("g").attr("class","grid").attr("transform","translate("+S+", "+F+")").call(d).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}e(ct,"makeGrid");function it(S,F){let E=0,A=Object.keys(H).map((v)=>[v,H[v]]);_.append("g").selectAll("text").data(A).enter().append(function(v){let z=v[0].split(g.lineBreakRegex),u=-(z.length-1)/2,d=L.createElementNS("http://www.w3.org/2000/svg","text");d.setAttribute("dy",u+"em");for(let[p,m]of z.entries()){let W=L.createElementNS("http://www.w3.org/2000/svg","tspan");if(W.setAttribute("alignment-baseline","central"),W.setAttribute("x","10"),p>0)W.setAttribute("dy","1em");W.textContent=m,d.appendChild(W)}return d}).attr("x",10).attr("y",function(v,z){if(z>0)for(let u=0;u<z;u++)return E+=A[z-1][1],v[1]*S/2+E*S+F;else return v[1]*S/2+F}).attr("font-size",a.sectionFontSize).attr("class",function(v){for(let[z,u]of Q.entries())if(v[0]===u)return"sectionTitle sectionTitle"+z%a.numberSectionStyles;return"sectionTitle"})}e(it,"vertLabels");function et(S,F,E,A){let v=l.db.getTodayMarker();if(v==="off")return;let z=_.append("g").attr("class","today"),u=new Date,d=z.append("line");if(d.attr("x1",w(u)+S).attr("x2",w(u)+S).attr("y1",a.titleTopMargin).attr("y2",A-a.titleTopMargin).attr("class","today"),v!=="")d.attr("style",v.replace(/,/g,";"))}e(et,"drawToday");function K(S){let F={},E=[];for(let A=0,v=S.length;A<v;++A)if(!Object.prototype.hasOwnProperty.call(F,S[A]))F[S[A]]=!0,E.push(S[A]);return E}e(K,"checkUnique")},"draw"),Cr={setConf:_r,draw:Sr},Er=e((t)=>`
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
`,"getStyles"),Mr=Er,Vr={parser:Pe,db:wr,renderer:Cr,styles:Mr};export{Vr as diagram};
