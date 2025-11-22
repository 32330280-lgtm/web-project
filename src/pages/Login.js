import React from 'react';

export default function Login(){
  return (
    <div>
      <h1>Login / Register</h1>
      <p>Placeholder login form (no backend in this prototype).</p>
      <form className="login-form">
        <input placeholder="Email" />
        <input placeholder="Password" type="password" />
        <button className="btn">Login</button>
      </form>
    </div>
  );
}
