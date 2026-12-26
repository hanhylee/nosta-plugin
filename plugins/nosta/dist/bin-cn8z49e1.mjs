import{e,a,v,D,N,O,F,B,H,U,s,qp,_,jt}from"./bin-c1v8aawy.mjs";import{zt,Ut}from"./bin-4rjp0jjy.mjs";var Rt=function(){var t=e(function(M,h,d,o){for(d=d||{},o=M.length;o--;d[M[o]]=h);return d},"o"),i=[1,2],u=[1,3],l=[1,4],p=[2,4],n=[1,9],y=[1,11],T=[1,16],c=[1,17],k=[1,18],C=[1,19],G=[1,32],R=[1,20],S=[1,21],I=[1,22],w=[1,23],z=[1,24],W=[1,26],Y=[1,27],V=[1,28],nt=[1,29],lt=[1,30],ot=[1,31],ct=[1,34],ht=[1,35],ut=[1,36],dt=[1,37],Z=[1,33],g=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],ft=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],Pt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],mt={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,classDef:38,CLASSDEF_ID:39,CLASSDEF_STYLEOPTS:40,DEFAULT:41,style:42,STYLE_IDS:43,STYLEDEF_STYLEOPTS:44,class:45,CLASSENTITY_IDS:46,STYLECLASS:47,direction_tb:48,direction_bt:49,direction_rl:50,direction_lr:51,eol:52,";":53,EDGE_STATE:54,STYLE_SEPARATOR:55,left_of:56,right_of:57,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"classDef",39:"CLASSDEF_ID",40:"CLASSDEF_STYLEOPTS",41:"DEFAULT",42:"style",43:"STYLE_IDS",44:"STYLEDEF_STYLEOPTS",45:"class",46:"CLASSENTITY_IDS",47:"STYLECLASS",48:"direction_tb",49:"direction_bt",50:"direction_rl",51:"direction_lr",53:";",54:"EDGE_STATE",55:"STYLE_SEPARATOR",56:"left_of",57:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[52,1],[52,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:e(function(h,d,o,b,E,r,tt){var f=r.length-1;switch(E){case 3:return b.setRootDoc(r[f]),r[f];break;case 4:this.$=[];break;case 5:if(r[f]!="nl")r[f-1].push(r[f]),this.$=r[f-1];break;case 6:case 7:this.$=r[f];break;case 8:this.$="nl";break;case 12:this.$=r[f];break;case 13:let St=r[f-1];St.description=b.trimColon(r[f]),this.$=St;break;case 14:this.$={stmt:"relation",state1:r[f-2],state2:r[f]};break;case 15:let yt=b.trimColon(r[f]);this.$={stmt:"relation",state1:r[f-3],state2:r[f-1],description:yt};break;case 19:this.$={stmt:"state",id:r[f-3],type:"default",description:"",doc:r[f-1]};break;case 20:var X=r[f],q=r[f-2].trim();if(r[f].match(":")){var et=r[f].split(":");X=et[0],q=[q,et[1]]}this.$={stmt:"state",id:X,type:"default",description:q};break;case 21:this.$={stmt:"state",id:r[f-3],type:"default",description:r[f-5],doc:r[f-1]};break;case 22:this.$={stmt:"state",id:r[f],type:"fork"};break;case 23:this.$={stmt:"state",id:r[f],type:"join"};break;case 24:this.$={stmt:"state",id:r[f],type:"choice"};break;case 25:this.$={stmt:"state",id:b.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:r[f-1].trim(),note:{position:r[f-2].trim(),text:r[f].trim()}};break;case 29:this.$=r[f].trim(),b.setAccTitle(this.$);break;case 30:case 31:this.$=r[f].trim(),b.setAccDescription(this.$);break;case 32:case 33:this.$={stmt:"classDef",id:r[f-1].trim(),classes:r[f].trim()};break;case 34:this.$={stmt:"style",id:r[f-1].trim(),styleClass:r[f].trim()};break;case 35:this.$={stmt:"applyClass",id:r[f-1].trim(),styleClass:r[f].trim()};break;case 36:b.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 37:b.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 38:b.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 39:b.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 42:case 43:this.$={stmt:"state",id:r[f].trim(),type:"default",description:""};break;case 44:this.$={stmt:"state",id:r[f-2].trim(),classes:[r[f].trim()],type:"default",description:""};break;case 45:this.$={stmt:"state",id:r[f-2].trim(),classes:[r[f].trim()],type:"default",description:""};break}},"anonymous"),table:[{3:1,4:i,5:u,6:l},{1:[3]},{3:5,4:i,5:u,6:l},{3:6,4:i,5:u,6:l},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],p,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:T,17:c,19:k,22:C,24:G,25:R,26:S,27:I,28:w,29:z,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,5]),{9:38,10:12,11:13,12:14,13:15,16:T,17:c,19:k,22:C,24:G,25:R,26:S,27:I,28:w,29:z,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,7]),t(g,[2,8]),t(g,[2,9]),t(g,[2,10]),t(g,[2,11]),t(g,[2,12],{14:[1,39],15:[1,40]}),t(g,[2,16]),{18:[1,41]},t(g,[2,18],{20:[1,42]}),{23:[1,43]},t(g,[2,22]),t(g,[2,23]),t(g,[2,24]),t(g,[2,25]),{30:44,31:[1,45],56:[1,46],57:[1,47]},t(g,[2,28]),{34:[1,48]},{36:[1,49]},t(g,[2,31]),{39:[1,50],41:[1,51]},{43:[1,52]},{46:[1,53]},t(ft,[2,42],{55:[1,54]}),t(ft,[2,43],{55:[1,55]}),t(g,[2,36]),t(g,[2,37]),t(g,[2,38]),t(g,[2,39]),t(g,[2,6]),t(g,[2,13]),{13:56,24:G,54:Z},t(g,[2,17]),t(Pt,p,{7:57}),{24:[1,58]},{24:[1,59]},{23:[1,60]},{24:[2,46]},{24:[2,47]},t(g,[2,29]),t(g,[2,30]),{40:[1,61]},{40:[1,62]},{44:[1,63]},{47:[1,64]},{24:[1,65]},{24:[1,66]},t(g,[2,14],{14:[1,67]}),{4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:T,17:c,19:k,21:[1,68],22:C,24:G,25:R,26:S,27:I,28:w,29:z,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,20],{20:[1,69]}),{31:[1,70]},{24:[1,71]},t(g,[2,32]),t(g,[2,33]),t(g,[2,34]),t(g,[2,35]),t(ft,[2,44]),t(ft,[2,45]),t(g,[2,15]),t(g,[2,19]),t(Pt,p,{7:72}),t(g,[2,26]),t(g,[2,27]),{4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:T,17:c,19:k,21:[1,73],22:C,24:G,25:R,26:S,27:I,28:w,29:z,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,21])],defaultActions:{5:[2,1],6:[2,2],46:[2,46],47:[2,47]},parseError:e(function(h,d){if(d.recoverable)this.trace(h);else{var o=Error(h);throw o.hash=d,o}},"parseError"),parse:e(function(h){var d=this,o=[0],b=[],E=[null],r=[],tt=this.table,f="",X=0,q=0,et=0,St=2,yt=1,fe=r.slice.call(arguments,1),m=Object.create(this.lexer),K={yy:{}};for(var Dt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,Dt))K.yy[Dt]=this.yy[Dt];if(m.setInput(h,K.yy),K.yy.lexer=m,K.yy.parser=this,typeof m.yylloc>"u")m.yylloc={};var vt=m.yylloc;r.push(vt);var pe=m.options&&m.options.ranges;if(typeof K.yy.parseError==="function")this.parseError=K.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function Se(L){o.length=o.length-2*L,E.length=E.length-L,r.length=r.length-L}e(Se,"popStack");function Bt(){var L=b.pop()||m.lex()||yt;if(typeof L!=="number"){if(L instanceof Array)b=L,L=b.pop();L=d.symbols_[L]||L}return L}e(Bt,"lex");var x,Ct,J,A,Ue,xt,Q={},gt,P,Gt,bt;while(!0){if(J=o[o.length-1],this.defaultActions[J])A=this.defaultActions[J];else{if(x===null||typeof x>"u")x=Bt();A=tt[J]&&tt[J][x]}if(typeof A>"u"||!A.length||!A[0]){var At="";bt=[];for(gt in tt[J])if(this.terminals_[gt]&&gt>St)bt.push("'"+this.terminals_[gt]+"'");if(m.showPosition)At="Parse error on line "+(X+1)+`:
`+m.showPosition()+`
Expecting `+bt.join(", ")+", got '"+(this.terminals_[x]||x)+"'";else At="Parse error on line "+(X+1)+": Unexpected "+(x==yt?"end of input":"'"+(this.terminals_[x]||x)+"'");this.parseError(At,{text:m.match,token:this.terminals_[x]||x,line:m.yylineno,loc:vt,expected:bt})}if(A[0]instanceof Array&&A.length>1)throw Error("Parse Error: multiple actions possible at state: "+J+", token: "+x);switch(A[0]){case 1:if(o.push(x),E.push(m.yytext),r.push(m.yylloc),o.push(A[1]),x=null,!Ct){if(q=m.yyleng,f=m.yytext,X=m.yylineno,vt=m.yylloc,et>0)et--}else x=Ct,Ct=null;break;case 2:if(P=this.productions_[A[1]][1],Q.$=E[E.length-P],Q._$={first_line:r[r.length-(P||1)].first_line,last_line:r[r.length-1].last_line,first_column:r[r.length-(P||1)].first_column,last_column:r[r.length-1].last_column},pe)Q._$.range=[r[r.length-(P||1)].range[0],r[r.length-1].range[1]];if(xt=this.performAction.apply(Q,[f,q,X,K.yy,A[1],E,r].concat(fe)),typeof xt<"u")return xt;if(P)o=o.slice(0,-1*P*2),E=E.slice(0,-1*P),r=r.slice(0,-1*P);o.push(this.productions_[A[1]][0]),E.push(Q.$),r.push(Q._$),Gt=tt[o[o.length-2]][o[o.length-1]],o.push(Gt);break;case 3:return!0}}return!0},"parse")},de=function(){var M={EOF:1,parseError:e(function(d,o){if(this.yy.parser)this.yy.parser.parseError(d,o);else throw Error(d)},"parseError"),setInput:e(function(h,d){if(this.yy=d||this.yy||{},this._input=h,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var h=this._input[0];this.yytext+=h,this.yyleng++,this.offset++,this.match+=h,this.matched+=h;var d=h.match(/(?:\r\n?|\n).*/g);if(d)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),h},"input"),unput:e(function(h){var d=h.length,o=h.split(/(?:\r\n?|\n)/g);this._input=h+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var b=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),o.length-1)this.yylineno-=o.length-1;var E=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:o?(o.length===b.length?this.yylloc.first_column:0)+b[b.length-o.length].length-o[0].length:this.yylloc.first_column-d},this.options.ranges)this.yylloc.range=[E[0],E[0]+this.yyleng-d];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(h){this.unput(this.match.slice(h))},"less"),pastInput:e(function(){var h=this.matched.substr(0,this.matched.length-this.match.length);return(h.length>20?"...":"")+h.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var h=this.match;if(h.length<20)h+=this._input.substr(0,20-h.length);return(h.substr(0,20)+(h.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var h=this.pastInput(),d=Array(h.length+1).join("-");return h+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:e(function(h,d){var o,b,E;if(this.options.backtrack_lexer){if(E={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)E.yylloc.range=this.yylloc.range.slice(0)}if(b=h[0].match(/(?:\r\n?|\n).*/g),b)this.yylineno+=b.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:b?b[b.length-1].length-b[b.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+h[0].length},this.yytext+=h[0],this.match+=h[0],this.matches=h,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(h[0].length),this.matched+=h[0],o=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(o)return o;else if(this._backtrack){for(var r in E)this[r]=E[r];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var h,d,o,b;if(!this._more)this.yytext="",this.match="";var E=this._currentRules();for(var r=0;r<E.length;r++)if(o=this._input.match(this.rules[E[r]]),o&&(!d||o[0].length>d[0].length)){if(d=o,b=r,this.options.backtrack_lexer)if(h=this.test_match(o,E[r]),h!==!1)return h;else if(this._backtrack){d=!1;continue}else return!1;else if(!this.options.flex)break}if(d){if(h=this.test_match(d,E[b]),h!==!1)return h;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var d=this.next();if(d)return d;else return this.lex()},"lex"),begin:e(function(d){this.conditionStack.push(d)},"begin"),popState:e(function(){var d=this.conditionStack.length-1;if(d>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(d){if(d=this.conditionStack.length-1-Math.abs(d||0),d>=0)return this.conditionStack[d];else return"INITIAL"},"topState"),pushState:e(function(d){this.begin(d)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(d,o,b,E){var r=E;switch(b){case 0:return 41;case 1:return 48;case 2:return 49;case 3:return 50;case 4:return 51;case 5:break;case 6:break;case 7:return 5;case 8:break;case 9:break;case 10:break;case 11:break;case 12:return this.pushState("SCALE"),17;break;case 13:return 18;case 14:this.popState();break;case 15:return this.begin("acc_title"),33;break;case 16:return this.popState(),"acc_title_value";break;case 17:return this.begin("acc_descr"),35;break;case 18:return this.popState(),"acc_descr_value";break;case 19:this.begin("acc_descr_multiline");break;case 20:this.popState();break;case 21:return"acc_descr_multiline_value";case 22:return this.pushState("CLASSDEF"),38;break;case 23:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";break;case 24:return this.popState(),this.pushState("CLASSDEFID"),39;break;case 25:return this.popState(),40;break;case 26:return this.pushState("CLASS"),45;break;case 27:return this.popState(),this.pushState("CLASS_STYLE"),46;break;case 28:return this.popState(),47;break;case 29:return this.pushState("STYLE"),42;break;case 30:return this.popState(),this.pushState("STYLEDEF_STYLES"),43;break;case 31:return this.popState(),44;break;case 32:return this.pushState("SCALE"),17;break;case 33:return 18;case 34:this.popState();break;case 35:this.pushState("STATE");break;case 36:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 37:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 38:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 39:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 40:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 41:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 42:return 48;case 43:return 49;case 44:return 50;case 45:return 51;case 46:this.pushState("STATE_STRING");break;case 47:return this.pushState("STATE_ID"),"AS";break;case 48:return this.popState(),"ID";break;case 49:this.popState();break;case 50:return"STATE_DESCR";case 51:return 19;case 52:this.popState();break;case 53:return this.popState(),this.pushState("struct"),20;break;case 54:break;case 55:return this.popState(),21;break;case 56:break;case 57:return this.begin("NOTE"),29;break;case 58:return this.popState(),this.pushState("NOTE_ID"),56;break;case 59:return this.popState(),this.pushState("NOTE_ID"),57;break;case 60:this.popState(),this.pushState("FLOATING_NOTE");break;case 61:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";break;case 62:break;case 63:return"NOTE_TEXT";case 64:return this.popState(),"ID";break;case 65:return this.popState(),this.pushState("NOTE_TEXT"),24;break;case 66:return this.popState(),o.yytext=o.yytext.substr(2).trim(),31;break;case 67:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),31;break;case 68:return 6;case 69:return 6;case 70:return 16;case 71:return 54;case 72:return 24;case 73:return o.yytext=o.yytext.trim(),14;break;case 74:return 15;case 75:return 28;case 76:return 55;case 77:return 5;case 78:return"INVALID"}},"anonymous"),rules:[/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[9,10],inclusive:!1},struct:{rules:[9,10,22,26,29,35,42,43,44,45,54,55,56,57,71,72,73,74,75],inclusive:!1},FLOATING_NOTE_ID:{rules:[64],inclusive:!1},FLOATING_NOTE:{rules:[61,62,63],inclusive:!1},NOTE_TEXT:{rules:[66,67],inclusive:!1},NOTE_ID:{rules:[65],inclusive:!1},NOTE:{rules:[58,59,60],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[31],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[30],inclusive:!1},CLASS_STYLE:{rules:[28],inclusive:!1},CLASS:{rules:[27],inclusive:!1},CLASSDEFID:{rules:[25],inclusive:!1},CLASSDEF:{rules:[23,24],inclusive:!1},acc_descr_multiline:{rules:[20,21],inclusive:!1},acc_descr:{rules:[18],inclusive:!1},acc_title:{rules:[16],inclusive:!1},SCALE:{rules:[13,14,33,34],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[48],inclusive:!1},STATE_STRING:{rules:[49,50],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[9,10,36,37,38,39,40,41,46,47,51,52,53],inclusive:!1},ID:{rules:[9,10],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,10,11,12,15,17,19,22,26,29,32,35,53,57,68,69,70,71,72,73,74,76,77,78],inclusive:!0}}};return M}();mt.lexer=de;function pt(){this.yy={}}return e(pt,"Parser"),pt.prototype=mt,mt.Parser=pt,new pt}();Rt.parser=Rt;var Xs=Rt,ye="TB",Zt="TB",Yt="dir",_t="state",Ot="relation",ge="classDef",be="style",Te="applyClass",rt="default",te="divider",ee="fill:none",se="fill: #333",ie="c",re="text",ae="normal",Lt="rect",It="rectWithTitle",_e="stateStart",Ee="stateEnd",Ft="divider",Vt="roundedWithTitle",ke="note",me="noteGroup",at="statediagram",De="state",ve=`${at}-${De}`,ne="transition",Ce="note",xe="note-edge",Ae=`${ne} ${xe}`,Le=`${at}-${Ce}`,Ie="cluster",Re=`${at}-${Ie}`,Oe="cluster-alt",Ne=`${at}-${Oe}`,le="parent",oe="note",we="state",$t="----",$e=`${$t}${oe}`,Mt=`${$t}${le}`,ce=e((t,i=Zt)=>{if(!t.doc)return i;let u=i;for(let l of t.doc)if(l.stmt==="dir")u=l.value;return u},"getDir"),Pe=e(function(t,i){return i.db.getClasses()},"getClasses"),Be=e(async function(t,i,u,l){a.info("REF0:"),a.info("Drawing state diagram (v2)",i);let{securityLevel:p,state:n,layout:y}=s();l.db.extract(l.db.getRootDocV2());let T=l.db.getData(),c=zt(i,p);T.type=l.type,T.layoutAlgorithm=y,T.nodeSpacing=n?.nodeSpacing||50,T.rankSpacing=n?.rankSpacing||50,T.markers=["barb"],T.diagramId=i,await jt(T,c);let k=8;_.insertTitle(c,"statediagramTitleText",n?.titleTopMargin??25,l.db.getDiagramTitle()),Ut(c,k,at,n?.useMaxWidth??!0)},"draw"),Tg={getClasses:Pe,draw:Be,getDir:ce},Et=new Map,j=0;function kt(t="",i=0,u="",l=$t){let p=u!==null&&u.length>0?`${l}${u}`:"";return`${we}-${t}${p}-${i}`}e(kt,"stateDomId");var Ge=e((t,i,u,l,p,n,y,T)=>{a.trace("items",i),i.forEach((c)=>{switch(c.stmt){case _t:it(t,c,u,l,p,n,y,T);break;case rt:it(t,c,u,l,p,n,y,T);break;case Ot:{it(t,c.state1,u,l,p,n,y,T),it(t,c.state2,u,l,p,n,y,T);let k={id:"edge"+j,start:c.state1.id,end:c.state2.id,arrowhead:"normal",arrowTypeEnd:"arrow_barb",style:ee,labelStyle:"",label:v.sanitizeText(c.description,s()),arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,classes:ne,look:y};p.push(k),j++}break}})},"setupDoc"),Ht=e((t,i=Zt)=>{let u=i;if(t.doc){for(let l of t.doc)if(l.stmt==="dir")u=l.value}return u},"getDir");function st(t,i,u){if(!i.id||i.id==="</join></fork>"||i.id==="</choice>")return;if(i.cssClasses){if(!Array.isArray(i.cssCompiledStyles))i.cssCompiledStyles=[];i.cssClasses.split(" ").forEach((p)=>{if(u.get(p)){let n=u.get(p);i.cssCompiledStyles=[...i.cssCompiledStyles,...n.styles]}})}let l=t.find((p)=>p.id===i.id);if(l)Object.assign(l,i);else t.push(i)}e(st,"insertOrUpdateNode");function he(t){return t?.classes?.join(" ")??""}e(he,"getClassesFromDbInfo");function ue(t){return t?.styles??[]}e(ue,"getStylesFromDbInfo");var it=e((t,i,u,l,p,n,y,T)=>{let c=i.id,k=u.get(c),C=he(k),G=ue(k);if(a.info("dataFetcher parsedItem",i,k,G),c!=="root"){let R=Lt;if(i.start===!0)R=_e;else if(i.start===!1)R=Ee;if(i.type!==rt)R=i.type;if(!Et.get(c))Et.set(c,{id:c,shape:R,description:v.sanitizeText(c,s()),cssClasses:`${C} ${ve}`,cssStyles:G});let S=Et.get(c);if(i.description){if(Array.isArray(S.description))S.shape=It,S.description.push(i.description);else if(S.description?.length>0)if(S.shape=It,S.description===c)S.description=[i.description];else S.description=[S.description,i.description];else S.shape=Lt,S.description=i.description;S.description=v.sanitizeTextOrArray(S.description,s())}if(S.description?.length===1&&S.shape===It)if(S.type==="group")S.shape=Vt;else S.shape=Lt;if(!S.type&&i.doc)a.info("Setting cluster for XCX",c,Ht(i)),S.type="group",S.isGroup=!0,S.dir=Ht(i),S.shape=i.type===te?Ft:Vt,S.cssClasses=`${S.cssClasses} ${Re} ${n?Ne:""}`;let I={labelStyle:"",shape:S.shape,label:S.description,cssClasses:S.cssClasses,cssCompiledStyles:[],cssStyles:S.cssStyles,id:c,dir:S.dir,domId:kt(c,j),type:S.type,isGroup:S.type==="group",padding:8,rx:10,ry:10,look:y};if(I.shape===Ft)I.label="";if(t&&t.id!=="root")a.trace("Setting node ",c," to be child of its parent ",t.id),I.parentId=t.id;if(I.centerLabel=!0,i.note){let w={labelStyle:"",shape:ke,label:i.note.text,cssClasses:Le,cssStyles:[],cssCompilesStyles:[],id:c+$e+"-"+j,domId:kt(c,j,oe),type:S.type,isGroup:S.type==="group",padding:s().flowchart.padding,look:y,position:i.note.position},z=c+Mt,W={labelStyle:"",shape:me,label:i.note.text,cssClasses:S.cssClasses,cssStyles:[],id:c+Mt,domId:kt(c,j,le),type:"group",isGroup:!0,padding:16,look:y,position:i.note.position};j++,W.id=z,w.parentId=z,st(l,W,T),st(l,w,T),st(l,I,T);let Y=c,V=w.id;if(i.note.position==="left of")Y=w.id,V=c;p.push({id:Y+"-"+V,start:Y,end:V,arrowhead:"none",arrowTypeEnd:"",style:ee,labelStyle:"",classes:Ae,arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,look:y})}else st(l,I,T)}if(i.doc)a.trace("Adding nodes children "),Ge(i,i.doc,u,l,p,!n,y,T)},"dataFetcher"),Ye=e(()=>{Et.clear(),j=0},"reset"),Nt="[*]",Wt="start",Xt=Nt,Kt="end",Jt="color",qt="fill",Fe="bgFill",Ve=",";function wt(){return new Map}e(wt,"newClassesList");var Qt=e(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),Tt=e((t)=>JSON.parse(JSON.stringify(t)),"clone"),Jr=class{static{e(this,"StateDB")}constructor(t){this.clear(),this.version=t,this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this)}version;nodes=[];edges=[];rootDoc=[];classes=wt();documents={root:Qt()};currentDocument=this.documents.root;startEndCount=0;dividerCnt=0;static relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3};setRootDoc(t){if(a.info("Setting root doc",t),this.rootDoc=t,this.version===1)this.extract(t);else this.extract(this.getRootDocV2())}getRootDoc(){return this.rootDoc}docTranslator(t,i,u){if(i.stmt===Ot)this.docTranslator(t,i.state1,!0),this.docTranslator(t,i.state2,!1);else{if(i.stmt===_t)if(i.id==="[*]")i.id=u?t.id+"_start":t.id+"_end",i.start=u;else i.id=i.id.trim();if(i.doc){let l=[],p=[],n;for(n=0;n<i.doc.length;n++)if(i.doc[n].type===te){let y=Tt(i.doc[n]);y.doc=Tt(p),l.push(y),p=[]}else p.push(i.doc[n]);if(l.length>0&&p.length>0){let y={stmt:_t,id:qp(),type:"divider",doc:Tt(p)};l.push(Tt(y)),i.doc=l}i.doc.forEach((y)=>this.docTranslator(i,y,!0))}}}getRootDocV2(){return this.docTranslator({id:"root"},{id:"root",doc:this.rootDoc},!0),{id:"root",doc:this.rootDoc}}extract(t){let i;if(t.doc)i=t.doc;else i=t;a.info(i),this.clear(!0),a.info("Extract initial document:",i),i.forEach((n)=>{switch(a.warn("Statement",n.stmt),n.stmt){case _t:this.addState(n.id.trim(),n.type,n.doc,n.description,n.note,n.classes,n.styles,n.textStyles);break;case Ot:this.addRelation(n.state1,n.state2,n.description);break;case ge:this.addStyleClass(n.id.trim(),n.classes);break;case be:{let y=n.id.trim().split(","),T=n.styleClass.split(",");y.forEach((c)=>{let k=this.getState(c);if(k===void 0){let C=c.trim();this.addState(C),k=this.getState(C)}k.styles=T.map((C)=>C.replace(/;/g,"")?.trim())})}break;case Te:this.setCssClass(n.id.trim(),n.styleClass);break}});let u=this.getStates(),p=s().look;Ye(),it(void 0,this.getRootDocV2(),u,this.nodes,this.edges,!0,p,this.classes),this.nodes.forEach((n)=>{if(Array.isArray(n.label)){if(n.description=n.label.slice(1),n.isGroup&&n.description.length>0)throw Error("Group nodes can only have label. Remove the additional description for node ["+n.id+"]");n.label=n.label[0]}})}addState(t,i=rt,u=null,l=null,p=null,n=null,y=null,T=null){let c=t?.trim();if(!this.currentDocument.states.has(c))a.info("Adding state ",c,l),this.currentDocument.states.set(c,{id:c,descriptions:[],type:i,doc:u,note:p,classes:[],styles:[],textStyles:[]});else{if(!this.currentDocument.states.get(c).doc)this.currentDocument.states.get(c).doc=u;if(!this.currentDocument.states.get(c).type)this.currentDocument.states.get(c).type=i}if(l){if(a.info("Setting state description",c,l),typeof l==="string")this.addDescription(c,l.trim());if(typeof l==="object")l.forEach((k)=>this.addDescription(c,k.trim()))}if(p){let k=this.currentDocument.states.get(c);k.note=p,k.note.text=v.sanitizeText(k.note.text,s())}if(n)a.info("Setting state classes",c,n),(typeof n==="string"?[n]:n).forEach((C)=>this.setCssClass(c,C.trim()));if(y)a.info("Setting state styles",c,y),(typeof y==="string"?[y]:y).forEach((C)=>this.setStyle(c,C.trim()));if(T)a.info("Setting state styles",c,y),(typeof T==="string"?[T]:T).forEach((C)=>this.setTextStyle(c,C.trim()))}clear(t){if(this.nodes=[],this.edges=[],this.documents={root:Qt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=wt(),!t)D()}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){a.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}startIdIfNeeded(t=""){let i=t;if(t===Nt)this.startEndCount++,i=`${Wt}${this.startEndCount}`;return i}startTypeIfNeeded(t="",i=rt){return t===Nt?Wt:i}endIdIfNeeded(t=""){let i=t;if(t===Xt)this.startEndCount++,i=`${Kt}${this.startEndCount}`;return i}endTypeIfNeeded(t="",i=rt){return t===Xt?Kt:i}addRelationObjs(t,i,u){let l=this.startIdIfNeeded(t.id.trim()),p=this.startTypeIfNeeded(t.id.trim(),t.type),n=this.startIdIfNeeded(i.id.trim()),y=this.startTypeIfNeeded(i.id.trim(),i.type);this.addState(l,p,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(n,y,i.doc,i.description,i.note,i.classes,i.styles,i.textStyles),this.currentDocument.relations.push({id1:l,id2:n,relationTitle:v.sanitizeText(u,s())})}addRelation(t,i,u){if(typeof t==="object")this.addRelationObjs(t,i,u);else{let l=this.startIdIfNeeded(t.trim()),p=this.startTypeIfNeeded(t),n=this.endIdIfNeeded(i.trim()),y=this.endTypeIfNeeded(i);this.addState(l,p),this.addState(n,y),this.currentDocument.relations.push({id1:l,id2:n,title:v.sanitizeText(u,s())})}}addDescription(t,i){let u=this.currentDocument.states.get(t),l=i.startsWith(":")?i.replace(":","").trim():i;u.descriptions.push(v.sanitizeText(l,s()))}cleanupLabel(t){if(t.substring(0,1)===":")return t.substr(2).trim();else return t.trim()}getDividerId(){return this.dividerCnt++,"divider-id-"+this.dividerCnt}addStyleClass(t,i=""){if(!this.classes.has(t))this.classes.set(t,{id:t,styles:[],textStyles:[]});let u=this.classes.get(t);if(i!==void 0&&i!==null)i.split(Ve).forEach((l)=>{let p=l.replace(/([^;]*);/,"$1").trim();if(RegExp(Jt).exec(l)){let y=p.replace(qt,Fe).replace(Jt,qt);u.textStyles.push(y)}u.styles.push(p)})}getClasses(){return this.classes}setCssClass(t,i){t.split(",").forEach((u)=>{let l=this.getState(u);if(l===void 0){let p=u.trim();this.addState(p),l=this.getState(p)}l.classes.push(i)})}setStyle(t,i){let u=this.getState(t);if(u!==void 0)u.styles.push(i)}setTextStyle(t,i){let u=this.getState(t);if(u!==void 0)u.textStyles.push(i)}getDirectionStatement(){return this.rootDoc.find((t)=>t.stmt===Yt)}getDirection(){return this.getDirectionStatement()?.value??ye}setDirection(t){let i=this.getDirectionStatement();if(i)i.value=t;else this.rootDoc.unshift({stmt:Yt,value:t})}trimColon(t){return t&&t[0]===":"?t.substr(1).trim():t.trim()}getData(){let t=s();return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:ce(this.getRootDocV2())}}getConfig(){return s().state}getAccTitle=O;setAccTitle=N;getAccDescription=B;setAccDescription=F;setDiagramTitle=H;getDiagramTitle=U},Me=e((t)=>`
defs #statediagram-barbEnd {
    fill: ${t.transitionColor};
    stroke: ${t.transitionColor};
  }
g.stateGroup text {
  fill: ${t.nodeBorder};
  stroke: none;
  font-size: 10px;
}
g.stateGroup text {
  fill: ${t.textColor};
  stroke: none;
  font-size: 10px;

}
g.stateGroup .state-title {
  font-weight: bolder;
  fill: ${t.stateLabelColor};
}

g.stateGroup rect {
  fill: ${t.mainBkg};
  stroke: ${t.nodeBorder};
}

g.stateGroup line {
  stroke: ${t.lineColor};
  stroke-width: 1;
}

.transition {
  stroke: ${t.transitionColor};
  stroke-width: 1;
  fill: none;
}

.stateGroup .composit {
  fill: ${t.background};
  border-bottom: 1px
}

.stateGroup .alt-composit {
  fill: #e0e0e0;
  border-bottom: 1px
}

.state-note {
  stroke: ${t.noteBorderColor};
  fill: ${t.noteBkgColor};

  text {
    fill: ${t.noteTextColor};
    stroke: none;
    font-size: 10px;
  }
}

.stateLabel .box {
  stroke: none;
  stroke-width: 0;
  fill: ${t.mainBkg};
  opacity: 0.5;
}

.edgeLabel .label rect {
  fill: ${t.labelBackgroundColor};
  opacity: 0.5;
}
.edgeLabel {
  background-color: ${t.edgeLabelBackground};
  p {
    background-color: ${t.edgeLabelBackground};
  }
  rect {
    opacity: 0.5;
    background-color: ${t.edgeLabelBackground};
    fill: ${t.edgeLabelBackground};
  }
  text-align: center;
}
.edgeLabel .label text {
  fill: ${t.transitionLabelColor||t.tertiaryTextColor};
}
.label div .edgeLabel {
  color: ${t.transitionLabelColor||t.tertiaryTextColor};
}

.stateLabel text {
  fill: ${t.stateLabelColor};
  font-size: 10px;
  font-weight: bold;
}

.node circle.state-start {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node .fork-join {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node circle.state-end {
  fill: ${t.innerEndBackground};
  stroke: ${t.background};
  stroke-width: 1.5
}
.end-state-inner {
  fill: ${t.compositeBackground||t.background};
  // stroke: ${t.background};
  stroke-width: 1.5
}

.node rect {
  fill: ${t.stateBkg||t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: 1px;
}
.node polygon {
  fill: ${t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};;
  stroke-width: 1px;
}
#statediagram-barbEnd {
  fill: ${t.lineColor};
}

.statediagram-cluster rect {
  fill: ${t.compositeTitleBackground};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: 1px;
}

.cluster-label, .nodeLabel {
  color: ${t.stateLabelColor};
  // line-height: 1;
}

.statediagram-cluster rect.outer {
  rx: 5px;
  ry: 5px;
}
.statediagram-state .divider {
  stroke: ${t.stateBorder||t.nodeBorder};
}

.statediagram-state .title-state {
  rx: 5px;
  ry: 5px;
}
.statediagram-cluster.statediagram-cluster .inner {
  fill: ${t.compositeBackground||t.background};
}
.statediagram-cluster.statediagram-cluster-alt .inner {
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.statediagram-cluster .inner {
  rx:0;
  ry:0;
}

.statediagram-state rect.basic {
  rx: 5px;
  ry: 5px;
}
.statediagram-state rect.divider {
  stroke-dasharray: 10,10;
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.note-edge {
  stroke-dasharray: 5;
}

.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}
.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}

.statediagram-note text {
  fill: ${t.noteTextColor};
}

.statediagram-note .nodeLabel {
  color: ${t.noteTextColor};
}
.statediagram .edgeLabel {
  color: red; // ${t.noteTextColor};
}

#dependencyStart, #dependencyEnd {
  fill: ${t.lineColor};
  stroke: ${t.lineColor};
  stroke-width: 1;
}

.statediagramTitleText {
  text-anchor: middle;
  font-size: 18px;
  fill: ${t.textColor};
}
`,"getStyles"),Zs=Me;
export{Xs,Tg,Jr,Zs};
