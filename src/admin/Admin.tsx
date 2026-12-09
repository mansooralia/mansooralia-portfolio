import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import type { User } from 'firebase/auth'
import { Link } from 'react-router-dom'
import { adminSignIn, adminSignOut, isAllowedAdmin, watchAuth } from '../lib/auth'
import { firebaseConfigured, db } from '../lib/firebase'
import { uploadAsset } from '../lib/storage'
import { collection, doc, getDocs, setDoc } from 'firebase/firestore'
import { ArrowLeft, LogOut, Save, UploadCloud } from 'lucide-react'

const collections = ['profile','siteSettings','metrics','capabilities','experience','projects','leadership','skills','education','assets','inquiries']
export default function Admin() {
  const [user,setUser] = useState<User|null>(null)
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const [section,setSection] = useState('profile')
  const [raw,setRaw] = useState('{}')
  const [recordId,setRecordId] = useState('main')
  const [notice,setNotice] = useState('')
  const [records,setRecords] = useState<string[]>([])
  useEffect(()=>watchAuth(setUser),[])
  useEffect(()=>{ if(user && isAllowedAdmin(user)) load() },[user,section])
  async function load() {
    if (!db) return
    try {
      const snap = await getDocs(collection(db,section))
      const ids = snap.docs.map(d=>d.id); setRecords(ids)
      if(ids.length) { setRecordId(ids[0]); setRaw(JSON.stringify(snap.docs[0].data(),null,2)) }
      else { setRecordId('main'); setRaw('{}') }
    } catch(e) { setError(e instanceof Error ? e.message : 'Unable to load content.') }
  }
  async function login(e:FormEvent) {
    e.preventDefault(); setError('')
    try { await adminSignIn(email,password) } catch(e) { setError(e instanceof Error ? e.message : 'Sign in failed.') }
  }
  async function save() {
    if(!db) return
    try {
      const data = JSON.parse(raw)
      await setDoc(doc(db,section,recordId),{...data,updatedAt:new Date()},{merge:true})
      setNotice('Saved. Public content reads published records only.'); await load()
    } catch(e) { setError(e instanceof Error ? e.message : 'Invalid JSON or save failed.') }
  }
  async function upload(e:ChangeEvent<HTMLInputElement>, folder:'resume'|'profile'|'projects') {
    const file=e.target.files?.[0]; if(!file || !db) return
    try {
      const asset=await uploadAsset(file,folder)
      await setDoc(doc(db,'assets',folder),{...asset,updatedAt:new Date()},{merge:true})
      if(folder==='resume') await setDoc(doc(db,'siteSettings','resume'),{resumeUrl:asset.url,resumePath:asset.path},{merge:true})
      setNotice(`${file.name} uploaded successfully.`)
    } catch(e) { setError(e instanceof Error ? e.message : 'Upload failed.') }
  }
  if(!firebaseConfigured) return <div className="admin-page"><div className="admin-card"><h1>Admin setup required</h1><p>Configure the Firebase client values in <code>.env.local</code>, then restart the development server.</p><Link to="/">← Return to website</Link></div></div>
  if(!user || !isAllowedAdmin(user)) return <div className="admin-page"><form className="admin-card" onSubmit={login}><Link to="/" className="back-link"><ArrowLeft size={16}/> Public website</Link><span className="eyebrow">PRIVATE CONTENT MANAGEMENT</span><h1>Admin sign in</h1><p>Sign in with an explicitly authorised Firebase account.</p><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p className="error">{error}</p>}<button className="button">Sign in</button></form></div>
  return <div className="admin-page"><div className="admin-shell"><header className="admin-header"><div><span className="eyebrow">MANSOOR ALI / CMS</span><h1>Website content</h1></div><button className="button button-outline" onClick={()=>adminSignOut()}><LogOut size={16}/> Sign out</button></header><div className="admin-layout"><aside className="admin-sidebar"><Link to="/">← View website</Link>{collections.map(c=><button className={section===c?'active':''} key={c} onClick={()=>setSection(c)}>{c}</button>)}</aside><section className="admin-editor"><div className="editor-heading"><div><span className="eyebrow">EDIT COLLECTION</span><h2>{section}</h2></div><select value={recordId} onChange={async e=>{setRecordId(e.target.value);if(db){const {getDoc}=await import('firebase/firestore');const s=await getDoc(doc(db,section,e.target.value));setRaw(JSON.stringify(s.data()??{},null,2))}}}><option value="main">main / new record</option>{records.map(r=><option key={r}>{r}</option>)}</select></div><p className="admin-help">Edit the document as JSON. For publishable public content, set <code>isPublished: true</code> and provide a numeric <code>sortOrder</code>.</p><textarea className="json-editor" value={raw} onChange={e=>setRaw(e.target.value)} spellCheck={false}/><div className="editor-actions"><button className="button" onClick={save}><Save size={16}/> Save changes</button><button className="button button-outline" onClick={load}>Reload</button></div><div className="upload-panel"><h3><UploadCloud size={18}/> Asset uploads</h3><label>Resume PDF<input type="file" accept="application/pdf" onChange={e=>upload(e,'resume')}/></label><label>Profile photo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>upload(e,'profile')}/></label><label>Project image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>upload(e,'projects')}/></label></div>{notice&&<p className="success">{notice}</p>}{error&&<p className="error">{error}</p>}</section></div></div></div>
}
