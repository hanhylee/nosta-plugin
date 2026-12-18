import{Fa}from"./bin-xgwdbcp0.mjs";import{vo,Cn}from"./bin-qye3eh25.mjs";import{K}from"./bin-tvj3pa12.mjs";function mi(){return vo(process.env.NOSTA_BACKEND_URL??Fa)}function gi(o=process.cwd(),r){let e=r!==void 0?r:K(o);if(!e)return Cn();let t=mi();if(t!==e.backend)throw Error("Expected registered approval service");return Cn({...process.env,NOSTA_BACKEND_URL:t})}
export{mi,gi};
