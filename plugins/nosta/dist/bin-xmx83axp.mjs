import{h,Yr}from"./bin-w9kbt57x.mjs";import{Qn,ei}from"./bin-gz4pqgwm.mjs";import{Z}from"./bin-wf4kwkt4.mjs";function Wi(){return Qn(process.env.NOSTA_BACKEND_URL??Yr)}function Gi(t=process.cwd(),r){let e=r!==void 0?r:Z(t);if(!e)return ei();let o=Wi();if(o!==e.backend)throw new h("Expected registered approval service");return ei({...process.env,NOSTA_BACKEND_URL:o})}
export{Wi,Gi};
