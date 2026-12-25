import{e,i,v,I,N,O,P,F,H,z,s,th,T,Bt}from"./bin-d8tqrt8r.mjs";import{Ot,Pt}from"./bin-x6ds54bb.mjs";var Rt=function(){var t=e(function(M,h,d,o){for(d=d||{},o=M.length;o--;d[M[o]]=h);return d},"o"),r=[1,2],u=[1,3],l=[1,4],p=[2,4],n=[1,9],y=[1,11],_=[1,16],c=[1,17],k=[1,18],D=[1,19],G=[1,32],R=[1,20],S=[1,21],L=[1,22],w=[1,23],j=[1,24],W=[1,26],Y=[1,27],V=[1,28],nt=[1,29],lt=[1,30],ot=[1,31],ct=[1,34],ht=[1,35],ut=[1,36],dt=[1,37],Z=[1,33],g=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],ft=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],Yt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],mt={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,classDef:38,CLASSDEF_ID:39,CLASSDEF_STYLEOPTS:40,DEFAULT:41,style:42,STYLE_IDS:43,STYLEDEF_STYLEOPTS:44,class:45,CLASSENTITY_IDS:46,STYLECLASS:47,direction_tb:48,direction_bt:49,direction_rl:50,direction_lr:51,eol:52,";":53,EDGE_STATE:54,STYLE_SEPARATOR:55,left_of:56,right_of:57,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"classDef",39:"CLASSDEF_ID",40:"CLASSDEF_STYLEOPTS",41:"DEFAULT",42:"style",43:"STYLE_IDS",44:"STYLEDEF_STYLEOPTS",45:"class",46:"CLASSENTITY_IDS",47:"STYLECLASS",48:"direction_tb",49:"direction_bt",50:"direction_rl",51:"direction_lr",53:";",54:"EDGE_STATE",55:"STYLE_SEPARATOR",56:"left_of",57:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[52,1],[52,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:e(function(h,d,o,b,E,a,tt){var f=a.length-1;switch(E){case 3:return b.setRootDoc(a[f]),a[f];break;case 4:this.$=[];break;case 5:if(a[f]!="nl")a[f-1].push(a[f]),this.$=a[f-1];break;case 6:case 7:this.$=a[f];break;case 8:this.$="nl";break;case 12:this.$=a[f];break;case 13:let St=a[f-1];St.description=b.trimColon(a[f]),this.$=St;break;case 14:this.$={stmt:"relation",state1:a[f-2],state2:a[f]};break;case 15:let yt=b.trimColon(a[f]);this.$={stmt:"relation",state1:a[f-3],state2:a[f-1],description:yt};break;case 19:this.$={stmt:"state",id:a[f-3],type:"default",description:"",doc:a[f-1]};break;case 20:var X=a[f],q=a[f-2].trim();if(a[f].match(":")){var et=a[f].split(":");X=et[0],q=[q,et[1]]}this.$={stmt:"state",id:X,type:"default",description:q};break;case 21:this.$={stmt:"state",id:a[f-3],type:"default",description:a[f-5],doc:a[f-1]};break;case 22:this.$={stmt:"state",id:a[f],type:"fork"};break;case 23:this.$={stmt:"state",id:a[f],type:"join"};break;case 24:this.$={stmt:"state",id:a[f],type:"choice"};break;case 25:this.$={stmt:"state",id:b.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:a[f-1].trim(),note:{position:a[f-2].trim(),text:a[f].trim()}};break;case 29:this.$=a[f].trim(),b.setAccTitle(this.$);break;case 30:case 31:this.$=a[f].trim(),b.setAccDescription(this.$);break;case 32:case 33:this.$={stmt:"classDef",id:a[f-1].trim(),classes:a[f].trim()};break;case 34:this.$={stmt:"style",id:a[f-1].trim(),styleClass:a[f].trim()};break;case 35:this.$={stmt:"applyClass",id:a[f-1].trim(),styleClass:a[f].trim()};break;case 36:b.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 37:b.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 38:b.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 39:b.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 42:case 43:this.$={stmt:"state",id:a[f].trim(),type:"default",description:""};break;case 44:this.$={stmt:"state",id:a[f-2].trim(),classes:[a[f].trim()],type:"default",description:""};break;case 45:this.$={stmt:"state",id:a[f-2].trim(),classes:[a[f].trim()],type:"default",description:""};break}},"anonymous"),table:[{3:1,4:r,5:u,6:l},{1:[3]},{3:5,4:r,5:u,6:l},{3:6,4:r,5:u,6:l},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],p,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:_,17:c,19:k,22:D,24:G,25:R,26:S,27:L,28:w,29:j,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,5]),{9:38,10:12,11:13,12:14,13:15,16:_,17:c,19:k,22:D,24:G,25:R,26:S,27:L,28:w,29:j,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,7]),t(g,[2,8]),t(g,[2,9]),t(g,[2,10]),t(g,[2,11]),t(g,[2,12],{14:[1,39],15:[1,40]}),t(g,[2,16]),{18:[1,41]},t(g,[2,18],{20:[1,42]}),{23:[1,43]},t(g,[2,22]),t(g,[2,23]),t(g,[2,24]),t(g,[2,25]),{30:44,31:[1,45],56:[1,46],57:[1,47]},t(g,[2,28]),{34:[1,48]},{36:[1,49]},t(g,[2,31]),{39:[1,50],41:[1,51]},{43:[1,52]},{46:[1,53]},t(ft,[2,42],{55:[1,54]}),t(ft,[2,43],{55:[1,55]}),t(g,[2,36]),t(g,[2,37]),t(g,[2,38]),t(g,[2,39]),t(g,[2,6]),t(g,[2,13]),{13:56,24:G,54:Z},t(g,[2,17]),t(Yt,p,{7:57}),{24:[1,58]},{24:[1,59]},{23:[1,60]},{24:[2,46]},{24:[2,47]},t(g,[2,29]),t(g,[2,30]),{40:[1,61]},{40:[1,62]},{44:[1,63]},{47:[1,64]},{24:[1,65]},{24:[1,66]},t(g,[2,14],{14:[1,67]}),{4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:_,17:c,19:k,21:[1,68],22:D,24:G,25:R,26:S,27:L,28:w,29:j,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,20],{20:[1,69]}),{31:[1,70]},{24:[1,71]},t(g,[2,32]),t(g,[2,33]),t(g,[2,34]),t(g,[2,35]),t(ft,[2,44]),t(ft,[2,45]),t(g,[2,15]),t(g,[2,19]),t(Yt,p,{7:72}),t(g,[2,26]),t(g,[2,27]),{4:n,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:_,17:c,19:k,21:[1,73],22:D,24:G,25:R,26:S,27:L,28:w,29:j,32:25,33:W,35:Y,37:V,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(g,[2,21])],defaultActions:{5:[2,1],6:[2,2],46:[2,46],47:[2,47]},parseError:e(function(h,d){if(d.recoverable)this.trace(h);else{var o=Error(h);throw o.hash=d,o}},"parseError"),parse:e(function(h){var d=this,o=[0],b=[],E=[null],a=[],tt=this.table,f="",X=0,q=0,et=0,St=2,yt=1,fe=a.slice.call(arguments,1),m=Object.create(this.lexer),K={yy:{}};for(var Dt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,Dt))K.yy[Dt]=this.yy[Dt];if(m.setInput(h,K.yy),K.yy.lexer=m,K.yy.parser=this,typeof m.yylloc>"u")m.yylloc={};var vt=m.yylloc;a.push(vt);var pe=m.options&&m.options.ranges;if(typeof K.yy.parseError==="function")this.parseError=K.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function Se(A){o.length=o.length-2*A,E.length=E.length-A,a.length=a.length-A}e(Se,"popStack");function Ft(){var A=b.pop()||m.lex()||yt;if(typeof A!=="number"){if(A instanceof Array)b=A,A=b.pop();A=d.symbols_[A]||A}return A}e(Ft,"lex");var C,Ct,J,x,Ue,xt,Q={},gt,B,Vt,bt;while(!0){if(J=o[o.length-1],this.defaultActions[J])x=this.defaultActions[J];else{if(C===null||typeof C>"u")C=Ft();x=tt[J]&&tt[J][C]}if(typeof x>"u"||!x.length||!x[0]){var At="";bt=[];for(gt in tt[J])if(this.terminals_[gt]&&gt>St)bt.push("'"+this.terminals_[gt]+"'");if(m.showPosition)At="Parse error on line "+(X+1)+`:
`+m.showPosition()+`
Expecting `+bt.join(", ")+", got '"+(this.terminals_[C]||C)+"'";else At="Parse error on line "+(X+1)+": Unexpected "+(C==yt?"end of input":"'"+(this.terminals_[C]||C)+"'");this.parseError(At,{text:m.match,token:this.terminals_[C]||C,line:m.yylineno,loc:vt,expected:bt})}if(x[0]instanceof Array&&x.length>1)throw Error("Parse Error: multiple actions possible at state: "+J+", token: "+C);switch(x[0]){case 1:if(o.push(C),E.push(m.yytext),a.push(m.yylloc),o.push(x[1]),C=null,!Ct){if(q=m.yyleng,f=m.yytext,X=m.yylineno,vt=m.yylloc,et>0)et--}else C=Ct,Ct=null;break;case 2:if(B=this.productions_[x[1]][1],Q.$=E[E.length-B],Q._$={first_line:a[a.length-(B||1)].first_line,last_line:a[a.length-1].last_line,first_column:a[a.length-(B||1)].first_column,last_column:a[a.length-1].last_column},pe)Q._$.range=[a[a.length-(B||1)].range[0],a[a.length-1].range[1]];if(xt=this.performAction.apply(Q,[f,q,X,K.yy,x[1],E,a].concat(fe)),typeof xt<"u")return xt;if(B)o=o.slice(0,-1*B*2),E=E.slice(0,-1*B),a=a.slice(0,-1*B);o.push(this.productions_[x[1]][0]),E.push(Q.$),a.push(Q._$),Vt=tt[o[o.length-2]][o[o.length-1]],o.push(Vt);break;case 3:return!0}}return!0},"parse")},de=function(){var M={EOF:1,parseError:e(function(d,o){if(this.yy.parser)this.yy.parser.parseError(d,o);else throw Error(d)},"parseError"),setInput:e(function(h,d){if(this.yy=d||this.yy||{},this._input=h,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var h=this._input[0];this.yytext+=h,this.yyleng++,this.offset++,this.match+=h,this.matched+=h;var d=h.match(/(?:\r\n?|\n).*/g);if(d)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),h},"input"),unput:e(function(h){var d=h.length,o=h.split(/(?:\r\n?|\n)/g);this._input=h+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var b=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),o.length-1)this.yylineno-=o.length-1;var E=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:o?(o.length===b.length?this.yylloc.first_column:0)+b[b.length-o.length].length-o[0].length:this.yylloc.first_column-d},this.options.ranges)this.yylloc.range=[E[0],E[0]+this.yyleng-d];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(h){this.unput(this.match.slice(h))},"less"),pastInput:e(function(){var h=this.matched.substr(0,this.matched.length-this.match.length);return(h.length>20?"...":"")+h.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var h=this.match;if(h.length<20)h+=this._input.substr(0,20-h.length);return(h.substr(0,20)+(h.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var h=this.pastInput(),d=Array(h.length+1).join("-");return h+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:e(function(h,d){var o,b,E;if(this.options.backtrack_lexer){if(E={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)E.yylloc.range=this.yylloc.range.slice(0)}if(b=h[0].match(/(?:\r\n?|\n).*/g),b)this.yylineno+=b.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:b?b[b.length-1].length-b[b.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+h[0].length},this.yytext+=h[0],this.match+=h[0],this.matches=h,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(h[0].length),this.matched+=h[0],o=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(o)return o;else if(this._backtrack){for(var a in E)this[a]=E[a];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var h,d,o,b;if(!this._more)this.yytext="",this.match="";var E=this._currentRules();for(var a=0;a<E.length;a++)if(o=this._input.match(this.rules[E[a]]),o&&(!d||o[0].length>d[0].length)){if(d=o,b=a,this.options.backtrack_lexer)if(h=this.test_match(o,E[a]),h!==!1)return h;else if(this._backtrack){d=!1;continue}else return!1;else if(!this.options.flex)break}if(d){if(h=this.test_match(d,E[b]),h!==!1)return h;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var d=this.next();if(d)return d;else return this.lex()},"lex"),begin:e(function(d){this.conditionStack.push(d)},"begin"),popState:e(function(){var d=this.conditionStack.length-1;if(d>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(d){if(d=this.conditionStack.length-1-Math.abs(d||0),d>=0)return this.conditionStack[d];else return"INITIAL"},"topState"),pushState:e(function(d){this.begin(d)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(d,o,b,E){var a=E;switch(b){case 0:return 41;case 1:return 48;case 2:return 49;case 3:return 50;case 4:return 51;case 5:break;case 6:break;case 7:return 5;case 8:break;case 9:break;case 10:break;case 11:break;case 12:return this.pushState("SCALE"),17;break;case 13:return 18;case 14:this.popState();break;case 15:return this.begin("acc_title"),33;break;case 16:return this.popState(),"acc_title_value";break;case 17:return this.begin("acc_descr"),35;break;case 18:return this.popState(),"acc_descr_value";break;case 19:this.begin("acc_descr_multiline");break;case 20:this.popState();break;case 21:return"acc_descr_multiline_value";case 22:return this.pushState("CLASSDEF"),38;break;case 23:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";break;case 24:return this.popState(),this.pushState("CLASSDEFID"),39;break;case 25:return this.popState(),40;break;case 26:return this.pushState("CLASS"),45;break;case 27:return this.popState(),this.pushState("CLASS_STYLE"),46;break;case 28:return this.popState(),47;break;case 29:return this.pushState("STYLE"),42;break;case 30:return this.popState(),this.pushState("STYLEDEF_STYLES"),43;break;case 31:return this.popState(),44;break;case 32:return this.pushState("SCALE"),17;break;case 33:return 18;case 34:this.popState();break;case 35:this.pushState("STATE");break;case 36:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 37:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 38:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 39:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 40:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 41:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 42:return 48;case 43:return 49;case 44:return 50;case 45:return 51;case 46:this.pushState("STATE_STRING");break;case 47:return this.pushState("STATE_ID"),"AS";break;case 48:return this.popState(),"ID";break;case 49:this.popState();break;case 50:return"STATE_DESCR";case 51:return 19;case 52:this.popState();break;case 53:return this.popState(),this.pushState("struct"),20;break;case 54:break;case 55:return this.popState(),21;break;case 56:break;case 57:return this.begin("NOTE"),29;break;case 58:return this.popState(),this.pushState("NOTE_ID"),56;break;case 59:return this.popState(),this.pushState("NOTE_ID"),57;break;case 60:this.popState(),this.pushState("FLOATING_NOTE");break;case 61:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";break;case 62:break;case 63:return"NOTE_TEXT";case 64:return this.popState(),"ID";break;case 65:return this.popState(),this.pushState("NOTE_TEXT"),24;break;case 66:return this.popState(),o.yytext=o.yytext.substr(2).trim(),31;break;case 67:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),31;break;case 68:return 6;case 69:return 6;case 70:return 16;case 71:return 54;case 72:return 24;case 73:return o.yytext=o.yytext.trim(),14;break;case 74:return 15;case 75:return 28;case 76:return 55;case 77:return 5;case 78:return"INVALID"}},"anonymous"),rules:[/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[9,10],inclusive:!1},struct:{rules:[9,10,22,26,29,35,42,43,44,45,54,55,56,57,71,72,73,74,75],inclusive:!1},FLOATING_NOTE_ID:{rules:[64],inclusive:!1},FLOATING_NOTE:{rules:[61,62,63],inclusive:!1},NOTE_TEXT:{rules:[66,67],inclusive:!1},NOTE_ID:{rules:[65],inclusive:!1},NOTE:{rules:[58,59,60],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[31],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[30],inclusive:!1},CLASS_STYLE:{rules:[28],inclusive:!1},CLASS:{rules:[27],inclusive:!1},CLASSDEFID:{rules:[25],inclusive:!1},CLASSDEF:{rules:[23,24],inclusive:!1},acc_descr_multiline:{rules:[20,21],inclusive:!1},acc_descr:{rules:[18],inclusive:!1},acc_title:{rules:[16],inclusive:!1},SCALE:{rules:[13,14,33,34],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[48],inclusive:!1},STATE_STRING:{rules:[49,50],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[9,10,36,37,38,39,40,41,46,47,51,52,53],inclusive:!1},ID:{rules:[9,10],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,10,11,12,15,17,19,22,26,29,32,35,53,57,68,69,70,71,72,73,74,76,77,78],inclusive:!0}}};return M}();mt.lexer=de;function pt(){this.yy={}}return e(pt,"Parser"),pt.prototype=mt,mt.Parser=pt,new pt}();Rt.parser=Rt;var As=Rt,ye="TB",Zt="TB",Mt="dir",_t="state",Nt="relation",ge="classDef",be="style",Te="applyClass",rt="default",te="divider",ee="fill:none",se="fill: #333",ie="c",re="text",ae="normal",Lt="rect",It="rectWithTitle",_e="stateStart",Ee="stateEnd",Ut="divider",jt="roundedWithTitle",ke="note",me="noteGroup",at="statediagram",De="state",ve=`${at}-${De}`,ne="transition",Ce="note",xe="note-edge",Ae=`${ne} ${xe}`,Le=`${at}-${Ce}`,Ie="cluster",Re=`${at}-${Ie}`,Oe="cluster-alt",Ne=`${at}-${Oe}`,le="parent",oe="note",we="state",Gt="----",$e=`${Gt}${oe}`,Ht=`${Gt}${le}`,ce=e((t,r=Zt)=>{if(!t.doc)return r;let u=r;for(let l of t.doc)if(l.stmt==="dir")u=l.value;return u},"getDir"),Pe=e(function(t,r){return r.db.getClasses()},"getClasses"),Be=e(async function(t,r,u,l){i.info("REF0:"),i.info("Drawing state diagram (v2)",r);let{securityLevel:p,state:n,layout:y}=s();l.db.extract(l.db.getRootDocV2());let _=l.db.getData(),c=Ot(r,p);_.type=l.type,_.layoutAlgorithm=y,_.nodeSpacing=n?.nodeSpacing||50,_.rankSpacing=n?.rankSpacing||50,_.markers=["barb"],_.diagramId=r,await Bt(_,c);let k=8;T.insertTitle(c,"statediagramTitleText",n?.titleTopMargin??25,l.db.getDiagramTitle()),Pt(c,k,at,n?.useMaxWidth??!0)},"draw"),Sm={getClasses:Pe,draw:Be,getDir:ce},Et=new Map,U=0;function kt(t="",r=0,u="",l=Gt){let p=u!==null&&u.length>0?`${l}${u}`:"";return`${we}-${t}${p}-${r}`}e(kt,"stateDomId");var Ge=e((t,r,u,l,p,n,y,_)=>{i.trace("items",r),r.forEach((c)=>{switch(c.stmt){case _t:it(t,c,u,l,p,n,y,_);break;case rt:it(t,c,u,l,p,n,y,_);break;case Nt:{it(t,c.state1,u,l,p,n,y,_),it(t,c.state2,u,l,p,n,y,_);let k={id:"edge"+U,start:c.state1.id,end:c.state2.id,arrowhead:"normal",arrowTypeEnd:"arrow_barb",style:ee,labelStyle:"",label:v.sanitizeText(c.description,s()),arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,classes:ne,look:y};p.push(k),U++}break}})},"setupDoc"),zt=e((t,r=Zt)=>{let u=r;if(t.doc){for(let l of t.doc)if(l.stmt==="dir")u=l.value}return u},"getDir");function st(t,r,u){if(!r.id||r.id==="</join></fork>"||r.id==="</choice>")return;if(r.cssClasses){if(!Array.isArray(r.cssCompiledStyles))r.cssCompiledStyles=[];r.cssClasses.split(" ").forEach((p)=>{if(u.get(p)){let n=u.get(p);r.cssCompiledStyles=[...r.cssCompiledStyles,...n.styles]}})}let l=t.find((p)=>p.id===r.id);if(l)Object.assign(l,r);else t.push(r)}e(st,"insertOrUpdateNode");function he(t){return t?.classes?.join(" ")??""}e(he,"getClassesFromDbInfo");function ue(t){return t?.styles??[]}e(ue,"getStylesFromDbInfo");var it=e((t,r,u,l,p,n,y,_)=>{let c=r.id,k=u.get(c),D=he(k),G=ue(k);if(i.info("dataFetcher parsedItem",r,k,G),c!=="root"){let R=Lt;if(r.start===!0)R=_e;else if(r.start===!1)R=Ee;if(r.type!==rt)R=r.type;if(!Et.get(c))Et.set(c,{id:c,shape:R,description:v.sanitizeText(c,s()),cssClasses:`${D} ${ve}`,cssStyles:G});let S=Et.get(c);if(r.description){if(Array.isArray(S.description))S.shape=It,S.description.push(r.description);else if(S.description?.length>0)if(S.shape=It,S.description===c)S.description=[r.description];else S.description=[S.description,r.description];else S.shape=Lt,S.description=r.description;S.description=v.sanitizeTextOrArray(S.description,s())}if(S.description?.length===1&&S.shape===It)if(S.type==="group")S.shape=jt;else S.shape=Lt;if(!S.type&&r.doc)i.info("Setting cluster for XCX",c,zt(r)),S.type="group",S.isGroup=!0,S.dir=zt(r),S.shape=r.type===te?Ut:jt,S.cssClasses=`${S.cssClasses} ${Re} ${n?Ne:""}`;let L={labelStyle:"",shape:S.shape,label:S.description,cssClasses:S.cssClasses,cssCompiledStyles:[],cssStyles:S.cssStyles,id:c,dir:S.dir,domId:kt(c,U),type:S.type,isGroup:S.type==="group",padding:8,rx:10,ry:10,look:y};if(L.shape===Ut)L.label="";if(t&&t.id!=="root")i.trace("Setting node ",c," to be child of its parent ",t.id),L.parentId=t.id;if(L.centerLabel=!0,r.note){let w={labelStyle:"",shape:ke,label:r.note.text,cssClasses:Le,cssStyles:[],cssCompilesStyles:[],id:c+$e+"-"+U,domId:kt(c,U,oe),type:S.type,isGroup:S.type==="group",padding:s().flowchart.padding,look:y,position:r.note.position},j=c+Ht,W={labelStyle:"",shape:me,label:r.note.text,cssClasses:S.cssClasses,cssStyles:[],id:c+Ht,domId:kt(c,U,le),type:"group",isGroup:!0,padding:16,look:y,position:r.note.position};U++,W.id=j,w.parentId=j,st(l,W,_),st(l,w,_),st(l,L,_);let Y=c,V=w.id;if(r.note.position==="left of")Y=w.id,V=c;p.push({id:Y+"-"+V,start:Y,end:V,arrowhead:"none",arrowTypeEnd:"",style:ee,labelStyle:"",classes:Ae,arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,look:y})}else st(l,L,_)}if(r.doc)i.trace("Adding nodes children "),Ge(r,r.doc,u,l,p,!n,y,_)},"dataFetcher"),Ye=e(()=>{Et.clear(),U=0},"reset"),wt="[*]",Wt="start",Xt=wt,Kt="end",Jt="color",qt="fill",Fe="bgFill",Ve=",";function $t(){return new Map}e($t,"newClassesList");var Qt=e(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),Tt=e((t)=>JSON.parse(JSON.stringify(t)),"clone"),qr=class{static{e(this,"StateDB")}constructor(t){this.clear(),this.version=t,this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this)}version;nodes=[];edges=[];rootDoc=[];classes=$t();documents={root:Qt()};currentDocument=this.documents.root;startEndCount=0;dividerCnt=0;static relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3};setRootDoc(t){if(i.info("Setting root doc",t),this.rootDoc=t,this.version===1)this.extract(t);else this.extract(this.getRootDocV2())}getRootDoc(){return this.rootDoc}docTranslator(t,r,u){if(r.stmt===Nt)this.docTranslator(t,r.state1,!0),this.docTranslator(t,r.state2,!1);else{if(r.stmt===_t)if(r.id==="[*]")r.id=u?t.id+"_start":t.id+"_end",r.start=u;else r.id=r.id.trim();if(r.doc){let l=[],p=[],n;for(n=0;n<r.doc.length;n++)if(r.doc[n].type===te){let y=Tt(r.doc[n]);y.doc=Tt(p),l.push(y),p=[]}else p.push(r.doc[n]);if(l.length>0&&p.length>0){let y={stmt:_t,id:th(),type:"divider",doc:Tt(p)};l.push(Tt(y)),r.doc=l}r.doc.forEach((y)=>this.docTranslator(r,y,!0))}}}getRootDocV2(){return this.docTranslator({id:"root"},{id:"root",doc:this.rootDoc},!0),{id:"root",doc:this.rootDoc}}extract(t){let r;if(t.doc)r=t.doc;else r=t;i.info(r),this.clear(!0),i.info("Extract initial document:",r),r.forEach((n)=>{switch(i.warn("Statement",n.stmt),n.stmt){case _t:this.addState(n.id.trim(),n.type,n.doc,n.description,n.note,n.classes,n.styles,n.textStyles);break;case Nt:this.addRelation(n.state1,n.state2,n.description);break;case ge:this.addStyleClass(n.id.trim(),n.classes);break;case be:{let y=n.id.trim().split(","),_=n.styleClass.split(",");y.forEach((c)=>{let k=this.getState(c);if(k===void 0){let D=c.trim();this.addState(D),k=this.getState(D)}k.styles=_.map((D)=>D.replace(/;/g,"")?.trim())})}break;case Te:this.setCssClass(n.id.trim(),n.styleClass);break}});let u=this.getStates(),p=s().look;Ye(),it(void 0,this.getRootDocV2(),u,this.nodes,this.edges,!0,p,this.classes),this.nodes.forEach((n)=>{if(Array.isArray(n.label)){if(n.description=n.label.slice(1),n.isGroup&&n.description.length>0)throw Error("Group nodes can only have label. Remove the additional description for node ["+n.id+"]");n.label=n.label[0]}})}addState(t,r=rt,u=null,l=null,p=null,n=null,y=null,_=null){let c=t?.trim();if(!this.currentDocument.states.has(c))i.info("Adding state ",c,l),this.currentDocument.states.set(c,{id:c,descriptions:[],type:r,doc:u,note:p,classes:[],styles:[],textStyles:[]});else{if(!this.currentDocument.states.get(c).doc)this.currentDocument.states.get(c).doc=u;if(!this.currentDocument.states.get(c).type)this.currentDocument.states.get(c).type=r}if(l){if(i.info("Setting state description",c,l),typeof l==="string")this.addDescription(c,l.trim());if(typeof l==="object")l.forEach((k)=>this.addDescription(c,k.trim()))}if(p){let k=this.currentDocument.states.get(c);k.note=p,k.note.text=v.sanitizeText(k.note.text,s())}if(n)i.info("Setting state classes",c,n),(typeof n==="string"?[n]:n).forEach((D)=>this.setCssClass(c,D.trim()));if(y)i.info("Setting state styles",c,y),(typeof y==="string"?[y]:y).forEach((D)=>this.setStyle(c,D.trim()));if(_)i.info("Setting state styles",c,y),(typeof _==="string"?[_]:_).forEach((D)=>this.setTextStyle(c,D.trim()))}clear(t){if(this.nodes=[],this.edges=[],this.documents={root:Qt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=$t(),!t)I()}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){i.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}startIdIfNeeded(t=""){let r=t;if(t===wt)this.startEndCount++,r=`${Wt}${this.startEndCount}`;return r}startTypeIfNeeded(t="",r=rt){return t===wt?Wt:r}endIdIfNeeded(t=""){let r=t;if(t===Xt)this.startEndCount++,r=`${Kt}${this.startEndCount}`;return r}endTypeIfNeeded(t="",r=rt){return t===Xt?Kt:r}addRelationObjs(t,r,u){let l=this.startIdIfNeeded(t.id.trim()),p=this.startTypeIfNeeded(t.id.trim(),t.type),n=this.startIdIfNeeded(r.id.trim()),y=this.startTypeIfNeeded(r.id.trim(),r.type);this.addState(l,p,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(n,y,r.doc,r.description,r.note,r.classes,r.styles,r.textStyles),this.currentDocument.relations.push({id1:l,id2:n,relationTitle:v.sanitizeText(u,s())})}addRelation(t,r,u){if(typeof t==="object")this.addRelationObjs(t,r,u);else{let l=this.startIdIfNeeded(t.trim()),p=this.startTypeIfNeeded(t),n=this.endIdIfNeeded(r.trim()),y=this.endTypeIfNeeded(r);this.addState(l,p),this.addState(n,y),this.currentDocument.relations.push({id1:l,id2:n,title:v.sanitizeText(u,s())})}}addDescription(t,r){let u=this.currentDocument.states.get(t),l=r.startsWith(":")?r.replace(":","").trim():r;u.descriptions.push(v.sanitizeText(l,s()))}cleanupLabel(t){if(t.substring(0,1)===":")return t.substr(2).trim();else return t.trim()}getDividerId(){return this.dividerCnt++,"divider-id-"+this.dividerCnt}addStyleClass(t,r=""){if(!this.classes.has(t))this.classes.set(t,{id:t,styles:[],textStyles:[]});let u=this.classes.get(t);if(r!==void 0&&r!==null)r.split(Ve).forEach((l)=>{let p=l.replace(/([^;]*);/,"$1").trim();if(RegExp(Jt).exec(l)){let y=p.replace(qt,Fe).replace(Jt,qt);u.textStyles.push(y)}u.styles.push(p)})}getClasses(){return this.classes}setCssClass(t,r){t.split(",").forEach((u)=>{let l=this.getState(u);if(l===void 0){let p=u.trim();this.addState(p),l=this.getState(p)}l.classes.push(r)})}setStyle(t,r){let u=this.getState(t);if(u!==void 0)u.styles.push(r)}setTextStyle(t,r){let u=this.getState(t);if(u!==void 0)u.textStyles.push(r)}getDirectionStatement(){return this.rootDoc.find((t)=>t.stmt===Mt)}getDirection(){return this.getDirectionStatement()?.value??ye}setDirection(t){let r=this.getDirectionStatement();if(r)r.value=t;else this.rootDoc.unshift({stmt:Mt,value:t})}trimColon(t){return t&&t[0]===":"?t.substr(1).trim():t.trim()}getData(){let t=s();return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:ce(this.getRootDocV2())}}getConfig(){return s().state}getAccTitle=O;setAccTitle=N;getAccDescription=F;setAccDescription=P;setDiagramTitle=H;getDiagramTitle=z},Me=e((t)=>`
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
`,"getStyles"),Cs=Me;
export{As,Sm,qr,Cs};
