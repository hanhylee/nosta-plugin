import{h,Mr}from"./bin-fce55pdb.mjs";import{mi,Sn}from"./bin-08w3dth8.mjs";import{K}from"./bin-7mhfjz0f.mjs";function la(){return mi(process.env.NOSTA_BACKEND_URL??Mr)}function ca(t=process.cwd(),r){let e=r!==void 0?r:K(t);if(!e)return Sn();let o=la();if(o!==e.backend)throw new h("Expected registered approval service");return Sn({...process.env,NOSTA_BACKEND_URL:o})}
export{la,ca};
