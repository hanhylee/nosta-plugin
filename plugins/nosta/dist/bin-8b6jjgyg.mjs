import{e,n,h,A,R,I,L,D,O,N,s,dd,S,wt}from"./bin-m3g0zbh7.mjs";import{vt,bt}from"./bin-kasa1ka7.mjs";var Nt=function(){var t=e(function(j,u,f,o){for(f=f||{},o=j.length;o--;f[j[o]]=u);return f},"o"),i=[1,2],d=[1,3],l=[1,4],y=[2,4],a=[1,9],b=[1,11],E=[1,16],c=[1,17],m=[1,18],C=[1,19],V=[1,32],G=[1,20],g=[1,21],B=[1,22],Y=[1,23],z=[1,24],W=[1,26],M=[1,27],U=[1,28],nt=[1,29],lt=[1,30],ot=[1,31],ct=[1,34],ht=[1,35],ut=[1,36],dt=[1,37],Z=[1,33],T=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],ft=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],Yt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],Dt={trace:e(function(){},"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,classDef:38,CLASSDEF_ID:39,CLASSDEF_STYLEOPTS:40,DEFAULT:41,style:42,STYLE_IDS:43,STYLEDEF_STYLEOPTS:44,class:45,CLASSENTITY_IDS:46,STYLECLASS:47,direction_tb:48,direction_bt:49,direction_rl:50,direction_lr:51,eol:52,";":53,EDGE_STATE:54,STYLE_SEPARATOR:55,left_of:56,right_of:57,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"classDef",39:"CLASSDEF_ID",40:"CLASSDEF_STYLEOPTS",41:"DEFAULT",42:"style",43:"STYLE_IDS",44:"STYLEDEF_STYLEOPTS",45:"class",46:"CLASSENTITY_IDS",47:"STYLECLASS",48:"direction_tb",49:"direction_bt",50:"direction_rl",51:"direction_lr",53:";",54:"EDGE_STATE",55:"STYLE_SEPARATOR",56:"left_of",57:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[52,1],[52,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:e(function(u,f,o,_,k,r,tt){var p=r.length-1;switch(k){case 3:return _.setRootDoc(r[p]),r[p];break;case 4:this.$=[];break;case 5:if(r[p]!="nl")r[p-1].push(r[p]),this.$=r[p-1];break;case 6:case 7:this.$=r[p];break;case 8:this.$="nl";break;case 12:this.$=r[p];break;case 13:let St=r[p-1];St.description=_.trimColon(r[p]),this.$=St;break;case 14:this.$={stmt:"relation",state1:r[p-2],state2:r[p]};break;case 15:let yt=_.trimColon(r[p]);this.$={stmt:"relation",state1:r[p-3],state2:r[p-1],description:yt};break;case 19:this.$={stmt:"state",id:r[p-3],type:"default",description:"",doc:r[p-1]};break;case 20:var X=r[p],q=r[p-2].trim();if(r[p].match(":")){var et=r[p].split(":");X=et[0],q=[q,et[1]]}this.$={stmt:"state",id:X,type:"default",description:q};break;case 21:this.$={stmt:"state",id:r[p-3],type:"default",description:r[p-5],doc:r[p-1]};break;case 22:this.$={stmt:"state",id:r[p],type:"fork"};break;case 23:this.$={stmt:"state",id:r[p],type:"join"};break;case 24:this.$={stmt:"state",id:r[p],type:"choice"};break;case 25:this.$={stmt:"state",id:_.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:r[p-1].trim(),note:{position:r[p-2].trim(),text:r[p].trim()}};break;case 29:this.$=r[p].trim(),_.setAccTitle(this.$);break;case 30:case 31:this.$=r[p].trim(),_.setAccDescription(this.$);break;case 32:case 33:this.$={stmt:"classDef",id:r[p-1].trim(),classes:r[p].trim()};break;case 34:this.$={stmt:"style",id:r[p-1].trim(),styleClass:r[p].trim()};break;case 35:this.$={stmt:"applyClass",id:r[p-1].trim(),styleClass:r[p].trim()};break;case 36:_.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 37:_.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 38:_.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 39:_.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 42:case 43:this.$={stmt:"state",id:r[p].trim(),type:"default",description:""};break;case 44:this.$={stmt:"state",id:r[p-2].trim(),classes:[r[p].trim()],type:"default",description:""};break;case 45:this.$={stmt:"state",id:r[p-2].trim(),classes:[r[p].trim()],type:"default",description:""};break}},"anonymous"),table:[{3:1,4:i,5:d,6:l},{1:[3]},{3:5,4:i,5:d,6:l},{3:6,4:i,5:d,6:l},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,42,45,48,49,50,51,54],y,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:a,5:b,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,22:C,24:V,25:G,26:g,27:B,28:Y,29:z,32:25,33:W,35:M,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(T,[2,5]),{9:38,10:12,11:13,12:14,13:15,16:E,17:c,19:m,22:C,24:V,25:G,26:g,27:B,28:Y,29:z,32:25,33:W,35:M,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(T,[2,7]),t(T,[2,8]),t(T,[2,9]),t(T,[2,10]),t(T,[2,11]),t(T,[2,12],{14:[1,39],15:[1,40]}),t(T,[2,16]),{18:[1,41]},t(T,[2,18],{20:[1,42]}),{23:[1,43]},t(T,[2,22]),t(T,[2,23]),t(T,[2,24]),t(T,[2,25]),{30:44,31:[1,45],56:[1,46],57:[1,47]},t(T,[2,28]),{34:[1,48]},{36:[1,49]},t(T,[2,31]),{39:[1,50],41:[1,51]},{43:[1,52]},{46:[1,53]},t(ft,[2,42],{55:[1,54]}),t(ft,[2,43],{55:[1,55]}),t(T,[2,36]),t(T,[2,37]),t(T,[2,38]),t(T,[2,39]),t(T,[2,6]),t(T,[2,13]),{13:56,24:V,54:Z},t(T,[2,17]),t(Yt,y,{7:57}),{24:[1,58]},{24:[1,59]},{23:[1,60]},{24:[2,46]},{24:[2,47]},t(T,[2,29]),t(T,[2,30]),{40:[1,61]},{40:[1,62]},{44:[1,63]},{47:[1,64]},{24:[1,65]},{24:[1,66]},t(T,[2,14],{14:[1,67]}),{4:a,5:b,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,21:[1,68],22:C,24:V,25:G,26:g,27:B,28:Y,29:z,32:25,33:W,35:M,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(T,[2,20],{20:[1,69]}),{31:[1,70]},{24:[1,71]},t(T,[2,32]),t(T,[2,33]),t(T,[2,34]),t(T,[2,35]),t(ft,[2,44]),t(ft,[2,45]),t(T,[2,15]),t(T,[2,19]),t(Yt,y,{7:72}),t(T,[2,26]),t(T,[2,27]),{4:a,5:b,8:8,9:10,10:12,11:13,12:14,13:15,16:E,17:c,19:m,21:[1,73],22:C,24:V,25:G,26:g,27:B,28:Y,29:z,32:25,33:W,35:M,37:U,38:nt,42:lt,45:ot,48:ct,49:ht,50:ut,51:dt,54:Z},t(T,[2,21])],defaultActions:{5:[2,1],6:[2,2],46:[2,46],47:[2,47]},parseError:e(function(u,f){if(f.recoverable)this.trace(u);else{var o=Error(u);throw o.hash=f,o}},"parseError"),parse:e(function(u){var f=this,o=[0],_=[],k=[null],r=[],tt=this.table,p="",X=0,q=0,et=0,St=2,yt=1,fe=r.slice.call(arguments,1),v=Object.create(this.lexer),K={yy:{}};for(var Ct in this.yy)if(Object.prototype.hasOwnProperty.call(this.yy,Ct))K.yy[Ct]=this.yy[Ct];if(v.setInput(u,K.yy),K.yy.lexer=v,K.yy.parser=this,typeof v.yylloc>"u")v.yylloc={};var xt=v.yylloc;r.push(xt);var pe=v.options&&v.options.ranges;if(typeof K.yy.parseError==="function")this.parseError=K.yy.parseError;else this.parseError=Object.getPrototypeOf(this).parseError;function Se(P){o.length=o.length-2*P,k.length=k.length-P,r.length=r.length-P}e(Se,"popStack");function Ft(){var P=_.pop()||v.lex()||yt;if(typeof P!=="number"){if(P instanceof Array)_=P,P=_.pop();P=f.symbols_[P]||P}return P}e(Ft,"lex");var x,At,J,w,Ue,Lt,Q={},gt,F,Vt,Tt;while(!0){if(J=o[o.length-1],this.defaultActions[J])w=this.defaultActions[J];else{if(x===null||typeof x>"u")x=Ft();w=tt[J]&&tt[J][x]}if(typeof w>"u"||!w.length||!w[0]){var It="";Tt=[];for(gt in tt[J])if(this.terminals_[gt]&&gt>St)Tt.push("'"+this.terminals_[gt]+"'");if(v.showPosition)It="Parse error on line "+(X+1)+`:
`+v.showPosition()+`
Expecting `+Tt.join(", ")+", got '"+(this.terminals_[x]||x)+"'";else It="Parse error on line "+(X+1)+": Unexpected "+(x==yt?"end of input":"'"+(this.terminals_[x]||x)+"'");this.parseError(It,{text:v.match,token:this.terminals_[x]||x,line:v.yylineno,loc:xt,expected:Tt})}if(w[0]instanceof Array&&w.length>1)throw Error("Parse Error: multiple actions possible at state: "+J+", token: "+x);switch(w[0]){case 1:if(o.push(x),k.push(v.yytext),r.push(v.yylloc),o.push(w[1]),x=null,!At){if(q=v.yyleng,p=v.yytext,X=v.yylineno,xt=v.yylloc,et>0)et--}else x=At,At=null;break;case 2:if(F=this.productions_[w[1]][1],Q.$=k[k.length-F],Q._$={first_line:r[r.length-(F||1)].first_line,last_line:r[r.length-1].last_line,first_column:r[r.length-(F||1)].first_column,last_column:r[r.length-1].last_column},pe)Q._$.range=[r[r.length-(F||1)].range[0],r[r.length-1].range[1]];if(Lt=this.performAction.apply(Q,[p,q,X,K.yy,w[1],k,r].concat(fe)),typeof Lt<"u")return Lt;if(F)o=o.slice(0,-1*F*2),k=k.slice(0,-1*F),r=r.slice(0,-1*F);o.push(this.productions_[w[1]][0]),k.push(Q.$),r.push(Q._$),Vt=tt[o[o.length-2]][o[o.length-1]],o.push(Vt);break;case 3:return!0}}return!0},"parse")},de=function(){var j={EOF:1,parseError:e(function(f,o){if(this.yy.parser)this.yy.parser.parseError(f,o);else throw Error(f)},"parseError"),setInput:e(function(u,f){if(this.yy=f||this.yy||{},this._input=u,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges)this.yylloc.range=[0,0];return this.offset=0,this},"setInput"),input:e(function(){var u=this._input[0];this.yytext+=u,this.yyleng++,this.offset++,this.match+=u,this.matched+=u;var f=u.match(/(?:\r\n?|\n).*/g);if(f)this.yylineno++,this.yylloc.last_line++;else this.yylloc.last_column++;if(this.options.ranges)this.yylloc.range[1]++;return this._input=this._input.slice(1),u},"input"),unput:e(function(u){var f=u.length,o=u.split(/(?:\r\n?|\n)/g);this._input=u+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-f),this.offset-=f;var _=this.match.split(/(?:\r\n?|\n)/g);if(this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),o.length-1)this.yylineno-=o.length-1;var k=this.yylloc.range;if(this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:o?(o.length===_.length?this.yylloc.first_column:0)+_[_.length-o.length].length-o[0].length:this.yylloc.first_column-f},this.options.ranges)this.yylloc.range=[k[0],k[0]+this.yyleng-f];return this.yyleng=this.yytext.length,this},"unput"),more:e(function(){return this._more=!0,this},"more"),reject:e(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:e(function(u){this.unput(this.match.slice(u))},"less"),pastInput:e(function(){var u=this.matched.substr(0,this.matched.length-this.match.length);return(u.length>20?"...":"")+u.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:e(function(){var u=this.match;if(u.length<20)u+=this._input.substr(0,20-u.length);return(u.substr(0,20)+(u.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:e(function(){var u=this.pastInput(),f=Array(u.length+1).join("-");return u+this.upcomingInput()+`
`+f+"^"},"showPosition"),test_match:e(function(u,f){var o,_,k;if(this.options.backtrack_lexer){if(k={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges)k.yylloc.range=this.yylloc.range.slice(0)}if(_=u[0].match(/(?:\r\n?|\n).*/g),_)this.yylineno+=_.length;if(this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:_?_[_.length-1].length-_[_.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+u[0].length},this.yytext+=u[0],this.match+=u[0],this.matches=u,this.yyleng=this.yytext.length,this.options.ranges)this.yylloc.range=[this.offset,this.offset+=this.yyleng];if(this._more=!1,this._backtrack=!1,this._input=this._input.slice(u[0].length),this.matched+=u[0],o=this.performAction.call(this,this.yy,this,f,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input)this.done=!1;if(o)return o;else if(this._backtrack){for(var r in k)this[r]=k[r];return!1}return!1},"test_match"),next:e(function(){if(this.done)return this.EOF;if(!this._input)this.done=!0;var u,f,o,_;if(!this._more)this.yytext="",this.match="";var k=this._currentRules();for(var r=0;r<k.length;r++)if(o=this._input.match(this.rules[k[r]]),o&&(!f||o[0].length>f[0].length)){if(f=o,_=r,this.options.backtrack_lexer)if(u=this.test_match(o,k[r]),u!==!1)return u;else if(this._backtrack){f=!1;continue}else return!1;else if(!this.options.flex)break}if(f){if(u=this.test_match(f,k[_]),u!==!1)return u;return!1}if(this._input==="")return this.EOF;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:e(function(){var f=this.next();if(f)return f;else return this.lex()},"lex"),begin:e(function(f){this.conditionStack.push(f)},"begin"),popState:e(function(){var f=this.conditionStack.length-1;if(f>0)return this.conditionStack.pop();else return this.conditionStack[0]},"popState"),_currentRules:e(function(){if(this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1])return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules;else return this.conditions.INITIAL.rules},"_currentRules"),topState:e(function(f){if(f=this.conditionStack.length-1-Math.abs(f||0),f>=0)return this.conditionStack[f];else return"INITIAL"},"topState"),pushState:e(function(f){this.begin(f)},"pushState"),stateStackSize:e(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:e(function(f,o,_,k){var r=k;switch(_){case 0:return 41;case 1:return 48;case 2:return 49;case 3:return 50;case 4:return 51;case 5:break;case 6:break;case 7:return 5;case 8:break;case 9:break;case 10:break;case 11:break;case 12:return this.pushState("SCALE"),17;break;case 13:return 18;case 14:this.popState();break;case 15:return this.begin("acc_title"),33;break;case 16:return this.popState(),"acc_title_value";break;case 17:return this.begin("acc_descr"),35;break;case 18:return this.popState(),"acc_descr_value";break;case 19:this.begin("acc_descr_multiline");break;case 20:this.popState();break;case 21:return"acc_descr_multiline_value";case 22:return this.pushState("CLASSDEF"),38;break;case 23:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";break;case 24:return this.popState(),this.pushState("CLASSDEFID"),39;break;case 25:return this.popState(),40;break;case 26:return this.pushState("CLASS"),45;break;case 27:return this.popState(),this.pushState("CLASS_STYLE"),46;break;case 28:return this.popState(),47;break;case 29:return this.pushState("STYLE"),42;break;case 30:return this.popState(),this.pushState("STYLEDEF_STYLES"),43;break;case 31:return this.popState(),44;break;case 32:return this.pushState("SCALE"),17;break;case 33:return 18;case 34:this.popState();break;case 35:this.pushState("STATE");break;case 36:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 37:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 38:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 39:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),25;break;case 40:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),26;break;case 41:return this.popState(),o.yytext=o.yytext.slice(0,-10).trim(),27;break;case 42:return 48;case 43:return 49;case 44:return 50;case 45:return 51;case 46:this.pushState("STATE_STRING");break;case 47:return this.pushState("STATE_ID"),"AS";break;case 48:return this.popState(),"ID";break;case 49:this.popState();break;case 50:return"STATE_DESCR";case 51:return 19;case 52:this.popState();break;case 53:return this.popState(),this.pushState("struct"),20;break;case 54:break;case 55:return this.popState(),21;break;case 56:break;case 57:return this.begin("NOTE"),29;break;case 58:return this.popState(),this.pushState("NOTE_ID"),56;break;case 59:return this.popState(),this.pushState("NOTE_ID"),57;break;case 60:this.popState(),this.pushState("FLOATING_NOTE");break;case 61:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";break;case 62:break;case 63:return"NOTE_TEXT";case 64:return this.popState(),"ID";break;case 65:return this.popState(),this.pushState("NOTE_TEXT"),24;break;case 66:return this.popState(),o.yytext=o.yytext.substr(2).trim(),31;break;case 67:return this.popState(),o.yytext=o.yytext.slice(0,-8).trim(),31;break;case 68:return 6;case 69:return 6;case 70:return 16;case 71:return 54;case 72:return 24;case 73:return o.yytext=o.yytext.trim(),14;break;case 74:return 15;case 75:return 28;case 76:return 55;case 77:return 5;case 78:return"INVALID"}},"anonymous"),rules:[/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[9,10],inclusive:!1},struct:{rules:[9,10,22,26,29,35,42,43,44,45,54,55,56,57,71,72,73,74,75],inclusive:!1},FLOATING_NOTE_ID:{rules:[64],inclusive:!1},FLOATING_NOTE:{rules:[61,62,63],inclusive:!1},NOTE_TEXT:{rules:[66,67],inclusive:!1},NOTE_ID:{rules:[65],inclusive:!1},NOTE:{rules:[58,59,60],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[31],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[30],inclusive:!1},CLASS_STYLE:{rules:[28],inclusive:!1},CLASS:{rules:[27],inclusive:!1},CLASSDEFID:{rules:[25],inclusive:!1},CLASSDEF:{rules:[23,24],inclusive:!1},acc_descr_multiline:{rules:[20,21],inclusive:!1},acc_descr:{rules:[18],inclusive:!1},acc_title:{rules:[16],inclusive:!1},SCALE:{rules:[13,14,33,34],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[48],inclusive:!1},STATE_STRING:{rules:[49,50],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[9,10,36,37,38,39,40,41,46,47,51,52,53],inclusive:!1},ID:{rules:[9,10],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,10,11,12,15,17,19,22,26,29,32,35,53,57,68,69,70,71,72,73,74,76,77,78],inclusive:!0}}};return j}();Dt.lexer=de;function pt(){this.yy={}}return e(pt,"Parser"),pt.prototype=Dt,Dt.Parser=pt,new pt}();Nt.parser=Nt;var Ss=Nt,ye="TB",Zt="TB",Mt="dir",Et="state",$t="relation",ge="classDef",be="style",Te="applyClass",rt="default",te="divider",ee="fill:none",se="fill: #333",ie="c",re="text",ae="normal",Rt="rect",Ot="rectWithTitle",_e="stateStart",Ee="stateEnd",Ut="divider",jt="roundedWithTitle",ke="note",me="noteGroup",at="statediagram",De="state",ve=`${at}-${De}`,ne="transition",Ce="note",xe="note-edge",Ae=`${ne} ${xe}`,Le=`${at}-${Ce}`,Ie="cluster",Re=`${at}-${Ie}`,Oe="cluster-alt",Ne=`${at}-${Oe}`,le="parent",oe="note",we="state",Gt="----",$e=`${Gt}${oe}`,Ht=`${Gt}${le}`,ce=e((t,i=Zt)=>{if(!t.doc)return i;let d=i;for(let l of t.doc)if(l.stmt==="dir")d=l.value;return d},"getDir"),Pe=e(function(t,i){return i.db.getClasses()},"getClasses"),Be=e(async function(t,i,d,l){n.info("REF0:"),n.info("Drawing state diagram (v2)",i);let{securityLevel:y,state:a,layout:b}=s();l.db.extract(l.db.getRootDocV2());let E=l.db.getData(),c=vt(i,y);E.type=l.type,E.layoutAlgorithm=b,E.nodeSpacing=a?.nodeSpacing||50,E.rankSpacing=a?.rankSpacing||50,E.markers=["barb"],E.diagramId=i,await wt(E,c);let m=8;S.insertTitle(c,"statediagramTitleText",a?.titleTopMargin??25,l.db.getDiagramTitle()),bt(c,m,at,a?.useMaxWidth??!0)},"draw"),bp={getClasses:Pe,draw:Be,getDir:ce},kt=new Map,H=0;function mt(t="",i=0,d="",l=Gt){let y=d!==null&&d.length>0?`${l}${d}`:"";return`${we}-${t}${y}-${i}`}e(mt,"stateDomId");var Ge=e((t,i,d,l,y,a,b,E)=>{n.trace("items",i),i.forEach((c)=>{switch(c.stmt){case Et:it(t,c,d,l,y,a,b,E);break;case rt:it(t,c,d,l,y,a,b,E);break;case $t:{it(t,c.state1,d,l,y,a,b,E),it(t,c.state2,d,l,y,a,b,E);let m={id:"edge"+H,start:c.state1.id,end:c.state2.id,arrowhead:"normal",arrowTypeEnd:"arrow_barb",style:ee,labelStyle:"",label:h.sanitizeText(c.description,s()),arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,classes:ne,look:b};y.push(m),H++}break}})},"setupDoc"),zt=e((t,i=Zt)=>{let d=i;if(t.doc){for(let l of t.doc)if(l.stmt==="dir")d=l.value}return d},"getDir");function st(t,i,d){if(!i.id||i.id==="</join></fork>"||i.id==="</choice>")return;if(i.cssClasses){if(!Array.isArray(i.cssCompiledStyles))i.cssCompiledStyles=[];i.cssClasses.split(" ").forEach((y)=>{if(d.get(y)){let a=d.get(y);i.cssCompiledStyles=[...i.cssCompiledStyles,...a.styles]}})}let l=t.find((y)=>y.id===i.id);if(l)Object.assign(l,i);else t.push(i)}e(st,"insertOrUpdateNode");function he(t){return t?.classes?.join(" ")??""}e(he,"getClassesFromDbInfo");function ue(t){return t?.styles??[]}e(ue,"getStylesFromDbInfo");var it=e((t,i,d,l,y,a,b,E)=>{let c=i.id,m=d.get(c),C=he(m),V=ue(m);if(n.info("dataFetcher parsedItem",i,m,V),c!=="root"){let G=Rt;if(i.start===!0)G=_e;else if(i.start===!1)G=Ee;if(i.type!==rt)G=i.type;if(!kt.get(c))kt.set(c,{id:c,shape:G,description:h.sanitizeText(c,s()),cssClasses:`${C} ${ve}`,cssStyles:V});let g=kt.get(c);if(i.description){if(Array.isArray(g.description))g.shape=Ot,g.description.push(i.description);else if(g.description?.length>0)if(g.shape=Ot,g.description===c)g.description=[i.description];else g.description=[g.description,i.description];else g.shape=Rt,g.description=i.description;g.description=h.sanitizeTextOrArray(g.description,s())}if(g.description?.length===1&&g.shape===Ot)if(g.type==="group")g.shape=jt;else g.shape=Rt;if(!g.type&&i.doc)n.info("Setting cluster for XCX",c,zt(i)),g.type="group",g.isGroup=!0,g.dir=zt(i),g.shape=i.type===te?Ut:jt,g.cssClasses=`${g.cssClasses} ${Re} ${a?Ne:""}`;let B={labelStyle:"",shape:g.shape,label:g.description,cssClasses:g.cssClasses,cssCompiledStyles:[],cssStyles:g.cssStyles,id:c,dir:g.dir,domId:mt(c,H),type:g.type,isGroup:g.type==="group",padding:8,rx:10,ry:10,look:b};if(B.shape===Ut)B.label="";if(t&&t.id!=="root")n.trace("Setting node ",c," to be child of its parent ",t.id),B.parentId=t.id;if(B.centerLabel=!0,i.note){let Y={labelStyle:"",shape:ke,label:i.note.text,cssClasses:Le,cssStyles:[],cssCompilesStyles:[],id:c+$e+"-"+H,domId:mt(c,H,oe),type:g.type,isGroup:g.type==="group",padding:s().flowchart.padding,look:b,position:i.note.position},z=c+Ht,W={labelStyle:"",shape:me,label:i.note.text,cssClasses:g.cssClasses,cssStyles:[],id:c+Ht,domId:mt(c,H,le),type:"group",isGroup:!0,padding:16,look:b,position:i.note.position};H++,W.id=z,Y.parentId=z,st(l,W,E),st(l,Y,E),st(l,B,E);let M=c,U=Y.id;if(i.note.position==="left of")M=Y.id,U=c;y.push({id:M+"-"+U,start:M,end:U,arrowhead:"none",arrowTypeEnd:"",style:ee,labelStyle:"",classes:Ae,arrowheadStyle:se,labelpos:ie,labelType:re,thickness:ae,look:b})}else st(l,B,E)}if(i.doc)n.trace("Adding nodes children "),Ge(i,i.doc,d,l,y,!a,b,E)},"dataFetcher"),Ye=e(()=>{kt.clear(),H=0},"reset"),Pt="[*]",Wt="start",Xt=Pt,Kt="end",Jt="color",qt="fill",Fe="bgFill",Ve=",";function Bt(){return new Map}e(Bt,"newClassesList");var Qt=e(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),_t=e((t)=>JSON.parse(JSON.stringify(t)),"clone"),gr=class{static{e(this,"StateDB")}constructor(t){this.clear(),this.version=t,this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this)}version;nodes=[];edges=[];rootDoc=[];classes=Bt();documents={root:Qt()};currentDocument=this.documents.root;startEndCount=0;dividerCnt=0;static relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3};setRootDoc(t){if(n.info("Setting root doc",t),this.rootDoc=t,this.version===1)this.extract(t);else this.extract(this.getRootDocV2())}getRootDoc(){return this.rootDoc}docTranslator(t,i,d){if(i.stmt===$t)this.docTranslator(t,i.state1,!0),this.docTranslator(t,i.state2,!1);else{if(i.stmt===Et)if(i.id==="[*]")i.id=d?t.id+"_start":t.id+"_end",i.start=d;else i.id=i.id.trim();if(i.doc){let l=[],y=[],a;for(a=0;a<i.doc.length;a++)if(i.doc[a].type===te){let b=_t(i.doc[a]);b.doc=_t(y),l.push(b),y=[]}else y.push(i.doc[a]);if(l.length>0&&y.length>0){let b={stmt:Et,id:dd(),type:"divider",doc:_t(y)};l.push(_t(b)),i.doc=l}i.doc.forEach((b)=>this.docTranslator(i,b,!0))}}}getRootDocV2(){return this.docTranslator({id:"root"},{id:"root",doc:this.rootDoc},!0),{id:"root",doc:this.rootDoc}}extract(t){let i;if(t.doc)i=t.doc;else i=t;n.info(i),this.clear(!0),n.info("Extract initial document:",i),i.forEach((a)=>{switch(n.warn("Statement",a.stmt),a.stmt){case Et:this.addState(a.id.trim(),a.type,a.doc,a.description,a.note,a.classes,a.styles,a.textStyles);break;case $t:this.addRelation(a.state1,a.state2,a.description);break;case ge:this.addStyleClass(a.id.trim(),a.classes);break;case be:{let b=a.id.trim().split(","),E=a.styleClass.split(",");b.forEach((c)=>{let m=this.getState(c);if(m===void 0){let C=c.trim();this.addState(C),m=this.getState(C)}m.styles=E.map((C)=>C.replace(/;/g,"")?.trim())})}break;case Te:this.setCssClass(a.id.trim(),a.styleClass);break}});let d=this.getStates(),y=s().look;Ye(),it(void 0,this.getRootDocV2(),d,this.nodes,this.edges,!0,y,this.classes),this.nodes.forEach((a)=>{if(Array.isArray(a.label)){if(a.description=a.label.slice(1),a.isGroup&&a.description.length>0)throw Error("Group nodes can only have label. Remove the additional description for node ["+a.id+"]");a.label=a.label[0]}})}addState(t,i=rt,d=null,l=null,y=null,a=null,b=null,E=null){let c=t?.trim();if(!this.currentDocument.states.has(c))n.info("Adding state ",c,l),this.currentDocument.states.set(c,{id:c,descriptions:[],type:i,doc:d,note:y,classes:[],styles:[],textStyles:[]});else{if(!this.currentDocument.states.get(c).doc)this.currentDocument.states.get(c).doc=d;if(!this.currentDocument.states.get(c).type)this.currentDocument.states.get(c).type=i}if(l){if(n.info("Setting state description",c,l),typeof l==="string")this.addDescription(c,l.trim());if(typeof l==="object")l.forEach((m)=>this.addDescription(c,m.trim()))}if(y){let m=this.currentDocument.states.get(c);m.note=y,m.note.text=h.sanitizeText(m.note.text,s())}if(a)n.info("Setting state classes",c,a),(typeof a==="string"?[a]:a).forEach((C)=>this.setCssClass(c,C.trim()));if(b)n.info("Setting state styles",c,b),(typeof b==="string"?[b]:b).forEach((C)=>this.setStyle(c,C.trim()));if(E)n.info("Setting state styles",c,b),(typeof E==="string"?[E]:E).forEach((C)=>this.setTextStyle(c,C.trim()))}clear(t){if(this.nodes=[],this.edges=[],this.documents={root:Qt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=Bt(),!t)A()}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){n.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}startIdIfNeeded(t=""){let i=t;if(t===Pt)this.startEndCount++,i=`${Wt}${this.startEndCount}`;return i}startTypeIfNeeded(t="",i=rt){return t===Pt?Wt:i}endIdIfNeeded(t=""){let i=t;if(t===Xt)this.startEndCount++,i=`${Kt}${this.startEndCount}`;return i}endTypeIfNeeded(t="",i=rt){return t===Xt?Kt:i}addRelationObjs(t,i,d){let l=this.startIdIfNeeded(t.id.trim()),y=this.startTypeIfNeeded(t.id.trim(),t.type),a=this.startIdIfNeeded(i.id.trim()),b=this.startTypeIfNeeded(i.id.trim(),i.type);this.addState(l,y,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(a,b,i.doc,i.description,i.note,i.classes,i.styles,i.textStyles),this.currentDocument.relations.push({id1:l,id2:a,relationTitle:h.sanitizeText(d,s())})}addRelation(t,i,d){if(typeof t==="object")this.addRelationObjs(t,i,d);else{let l=this.startIdIfNeeded(t.trim()),y=this.startTypeIfNeeded(t),a=this.endIdIfNeeded(i.trim()),b=this.endTypeIfNeeded(i);this.addState(l,y),this.addState(a,b),this.currentDocument.relations.push({id1:l,id2:a,title:h.sanitizeText(d,s())})}}addDescription(t,i){let d=this.currentDocument.states.get(t),l=i.startsWith(":")?i.replace(":","").trim():i;d.descriptions.push(h.sanitizeText(l,s()))}cleanupLabel(t){if(t.substring(0,1)===":")return t.substr(2).trim();else return t.trim()}getDividerId(){return this.dividerCnt++,"divider-id-"+this.dividerCnt}addStyleClass(t,i=""){if(!this.classes.has(t))this.classes.set(t,{id:t,styles:[],textStyles:[]});let d=this.classes.get(t);if(i!==void 0&&i!==null)i.split(Ve).forEach((l)=>{let y=l.replace(/([^;]*);/,"$1").trim();if(RegExp(Jt).exec(l)){let b=y.replace(qt,Fe).replace(Jt,qt);d.textStyles.push(b)}d.styles.push(y)})}getClasses(){return this.classes}setCssClass(t,i){t.split(",").forEach((d)=>{let l=this.getState(d);if(l===void 0){let y=d.trim();this.addState(y),l=this.getState(y)}l.classes.push(i)})}setStyle(t,i){let d=this.getState(t);if(d!==void 0)d.styles.push(i)}setTextStyle(t,i){let d=this.getState(t);if(d!==void 0)d.textStyles.push(i)}getDirectionStatement(){return this.rootDoc.find((t)=>t.stmt===Mt)}getDirection(){return this.getDirectionStatement()?.value??ye}setDirection(t){let i=this.getDirectionStatement();if(i)i.value=t;else this.rootDoc.unshift({stmt:Mt,value:t})}trimColon(t){return t&&t[0]===":"?t.substr(1).trim():t.trim()}getData(){let t=s();return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:ce(this.getRootDocV2())}}getConfig(){return s().state}getAccTitle=I;setAccTitle=R;getAccDescription=D;setAccDescription=L;setDiagramTitle=O;getDiagramTitle=N},Me=e((t)=>`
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
`,"getStyles"),ks=Me;
export{Ss,bp,gr,ks};
