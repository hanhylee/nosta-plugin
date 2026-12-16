import{ga}from"./bin-3h0136te.mjs";import{ts,pn}from"./bin-zzyhh5qw.mjs";import{Y}from"./bin-2gdqhm4b.mjs";function Zn(){return ts(process.env.NOSTA_BACKEND_URL??ga)}function Jn(o=process.cwd(),r){let e=r!==void 0?r:Y(o);if(!e)return pn();let t=Zn();if(t!==e.backend)throw Error("Expected registered approval service");return pn({...process.env,NOSTA_BACKEND_URL:t})}
export{Zn,Jn};
