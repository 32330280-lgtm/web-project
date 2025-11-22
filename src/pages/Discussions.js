import React, { useState } from 'react';

export default function Discussions(){
  const [posts, setPosts] = useState([
    {id:1, title:'Headache after exercise', body:'I get headaches after running, any advice?'},
    {id:2, title:'Healthy diet tips', body:'What foods help with energy?'}
  ]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function addPost(e){
    e.preventDefault();
    if(!title || !body) return;
    setPosts([{id:Date.now(), title, body}, ...posts]);
    setTitle(''); setBody('');
  }

  return (
    <div>
      <h1>Discussions</h1>
      <form onSubmit={addPost} className="post-form">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
        <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your question"></textarea>
        <button className="btn" type="submit">Post</button>
      </form>
      <div className="posts">
        {posts.map(p=>(
          <div key={p.id} className="post">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
