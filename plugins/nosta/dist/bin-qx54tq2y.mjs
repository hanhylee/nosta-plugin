import{e,n,g,C,I,D,N,O,P,M,o,nf,T,Ct}from"./bin-ejt7ewwq.mjs";import{Et,_t}from"./bin-4n70nz4n.mjs";var wt=function(){var t=e(function(j,h,d,l){for(d=d||{},l=j.length;l--;d[j[l]]=h);return d},"o"),s=[1,2],u=[1,3],a=[1,4],p=[2,4],r=[1,9],y=[1,11],E=[1,16],c=[1,17],m=[1,18],x=[1,19],F=[1,32],B=[1,20],S=[1,21],w=[1,22],G=[1,23],z=[1,24],W=[1,26],V=[1,27],U=[1,28],nt=[1,29],lt=[1,30],ot=[1,31],ct=[1,34],ht=[1,35],ut=[1,36],dt=[1,37],Z=[1,33],b=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],ft=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],Yt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],vt={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,classDef:38,CLASSDEF_ID:39,CLASSDEF_STYLEOPTS:40,DEFAULT:41,style:42,STYLE_IDS:43,STYLEDEF_STYLEOPTS:44,class:45,CLASSENTITY_IDS:46,STYLECLASS:47,direction_tb:48,direction_bt:49,direction_rl:50,direction_lr:51,eol:52,";":53,EDGE_STATE:54,STYLE_SEPARATOR:55,left_of:56,right_of:57,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"classDef",39:"CLASSDEF_ID",40:"CLASSDEF_STYLEOPTS",41:"DEFAULT",42:"style",43:"STYLE_IDS",44:"STYLEDEF_STYLEOPTS",45:"class",46:"CLASSENTITY_IDS",47:"STYLECLASS",48:"direction_tb",49:"direction_bt",50:"direction_rl",51:"direction_lr",53:";",54:"EDGE_STATE",55:"STYLE_SEPARATOR",56:"left_of",57:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[52,1],[52,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:e(function(h,d,l,_,k,i,tt){var f=i.length-1;switch(k){case 3:return _.setRootDoc(i[f]),i[f];break;case 4:this.$=[];break;case 5:if(i[f]!="nl")i[f-1].push(i[f]),this.$=i[f-1];break;case 6:case 7:this.$=i[f];break;case 8:this.$="nl";break;case 12:this.$=i[f];break;case 13:let St=i[f-1];St.description=_.trimColon(i[f]),this.$=St;break;case 14:this.$={stmt:"relation",state1:i[f-2],state2:i[f]};break;case 15:let yt=_.trimColon(i[f]);this.$={stmt:"relation",state1:i[f-3],state2:i[f-1],description:yt};break;case 19:this.$={stmt:"state",id:i[f-3],type:"default",description:"",doc:i[f-1]};break;case 20:var X=i[f],q=i[f-2].trim();if(i[f].match(":")){var et=i[f].split(":");X=et[0],q=[q,et[1]]}this.$={stmt:"state",id:X,type:"default",description:q};break;case 21:this.$={stmt:"state",id:i[f-3],type:"default",description:i[f-5],doc:i[f-1]};break;case 22:this.$={stmt:"state",id:i[f],type:"fork"};break;case 23:this.$={stmt:"state",id:i[f],type:"join"};break;case 24:this.$={stmt:"state",id:i[f],type:"choice"};break;case 25:this.$={stmt:"state",id:_.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:i[f-1].trim(),note:{position:i[f-2].trim(),text:i[f].trim()}};break;case 29:this.$=i[f].trim(),_.setAccTitle(this.$);break;case 30:case 31:this.$=i[f].trim(),_.setAccDescription(this.$);break;case 32:case 33:this.$={stmt:"classDef",id:i[f-1].trim(),classes:i[f].trim()};break;case 34:this.$={stmt:"style",id:i[f-1].trim(),styleClass:i[f].trim()};break;case 35:this.$={stmt:"applyClass",id:i[f-1].trim(),styleClass:i[f].trim()};break;case 36:_.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 37:_.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 38:_.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 39:_.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 42:case 43:this.$={stmt:"state",id:i[f].trim(),type:"default",description:""};break;case 44:this.$={stmt:"state",id:i[f-2].trim(),classes:[i[f].trim()],type:"default",description:""};break;case 45:this.$={stmt:"state",id:i[f-2].trim(),classes:[i[f].trim()],type:"default",description:""};break}},"anonymous"),table:[{3:1,4:s,5:u,6:a},{1:[3]},{3:5,4:s,5:u,6:a},{3:6,4:s,5:u,6:a},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],p,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:r,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,22:x,24:F,25:B,26:S,27:w,28:G,29:z,32:25,33:W,35:V,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(b,[2,5]),{9:38,10:12,11:13,12:14,13:15,16:E,17:c,19:m,22:x,24:F,25:B,26:S,27:w,28:G,29:z,32:25,33:W,35:V,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(b,[2,7]),t(b,[2,8]),t(b,[2,9]),t(b,[2,10]),t(b,[2,11]),t(b,[2,12],{14:[1,39],15:[1,40]}),t(b,[2,16]),{18:[1,41]},t(b,[2,18],{20:[1,42]}),{23:[1,43]},t(b,[2,22]),t(b,[2,23]),t(b,[2,24]),t(b,[2,25]),{30:44,31:[1,45],56:[1,46],57:[1,47]},t(b,[2,28]),{34:[1,48]},{36:[1,49]},t(b,[2,31]),{39:[1,50],41:[1,51]},{43:[1,52]},{46:[1,53]},t(ft,[2,42],{55:[1,54]}),t(ft,[2,43],{55:[1,55]}),t(b,[2,36]),t(b,[2,37]),t(b,[2,38]),t(b,[2,39]),t(b,[2,6]),t(b,[2,13]),{13:56,24:F,54:Z},t(b,[2,17]),t(Yt,p,{7:57}),{24:[1,58]},{24:[1,59]},{23:[1,60]},{24:[2,46]},{24:[2,47]},t(b,[2,29]),t(b,[2,30]),{40:[1,61]},{40:[1,62]},{44:[1,63]},{47:[1,64]},{24:[1,65]},{24:[1,66]},t(b,[2,14],{14:[1,67]}),{4:r,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,21:[1,68],22:x,24:F,25:B,26:S,27:w,28:G,29:z,32:25,33:W,35:V,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(b,[2,20],{20:[1,69]}),{31:[1,70]},{24:[1,71]},t(b,[2,32]),t(b,[2,33]),t(b,[2,34]),t(b,[2,35]),t(ft,[2,44]),t(ft,[2,45]),t(b,[2,15]),t(b,[2,19]),t(Yt,p,{7:72}),t(b,[2,26]),t(b,[2,27]),{4:r,5:y,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,21:[1,73],22:x,24:F,25:B,26:S,27:w,28:G,29:z,32:25,33:W,35:V,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(b,[2,21])],defaultActions:{5:[2,1],6:[2,2],46:[2,46],47:[2,47]},parseError:e(function(h,d){if(d.recoverable)this.trace(h);else{var l=Error(h);throw l.hash=d,l}},"parseError"),parse:e(function(h){var d=this,l=[0],_=[],k=[null],i=[],tt=this.table,f="",X=0,q=0,et=0,St=2,yt=1,fe=i.slice.call(arguments,1),v=Object.create(this.lexer),K={yy:{}};for(var xt in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,xt))K.yy[xt]=this.yy[xt];if(v.setInput(h,K.yy),K.yy.lexer=v,K.yy.parser=this,typeof v.yylloc>"u")v.yylloc={};var At=v.yylloc;i.push(At);var pe=v.options&&v.options.ranges;if(typeof K.yy.parseError==="function")this.parseError=K.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function Se(R){l.length=l.length-2*R,k.length=k.length-R,i.length=i.length-R}e(Se,"popStack");function Ft(){var R=_.pop()||v.lex()||yt;if(typeof R!=="number"){if(R instanceof Array)_=R,R=_.pop();R=d.symbols_[R]||R}return R}e(Ft,"lex");var A,Lt,J,L,Ue,It,Q={},gt,Y,Vt,bt;while(!0){if(J=l[l.length-1],this.defaultActions[J])L=this.defaultActions[J];else{if(A===null||typeof A>"u")A=Ft();L=tt[J]&&tt[J][A]}if(typeof L>"u"||!L.length||!L[0]){var Rt="";bt=[];for(gt in tt[J])if(this.terminals_[gt]&&gt>St)bt.push("'"+this.terminals_[gt]+"'");if(v.showPosition)Rt="Parse error on line "+(X+1)+`:
`+v.showPosition()+`
Expecting `+bt.join(", ")+", got '"+(this.terminals_[A]||A)+"'";else Rt="Parse error on line "+(X+1)+": Unexpected "+(A==yt?"end of input":"'"+(this.terminals_[A]||A)+"'");this.parseError(Rt,{text:v.match,token:this.terminals_[A]||A,line:v.yylineno,loc:At,expected:bt})}if(L[0]instanceof Array&&L.length>1)throw Error("Parse Error: multiple actions possible at state: "+J+", token: "+A);switch(L[0]){case 1:if(l.push(A),k.push(v.yytext),i.push(v.yylloc),l.push(L[1]),A=null,!Lt){if(q=v.yyleng,f=v.yytext,X=v.yylineno,At=v.yylloc,et>0)et--}else A=Lt,Lt=null;break;case 2:if(Y=this.productions_[L[1]][1],Q.$=k[k.length-Y],Q._$={first_line:i[i.length-(Y||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(Y||1)].first_column,last_column:i[i.length-1].last_column},pe)Q._$.range=[i[i.length-(Y||1)].range[0],i[i.length-1].range[1]];if(It=this.performAction.apply(Q,[f,q,X,K.yy,L[1],k,i].concat(fe)),typeof It<"u")return It;if(Y)l=l.slice(0,-1*Y*2),k=k.slice(0,-1*Y),i=i.slice(0,-1*Y);l.push(this.productions_[L[1]][0]),k.push(Q.$),i.push(Q._$),Vt=tt[l[l.length-2]][l[l.length-1]],l.push(Vt);break;case 3:return!0}}return!0},"parse")},de=function(){var j={EOF:1,parseError:e(function(d,l){if(this.yy.parser)this.yy.parser.parseError(d,l);else throw Error(d)},"parseError"),setInput:e(function(h,d){if(this.yy=d||this.yy||{},this._input=h,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var h=this._input[0];this.yytext+=h,this.yyleng++,this.offset++,this.match+=h,this.matched+=h;var d=h.match(/(?:\r\n?|\n).*/g);if(d)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),h},"input"),unput:e(function(h){var d=h.length,l=h.split(/(?:\r\n?|\n)/g);this._input=h+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var _=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),l.length-1)this.yylineno-=l.length-1;var k=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:l?(l.length===_.length?this.yylloc.first_column:0)+_[_.length-l.length].length-l[0].length:this.yylloc.first_column-d},this.options.ranges)this.yylloc.range=[k[0],k[0]+this.yyleng-d];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(h){this.unput(this.match.slice(h))},"less"),pastInput:e(function(){var h=this.matched.substr(0,this.matched.length-this.match.length);return(h.length>20?"...":"")+h.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var h=this.match;if(h.length<20)h+=this._input.substr(0,20-h.length);return(h.substr(0,20)+(h.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var h=this.pastInput(),d=Array(h.length+1).join("-");return h+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:e(function(h,d){var l,_,k;if(this.options.backtrack_lexer){if(k={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)k.yylloc.range=this.yylloc.range.slice(0)}if(_=h[0].match(/(?:\r\n?|\n).*/g),_)this.yylineno+=_.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:_?_[_.length-1].length-_[_.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+h[0].length},this.yytext+=h[0],this.match+=h[0],this.matches=h,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(h[0].length),this.matched+=h[0],l=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(l)return l;else if(this._backtrack){for(var i in k)this[i]=k[i];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var h,d,l,_;if(!this._more)this.yytext="",this.match="";var k=this._currentRules();for(var i=0;i<k.length;i++)if(l=this._input.match(this.rules[k[i]]),l&&(!d||l[0].length>d[0].length)){if(d=l,_=i,this.options.backtrack_lexer)if(h=this.test_match(l,k[i]),h!==!1)return h;else if(this._backtrack){d=!1;continue}else return!1;else if(!this.options.flex)break}if(d){if(h=this.test_match(d,k[_]),h!==!1)return h;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var d=this.next();if(d)return d;else return this.lex()},"lex"),begin:e(function(d){this.conditionStack.push(d)},"begin"),popState:e(function(){var d=this.conditionStack.length-1;if(d>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(d){if(d=this.conditionStack.length-1-Math.abs(d||0),d>=0)return this.conditionStack[d];else return"INITIAL"},"topState"),pushState:e(function(d){this.begin(d)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(d,l,_,k){var i=k;switch(_){case 0:return 41;case 1:return 48;case 2:return 49;case 3:return 50;case 4:return 51;case 5:break;case 6:break;case 7:return 5;case 8:break;case 9:break;case 10:break;case 11:break;case 12:return this.pushState("SCALE"),17;break;case 13:return 18;case 14:this.popState();break;case 15:return this.begin("acc_title"),33;break;case 16:return this.popState(),"acc_title_value";break;case 17:return this.begin("acc_descr"),35;break;case 18:return this.popState(),"acc_descr_value";break;case 19:this.begin("acc_descr_multiline");break;case 20:this.popState();break;case 21:return"acc_descr_multiline_value";case 22:return this.pushState("CLASSDEF"),38;break;case 23:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";break;case 24:return this.popState(),this.pushState("CLASSDEFID"),39;break;case 25:return this.popState(),40;break;case 26:return this.pushState("CLASS"),45;break;case 27:return this.popState(),this.pushState("CLASS_STYLE"),46;break;case 28:return this.popState(),47;break;case 29:return this.pushState("STYLE"),42;break;case 30:return this.popState(),this.pushState("STYLEDEF_STYLES"),43;break;case 31:return this.popState(),44;break;case 32:return this.pushState("SCALE"),17;break;case 33:return 18;case 34:this.popState();break;case 35:this.pushState("STATE");break;case 36:return this.popState(),l.yytext=l.yytext.slice(0,-8).trim(),25;break;case 37:return this.popState(),l.yytext=l.yytext.slice(0,-8).trim(),26;break;case 38:return this.popState(),l.yytext=l.yytext.slice(0,-10).trim(),27;break;case 39:return this.popState(),l.yytext=l.yytext.slice(0,-8).trim(),25;break;case 40:return this.popState(),l.yytext=l.yytext.slice(0,-8).trim(),26;break;case 41:return this.popState(),l.yytext=l.yytext.slice(0,-10).trim(),27;break;case 42:return 48;case 43:return 49;case 44:return 50;case 45:return 51;case 46:this.pushState("STATE_STRING");break;case 47:return this.pushState("STATE_ID"),"AS";break;case 48:return this.popState(),"ID";break;case 49:this.popState();break;case 50:return"STATE_DESCR";case 51:return 19;case 52:this.popState();break;case 53:return this.popState(),this.pushState("struct"),20;break;case 54:break;case 55:return this.popState(),21;break;case 56:break;case 57:return this.begin("NOTE"),29;break;case 58:return this.popState(),this.pushState("NOTE_ID"),56;break;case 59:return this.popState(),this.pushState("NOTE_ID"),57;break;case 60:this.popState(),this.pushState("FLOATING_NOTE");break;case 61:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";break;case 62:break;case 63:return"NOTE_TEXT";case 64:return this.popState(),"ID";break;case 65:return this.popState(),this.pushState("NOTE_TEXT"),24;break;case 66:return this.popState(),l.yytext=l.yytext.substr(2).trim(),31;break;case 67:return this.popState(),l.yytext=l.yytext.slice(0,-8).trim(),31;break;case 68:return 6;case 69:return 6;case 70:return 16;case 71:return 54;case 72:return 24;case 73:return l.yytext=l.yytext.trim(),14;break;case 74:return 15;case 75:return 28;case 76:return 55;case 77:return 5;case 78:return"INVALID"}},"anonymous"),rules:[/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[9,10],inclusive:!1},struct:{rules:[9,10,22,26,29,35,42,43,44,45,54,55,56,57,71,72,73,74,75],inclusive:!1},FLOATING_NOTE_ID:{rules:[64],inclusive:!1},FLOATING_NOTE:{rules:[61,62,63],inclusive:!1},NOTE_TEXT:{rules:[66,67],inclusive:!1},NOTE_ID:{rules:[65],inclusive:!1},NOTE:{rules:[58,59,60],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[31],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[30],inclusive:!1},CLASS_STYLE:{rules:[28],inclusive:!1},CLASS:{rules:[27],inclusive:!1},CLASSDEFID:{rules:[25],inclusive:!1},CLASSDEF:{rules:[23,24],inclusive:!1},acc_descr_multiline:{rules:[20,21],inclusive:!1},acc_descr:{rules:[18],inclusive:!1},acc_title:{rules:[16],inclusive:!1},SCALE:{rules:[13,14,33,34],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[48],inclusive:!1},STATE_STRING:{rules:[49,50],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[9,10,36,37,38,39,40,41,46,47,51,52,53],inclusive:!1},ID:{rules:[9,10],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,10,11,12,15,17,19,22,26,29,32,35,53,57,68,69,70,71,72,73,74,76,77,78],inclusive:!0}}};return j}();vt.lexer=de;function pt(){this.yy={}}return e(pt,"Parser"),pt.prototype=vt,vt.Parser=pt,new pt}();wt.parser=wt;var Uo=wt,ye="TB",Zt="TB",Mt="dir",kt="state",$t="relation",ge="classDef",be="style",Te="applyClass",rt="default",te="divider",ee="fill:none",se="fill: #333",ie="c",re="text",ae="normal",Ot="rect",Nt="rectWithTitle",_e="stateStart",Ee="stateEnd",Ut="divider",jt="roundedWithTitle",ke="note",me="noteGroup",at="statediagram",De="state",ve=`${at}-${De}`,ne="transition",Ce="note",xe="note-edge",Ae=`${ne} ${xe}`,Le=`${at}-${Ce}`,Ie="cluster",Re=`${at}-${Ie}`,Oe="cluster-alt",Ne=`${at}-${Oe}`,le="parent",oe="note",we="state",Gt="----",$e=`${Gt}${oe}`,Ht=`${Gt}${le}`,ce=e((t,s=Zt)=>{if(!t.doc)return s;let u=s;for(let a of t.doc)if(a.stmt==="dir")u=a.value;return u},"getDir"),Pe=e(function(t,s){return s.db.getClasses()},"getClasses"),Be=e(async function(t,s,u,a){n.info("REF0:"),n.info("Drawing state diagram (v2)",s);let{securityLevel:p,state:r,layout:y}=o();a.db.extract(a.db.getRootDocV2());let E=a.db.getData(),c=Et(s,p);E.type=a.type,E.layoutAlgorithm=y,E.nodeSpacing=r?.nodeSpacing||50,E.rankSpacing=r?.rankSpacing||50,E.markers=["barb"],E.diagramId=s,await Ct(E,c);let m=8;T.insertTitle(c,"statediagramTitleText",r?.titleTopMargin??25,a.db.getDiagramTitle()),_t(c,m,at,r?.useMaxWidth??!0)},"draw"),rm={getClasses:Pe,draw:Be,getDir:ce},mt=new Map,H=0;function Dt(t="",s=0,u="",a=Gt){let p=u!==null&&u.length>0?`${a}${u}`:"";return`${we}-${t}${p}-${s}`}e(Dt,"stateDomId");var Ge=e((t,s,u,a,p,r,y,E)=>{n.trace("items",s),s.forEach((c)=>{switch(c.stmt){case kt:it(t,c,u,a,p,r,y,E);break;case rt:it(t,c,u,a,p,r,y,E);break;case $t:{it(t,c.state1,u,a,p,r,y,E),it(t,c.state2,u,a,p,r,y,E);let m={id:"edge"+H,start:c.state1.id,end:c.state2.id,arrowhead:"normal",arrowTypeEnd:"arrow_barb",style:ee,labelStyle:"",label:g.sanitizeText(c.description,o()),arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,classes:ne,look:y};p.push(m),H++}break}})},"setupDoc"),zt=e((t,s=Zt)=>{let u=s;if(t.doc){for(let a of t.doc)if(a.stmt==="dir")u=a.value}return u},"getDir");function st(t,s,u){if(!s.id||s.id==="</join></fork>"||s.id==="</choice>")return;if(s.cssClasses){if(!Array.isArray(s.cssCompiledStyles))s.cssCompiledStyles=[];s.cssClasses.split(" ").forEach((p)=>{if(u.get(p)){let r=u.get(p);s.cssCompiledStyles=[...s.cssCompiledStyles,...r.styles]}})}let a=t.find((p)=>p.id===s.id);if(a)Object.assign(a,s);else t.push(s)}e(st,"insertOrUpdateNode");function he(t){return t?.classes?.join(" ")??""}e(he,"getClassesFromDbInfo");function ue(t){return t?.styles??[]}e(ue,"getStylesFromDbInfo");var it=e((t,s,u,a,p,r,y,E)=>{let c=s.id,m=u.get(c),x=he(m),F=ue(m);if(n.info("dataFetcher parsedItem",s,m,F),c!=="root"){let B=Ot;if(s.start===!0)B=_e;else if(s.start===!1)B=Ee;if(s.type!==rt)B=s.type;if(!mt.get(c))mt.set(c,{id:c,shape:B,description:g.sanitizeText(c,o()),cssClasses:`${x} ${ve}`,cssStyles:F});let S=mt.get(c);if(s.description){if(Array.isArray(S.description))S.shape=Nt,S.description.push(s.description);else if(S.description?.length>0)if(S.shape=Nt,S.description===c)S.description=[s.description];else S.description=[S.description,s.description];else S.shape=Ot,S.description=s.description;S.description=g.sanitizeTextOrArray(S.description,o())}if(S.description?.length===1&&S.shape===Nt)if(S.type==="group")S.shape=jt;else S.shape=Ot;if(!S.type&&s.doc)n.info("Setting cluster for XCX",c,zt(s)),S.type="group",S.isGroup=!0,S.dir=zt(s),S.shape=s.type===te?Ut:jt,S.cssClasses=`${S.cssClasses} ${Re} ${r?Ne:""}`;let w={labelStyle:"",shape:S.shape,label:S.description,cssClasses:S.cssClasses,cssCompiledStyles:[],cssStyles:S.cssStyles,id:c,dir:S.dir,domId:Dt(c,H),type:S.type,isGroup:S.type==="group",padding:8,rx:10,ry:10,look:y};if(w.shape===Ut)w.label="";if(t&&t.id!=="root")n.trace("Setting node ",c," to be child of its parent ",t.id),w.parentId=t.id;if(w.centerLabel=!0,s.note){let G={labelStyle:"",shape:ke,label:s.note.text,cssClasses:Le,cssStyles:[],cssCompilesStyles:[],id:c+$e+"-"+H,domId:Dt(c,H,oe),type:S.type,isGroup:S.type==="group",padding:o().flowchart.padding,look:y,position:s.note.position},z=c+Ht,W={labelStyle:"",shape:me,label:s.note.text,cssClasses:S.cssClasses,cssStyles:[],id:c+Ht,domId:Dt(c,H,le),type:"group",isGroup:!0,padding:16,look:y,position:s.note.position};H++,W.id=z,G.parentId=z,st(a,W,E),st(a,G,E),st(a,w,E);let V=c,U=G.id;if(s.note.position==="left of")V=G.id,U=c;p.push({id:V+"-"+U,start:V,end:U,arrowhead:"none",arrowTypeEnd:"",style:ee,labelStyle:"",classes:Ae,arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,look:y})}else st(a,w,E)}if(s.doc)n.trace("Adding nodes children "),Ge(s,s.doc,u,a,p,!r,y,E)},"dataFetcher"),Ye=e(()=>{mt.clear(),H=0},"reset"),Pt="[*]",Wt="start",Xt=Pt,Kt="end",Jt="color",qt="fill",Fe="bgFill",Ve=",";function Bt(){return new Map}e(Bt,"newClassesList");var Qt=e(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),Tt=e((t)=>JSON.parse(JSON.stringify(t)),"clone"),Rr=class{static{e(this,"StateDB")}constructor(t){this.clear(),this.version=t,this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this)}version;nodes=[];edges=[];rootDoc=[];classes=Bt();documents={root:Qt()};currentDocument=this.documents.root;startEndCount=0;dividerCnt=0;static relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3};setRootDoc(t){if(n.info("Setting root doc",t),this.rootDoc=t,this.version===1)this.extract(t);else this.extract(this.getRootDocV2())}getRootDoc(){return this.rootDoc}docTranslator(t,s,u){if(s.stmt===$t)this.docTranslator(t,s.state1,!0),this.docTranslator(t,s.state2,!1);else{if(s.stmt===kt)if(s.id==="[*]")s.id=u?t.id+"_start":t.id+"_end",s.start=u;else s.id=s.id.trim();if(s.doc){let a=[],p=[],r;for(r=0;r<s.doc.length;r++)if(s.doc[r].type===te){let y=Tt(s.doc[r]);y.doc=Tt(p),a.push(y),p=[]}else p.push(s.doc[r]);if(a.length>0&&p.length>0){let y={stmt:kt,id:nf(),type:"divider",doc:Tt(p)};a.push(Tt(y)),s.doc=a}s.doc.forEach((y)=>this.docTranslator(s,y,!0))}}}getRootDocV2(){return this.docTranslator({id:"root"},{id:"root",doc:this.rootDoc},!0),{id:"root",doc:this.rootDoc}}extract(t){let s;if(t.doc)s=t.doc;else s=t;n.info(s),this.clear(!0),n.info("Extract initial document:",s),s.forEach((r)=>{switch(n.warn("Statement",r.stmt),r.stmt){case kt:this.addState(r.id.trim(),r.type,r.doc,r.description,r.note,r.classes,r.styles,r.textStyles);break;case $t:this.addRelation(r.state1,r.state2,r.description);break;case ge:this.addStyleClass(r.id.trim(),r.classes);break;case be:{let y=r.id.trim().split(","),E=r.styleClass.split(",");y.forEach((c)=>{let m=this.getState(c);if(m===void 0){let x=c.trim();this.addState(x),m=this.getState(x)}m.styles=E.map((x)=>x.replace(/;/g,"")?.trim())})}break;case Te:this.setCssClass(r.id.trim(),r.styleClass);break}});let u=this.getStates(),p=o().look;Ye(),it(void 0,this.getRootDocV2(),u,this.nodes,this.edges,!0,p,this.classes),this.nodes.forEach((r)=>{if(Array.isArray(r.label)){if(r.description=r.label.slice(1),r.isGroup&&r.description.length>0)throw Error("Group nodes can only have label. Remove the additional description for node ["+r.id+"]");r.label=r.label[0]}})}addState(t,s=rt,u=null,a=null,p=null,r=null,y=null,E=null){let c=t?.trim();if(!this.currentDocument.states.has(c))n.info("Adding state ",c,a),this.currentDocument.states.set(c,{id:c,descriptions:[],type:s,doc:u,note:p,classes:[],styles:[],textStyles:[]});else{if(!this.currentDocument.states.get(c).doc)this.currentDocument.states.get(c).doc=u;if(!this.currentDocument.states.get(c).type)this.currentDocument.states.get(c).type=s}if(a){if(n.info("Setting state description",c,a),typeof a==="string")this.addDescription(c,a.trim());if(typeof a==="object")a.forEach((m)=>this.addDescription(c,m.trim()))}if(p){let m=this.currentDocument.states.get(c);m.note=p,m.note.text=g.sanitizeText(m.note.text,o())}if(r)n.info("Setting state classes",c,r),(typeof r==="string"?[r]:r).forEach((x)=>this.setCssClass(c,x.trim()));if(y)n.info("Setting state styles",c,y),(typeof y==="string"?[y]:y).forEach((x)=>this.setStyle(c,x.trim()));if(E)n.info("Setting state styles",c,y),(typeof E==="string"?[E]:E).forEach((x)=>this.setTextStyle(c,x.trim()))}clear(t){if(this.nodes=[],this.edges=[],this.documents={root:Qt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=Bt(),!t)C()}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){n.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}startIdIfNeeded(t=""){let s=t;if(t===Pt)this.startEndCount++,s=`${Wt}${this.startEndCount}`;return s}startTypeIfNeeded(t="",s=rt){return t===Pt?Wt:s}endIdIfNeeded(t=""){let s=t;if(t===Xt)this.startEndCount++,s=`${Kt}${this.startEndCount}`;return s}endTypeIfNeeded(t="",s=rt){return t===Xt?Kt:s}addRelationObjs(t,s,u){let a=this.startIdIfNeeded(t.id.trim()),p=this.startTypeIfNeeded(t.id.trim(),t.type),r=this.startIdIfNeeded(s.id.trim()),y=this.startTypeIfNeeded(s.id.trim(),s.type);this.addState(a,p,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(r,y,s.doc,s.description,s.note,s.classes,s.styles,s.textStyles),this.currentDocument.relations.push({id1:a,id2:r,relationTitle:g.sanitizeText(u,o())})}addRelation(t,s,u){if(typeof t==="object")this.addRelationObjs(t,s,u);else{let a=this.startIdIfNeeded(t.trim()),p=this.startTypeIfNeeded(t),r=this.endIdIfNeeded(s.trim()),y=this.endTypeIfNeeded(s);this.addState(a,p),this.addState(r,y),this.currentDocument.relations.push({id1:a,id2:r,title:g.sanitizeText(u,o())})}}addDescription(t,s){let u=this.currentDocument.states.get(t),a=s.startsWith(":")?s.replace(":","").trim():s;u.descriptions.push(g.sanitizeText(a,o()))}cleanupLabel(t){if(t.substring(0,1)===":")return t.substr(2).trim();else return t.trim()}getDividerId(){return this.dividerCnt++,"divider-id-"+this.dividerCnt}addStyleClass(t,s=""){if(!this.classes.has(t))this.classes.set(t,{id:t,styles:[],textStyles:[]});let u=this.classes.get(t);if(s!==void 0&&s!==null)s.split(Ve).forEach((a)=>{let p=a.replace(/([^;]*);/,"$1").trim();if(RegExp(Jt).exec(a)){let y=p.replace(qt,Fe).replace(Jt,qt);u.textStyles.push(y)}u.styles.push(p)})}getClasses(){return this.classes}setCssClass(t,s){t.split(",").forEach((u)=>{let a=this.getState(u);if(a===void 0){let p=u.trim();this.addState(p),a=this.getState(p)}a.classes.push(s)})}setStyle(t,s){let u=this.getState(t);if(u!==void 0)u.styles.push(s)}setTextStyle(t,s){let u=this.getState(t);if(u!==void 0)u.textStyles.push(s)}getDirectionStatement(){return this.rootDoc.find((t)=>t.stmt===Mt)}getDirection(){return this.getDirectionStatement()?.value??ye}setDirection(t){let s=this.getDirectionStatement();if(s)s.value=t;else this.rootDoc.unshift({stmt:Mt,value:t})}trimColon(t){return t&&t[0]===":"?t.substr(1).trim():t.trim()}getData(){let t=o();return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:ce(this.getRootDocV2())}}getConfig(){return o().state}getAccTitle=D;setAccTitle=I;getAccDescription=O;setAccDescription=N;setDiagramTitle=P;getDiagramTitle=M},Me=e((t)=>`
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
`,"getStyles"),Ho=Me;
export{Uo,rm,Rr,Ho};
