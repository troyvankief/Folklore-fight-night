import Link from 'next/link'
export default function Home(){ const fighters=require('../data/fighters.json'); return (
<div style={{padding:20,background:'#07080a',minHeight:'100vh',color:'#e6eef0'}}>
<header style={{display:'flex',alignItems:'center',gap:16}}><img src='/assets/crest.png' style={{width:88}}/><div><h1 style={{margin:0}}>Folklore Fight Night</h1><div style={{color:'#9ca3af'}}>Bump in the Night, Thump in the Fight</div></div></header>
<main style={{marginTop:24}}><p>Ready-to-deploy Next.js starter with 64 fighters.</p><p><Link href='/roster'><a style={{color:'#7dd3fc'}}>Browse roster</a></Link></p></main></div>)}