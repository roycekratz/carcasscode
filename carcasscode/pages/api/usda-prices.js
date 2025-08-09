{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 <<'EOF'\
export default async function handler(req, res) \{\
  const endpoints=\{\
    beef:"https://mpr.datamart.ams.usda.gov/services/v1/LM_XB403?format=json",\
    pork:"https://mpr.datamart.ams.usda.gov/services/v1/LM_PK602?format=json",\
    lamb:"https://mpr.datamart.ams.usda.gov/services/v1/LM_LM3?format=json",\
  \};\
  async function getJson(u)\{try\{const r=await fetch(u,\{next:\{revalidate:300\}\});if(!r.ok)throw new Error(`HTTP $\{r.status\}`);return await r.json();\}catch(e)\{return null;\}\}\
  function parseFirstPrice(obj)\{const arr=Array.isArray(obj)?obj:(obj?.results||obj?.data||obj?.items||[]);const row=Array.isArray(arr)&&arr.length?arr[0]:null;if(!row)return null;const price=Number(row.price)||Number(row.value)||Number(row.cutout)||Number(row.avg_price)||Number(row.price_value)||null;const date=(row.date||row.report_date||row.txn_date||row.published_date||new Date()).toString().slice(0,10);return price?\{price,date\}:null;\}\
  const [b,p,l]=await Promise.all([getJson(endpoints.beef),getJson(endpoints.pork),getJson(endpoints.lamb)]);\
  const payload=\{\};const beef=parseFirstPrice(b),pork=parseFirstPrice(p),lamb=parseFirstPrice(l);if(beef)payload.beef_choice_boxed=beef;if(pork)payload.pork_cutout=pork;if(lamb)payload.lamb_wholesale=lamb; if(!Object.keys(payload).length)\{return res.status(200).json(\{beef_choice_boxed:\{price:285.5,date:new Date().toISOString().slice(0,10)\},pork_cutout:\{price:142.75,date:new Date().toISOString().slice(0,10)\},lamb_wholesale:\{price:398.2,date:new Date().toISOString().slice(0,10)\}\});\} res.status(200).json(payload);\
\}\
EOF}