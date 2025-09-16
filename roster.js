import Link from 'next/link'
import fighters from '../data/fighters.json'
export default function Roster(){ return (
<div style={{padding:20,background:'#07080a',minHeight:'100vh',color:'#e6eef0'}}>
<header style={{display:'flex',alignItems:'center',gap:12}}><img src='/assets/crest.png' style={{width:64}}/><h1 style={{margin:0}}>Roster</h1></header>
<main style={{marginTop:20}}><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:16}}>{fighters.map(f=>(<article key={f.id} style={{background:'#0b1220',padding:12,borderRadius:10}}><img src={f.img} style={{width:'100%',height:260,objectFit:'cover',borderRadius:8}}/><h3 style={{margin:'8px 0 0'}}>{f.name} <small style={{color:'#94a3b8'}}>S{f.season}</small></h3><p style={{color:'#9ca3af',fontSize:13}}>{f.bio}</p></article>))}</div></main></div>)}