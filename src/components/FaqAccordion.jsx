import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/mockData'
export default function FaqAccordion(){const [open,setOpen]=useState(null);return <section className="faq" id="faq"><h2>Frequently asked questions</h2>{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{q}<ChevronDown className={open===i?'turned':''} size={18}/></button>{open===i&&<p>{a}</p>}</div>)}</section>}
