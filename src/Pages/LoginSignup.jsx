import React from 'react'

const LoginSignup = () => {
  return (
    <div style={{padding:24, maxWidth:720, margin:'0 auto'}}>
      <h2>Login / Signup</h2>
      <div style={{display:'grid', gap:12, marginTop:12}}>
        <input placeholder="Email" style={{padding:10, borderRadius:6, border:'1px solid #ddd'}} />
        <input placeholder="Password" type="password" style={{padding:10, borderRadius:6, border:'1px solid #ddd'}} />
        <div style={{display:'flex', gap:8}}>
          <button style={{padding:10, background:'#0ea5a4', color:'#fff', borderRadius:6}}>Login</button>
          <button style={{padding:10, borderRadius:6}}>Signup</button>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
