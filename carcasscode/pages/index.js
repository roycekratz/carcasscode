{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 <<'EOF'\
import \{ useEffect, useState \} from 'react';\
export default function Home()\{\
  const [usdaData,setUsdaData]=useState(null);\
  const [processors,setProcessors]=useState([]);\
  const [form,setForm]=useState(\{name:'',location:'',zip:'',cuts:'',contact:''\});\
  useEffect(()=>\{ fetch('/api/usda-prices').then(r=>r.json()).then(setUsdaData).catch(console.error); \},[]);\
  const add=(e)=>\{e.preventDefault();setProcessors([...processors,form]);setForm(\{name:'',location:'',zip:'',cuts:'',contact:''\});\};\
  return (\
    <main style=\{\{padding:'2rem',fontFamily:'sans-serif'\}\}>\
      <h1>The Carcass Code</h1>\
      <section>\
        <h2>\uc0\u55357 \u56520  Market Prices</h2>\
        \{!usdaData? <p>Loading\'85</p> : (\
          <ul>\{Object.entries(usdaData).map(([k,v])=> (\
            <li key=\{k\}><strong>\{k\}:</strong> $\{Number(v.price).toFixed(2)\} <em>(\{v.date\})</em></li>\
          ))\}</ul>\
        )\}\
      </section>\
      <section style=\{\{marginTop:'2rem'\}\}>\
        <h2>\uc0\u55358 \u56681  Processor Directory</h2>\
        <form onSubmit=\{add\} style=\{\{display:'grid',gap:'0.5rem',maxWidth:500\}\}>\
          \{['name','location','zip','cuts','contact'].map(f=>(\
            <input key=\{f\} name=\{f\} value=\{form[f]\} onChange=\{e=>setForm(\{...form,[f]:e.target.value\})\} placeholder=\{f\} required />\
          ))\}\
          <button type="submit">Add Processor</button>\
        </form>\
        <ul style=\{\{listStyle:'none',padding:0,marginTop:'1rem'\}\}>\
          \{processors.map((p,i)=>(\
            <li key=\{i\} style=\{\{border:'1px solid #ccc',padding:'0.75rem',marginBottom:'0.5rem'\}\}>\
              <strong>\{p.name\}</strong> \'97 \{p.location\} (\{p.zip\}) \'95 Cuts: \{p.cuts\} \'95 Contact: \{p.contact\}\
            </li>\
          ))\}\
        </ul>\
      </section>\
    </main>\
  );\
\}\
EOF}