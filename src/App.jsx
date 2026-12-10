import { useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCopy, FileText, LockKeyhole, Printer, QrCode, Search, ShieldCheck, UploadCloud, Usb } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

const KEY = 'smps-requests'
const readJobs = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }
const saveJob = (job) => localStorage.setItem(KEY, JSON.stringify([job, ...readJobs()]))
const getJob = (ref) => readJobs().find((j) => j.reference.toLowerCase() === ref.toLowerCase())
const shop = { name: 'Bontoc Central Printing Shop', location: 'Bontoc, Mountain Province' }

function Brand() {
  return <Link className="brand" to="/"><img src="/images/bontoc-seal.png" alt="Municipality of Bontoc seal"/><span><b>SMPS</b><small>Secure Municipal Printing System</small></span></Link>
}
function Header() {
  return <header className="header"><div className="wrap header-row"><Brand/><nav><NavLink to="/" end>Home</NavLink><a href="/#service">Using the service</a><Link to="/track">Track request</Link></nav><Link className="btn btn-primary header-btn" to="/upload?shop=bontoc-central">Upload a document</Link></div></header>
}
function Footer() {
  return <footer><div className="wrap footer-row"><Brand/><span>Municipality of Bontoc · Mountain Province</span></div></footer>
}
function Layout({ children }) { return <><Header/>{children}<Footer/></> }

function Home() {
  const qrUrl = `${window.location.origin}${import.meta.env.BASE_URL}upload?shop=bontoc-central`
  return <Layout>
    <section className="hero"><div className="wrap hero-grid">
      <div><div className="eyebrow">MUNICIPALITY OF BONTOC · MOUNTAIN PROVINCE</div>
        <h1>Printing service<br/><em>made more private.</em></h1>
        <p className="lead">Submit your document to a participating printing shop in Bontoc using your phone. No customer account is needed.</p>
        <div className="actions"><Link className="btn btn-primary btn-large" to="/upload?shop=bontoc-central">Upload a document <ArrowRight size={19}/></Link><Link className="btn btn-light btn-large" to="/track">Track a request</Link></div>
        <p className="trust"><LockKeyhole size={17}/> Documents are handled for the requested print job only.</p>
      </div>
      <aside className="qr-card">
        <div className="qr-heading"><span className="qr-symbol"><QrCode size={25}/></span><div><b>Scan to open the upload page</b><small>Use your phone camera.</small></div></div>
        <div className="qr-frame"><QRCodeSVG value={qrUrl} size={220} level="H" includeMargin/></div>
        <div className="shop-line"><span className="dot"/><div><b>{shop.name}</b><small>Shop QR code</small></div></div>
        <Link className="qr-link" to="/upload?shop=bontoc-central">Open on this device <ArrowRight size={16}/></Link>
      </aside>
    </div></section>
    <section className="service" id="service"><div className="wrap">
      <div className="eyebrow">USING THE SERVICE</div><h2>At the printing shop</h2>
      <div className="steps">
        <article><span>01</span><div><h3>Scan the shop's QR code</h3><p>Open the link on your phone. It takes you to the document submission page for that shop.</p></div></article>
        <article><span>02</span><div><h3>Select your document</h3><p>Choose a file from your phone, set the paper size, copies, and color option, then submit.</p></div></article>
        <article><span>03</span><div><h3>Keep your reference number</h3><p>Show the reference number to the shop operator and use it to check your request status.</p></div></article>
      </div>
      <div className="usb-note"><Usb size={23}/><div><b>Using a USB flash drive?</b><p>Use the designated submission terminal at the printing shop. Ask the operator for assistance.</p></div></div>
    </div></section>
    <section className="privacy"><div className="wrap privacy-row"><span><ShieldCheck size={27}/></span><div><h2>Documents are processed for printing only.</h2><p>The planned system will use temporary document processing and automatically remove submitted files after the job is completed. Secure deletion will be implemented in the backend.</p></div></div></section>
  </Layout>
}

function Upload() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [file,setFile] = useState(null), [copies,setCopies] = useState(1), [paper,setPaper] = useState('A4'), [color,setColor] = useState('Black and white'), [error,setError] = useState('')
  function choose(f) {
    setError('')
    if (!f) return
    const ok = /\.(pdf|png|jpe?g|docx?)$/i.test(f.name)
    if (!ok) return setError('Choose a PDF, JPG, PNG, DOC, or DOCX file.')
    if (f.size > 20*1024*1024) return setError('The file must be 20 MB or smaller.')
    setFile(f)
  }
  function submit(e) {
    e.preventDefault()
    if (!file) return setError('Choose a document before submitting.')
    const reference = `SMPS-${new Date().getFullYear()}-${Math.floor(1000+Math.random()*9000)}`
    saveJob({reference,fileName:file.name,shopName:shop.name,status:'Submitted',submittedAt:new Date().toLocaleString(),copies,paper,color})
    navigate(`/confirmation/${reference}`)
  }
  return <Layout><main className="page"><div className="wrap narrow">
    <Link className="back" to="/"><ArrowLeft size={17}/> Back to home</Link>
    <div className="page-title"><div className="eyebrow">PRINT REQUEST</div><h1>Submit a document</h1><p>Choose a file and select your printing preferences.</p></div>
    <div className="shop-context"><span className="dot"/><div><small>PRINTING SHOP</small><b>{params.get('shop') ? shop.name : shop.name}</b><small>{shop.location}</small></div></div>
    <form className="form-card" onSubmit={submit}>
      <section className="form-section"><div className="section-head"><span>1</span><div><h2>Choose your document</h2><p>Select a file saved on your device.</p></div></div>
        <label className="dropzone"><input type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" onChange={e=>choose(e.target.files?.[0])}/><span className="upload-icon"><UploadCloud size={29}/></span><b>{file ? file.name : 'Choose a file to upload'}</b><small>{file ? `${(file.size/1048576).toFixed(2)} MB · Selected` : 'PDF, JPG, PNG, DOC, DOCX · Maximum 20 MB'}</small><span className="browse">{file ? 'Choose another file' : 'Browse files'}</span></label>
        {file && <button type="button" className="remove" onClick={()=>setFile(null)}>Remove selected file</button>}{error && <p className="error">{error}</p>}
      </section>
      <section className="form-section"><div className="section-head"><span>2</span><div><h2>Printing preferences</h2><p>Select how you want your document printed.</p></div></div>
        <div className="fields"><label>Paper size<select value={paper} onChange={e=>setPaper(e.target.value)}><option>A4</option><option>Letter</option><option>Legal</option></select></label><label>Number of copies<input type="number" min="1" max="100" value={copies} onChange={e=>setCopies(Math.max(1,Math.min(100,Number(e.target.value))))}/></label></div>
        <fieldset><legend>Print color</legend><label className="radio"><input type="radio" checked={color==='Black and white'} onChange={()=>setColor('Black and white')}/> <span><b>Black and white</b><small>Standard document printing</small></span></label><label className="radio"><input type="radio" checked={color==='Full color'} onChange={()=>setColor('Full color')}/> <span><b>Full color</b><small>For documents with colored content</small></span></label></fieldset>
      </section>
      <div className="privacy-note"><LockKeyhole size={20}/><p><b>Document privacy</b><br/>This version does not send your selected file to a server or printer. Secure transfer and automatic deletion will be connected in the next development phase.</p></div>
      <div className="form-actions"><Link className="btn btn-light" to="/">Cancel</Link><button className="btn btn-primary" type="submit">Submit request <ArrowRight size={18}/></button></div>
    </form>
  </div></main></Layout>
}

function Confirmation() {
  const {reference} = useParams(), job = getJob(reference)
  if (!job) return <Layout><main className="page"><div className="wrap narrow"><h1>Request not found</h1><Link to="/upload">Submit a document</Link></div></main></Layout>
  return <Layout><main className="page"><div className="wrap narrow confirmation">
    <div className="success-icon"><CheckCircle2 size={39}/></div><div className="eyebrow">REQUEST RECEIVED</div><h1>Your request has been recorded.</h1><p>Keep this reference number to check your request status.</p>
    <div className="reference"><small>REFERENCE NUMBER</small><b>{job.reference}</b><button onClick={()=>navigator.clipboard?.writeText(job.reference)}><ClipboardCopy size={16}/> Copy</button></div>
    <div className="details"><div><span><FileText size={17}/> Document</span><b>{job.fileName}</b></div><div><span><Printer size={17}/> Printing shop</span><b>{job.shopName}</b></div><div><span>Copies</span><b>{job.copies}</b></div><div><span>Paper / Color</span><b>{job.paper} · {job.color}</b></div><div><span>Status</span><b className="status">{job.status}</b></div></div>
    <p className="notice">This request is saved in this browser only. It has not been sent to the printing shop.</p>
    <Link className="btn btn-primary full" to={`/track?reference=${job.reference}`}><Search size={17}/> Track this request</Link>
    <Link className="return-link" to="/">Return to home</Link>
  </div></main></Layout>
}

function Track() {
  const [params] = useSearchParams(), [reference,setReference] = useState(params.get('reference')||''), [job,setJob] = useState(params.get('reference') ? getJob(params.get('reference')) : null), [searched,setSearched] = useState(Boolean(params.get('reference')))
  function search(e){e.preventDefault();setJob(getJob(reference.trim()));setSearched(true)}
  return <Layout><main className="page"><div className="wrap narrow"><Link className="back" to="/"><ArrowLeft size={17}/> Back to home</Link><div className="page-title"><div className="eyebrow">REQUEST STATUS</div><h1>Track your request</h1><p>Enter the reference number given when you submitted your document.</p></div>
    <form className="track-form" onSubmit={search}><label>Reference number</label><div><input value={reference} onChange={e=>setReference(e.target.value)} placeholder="SMPS-2026-1234" required/><button className="btn btn-primary"><Search size={18}/> Find request</button></div></form>
    {searched && (job ? <div className="track-result"><div className="result-head"><div><small>REQUEST FOUND</small><h2>{job.reference}</h2></div><b className="status">{job.status}</b></div><div className="details"><div><span>Document</span><b>{job.fileName}</b></div><div><span>Printing shop</span><b>{job.shopName}</b></div><div><span>Submitted</span><b>{job.submittedAt}</b></div><div><span>Print settings</span><b>{job.copies} copy/copies · {job.paper} · {job.color}</b></div></div><p className="notice">Status is stored in this browser. Live shop updates will be added with the printing shop system.</p></div> : <div className="not-found"><b>No matching request was found.</b><p>Check the reference number and try again. Requests are stored only in the browser where they were submitted.</p></div>)}
  </div></main></Layout>
}

export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/upload" element={<Upload/>}/><Route path="/confirmation/:reference" element={<Confirmation/>}/><Route path="/track" element={<Track/>}/></Routes>}
