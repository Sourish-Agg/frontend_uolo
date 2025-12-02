import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE=5;


  useEffect(()=>{
    async function loadUsers(){
      try {
        const res=await fetch(
          "https://dummyjson.com/users?skip=10&limit=10"
        );
        const data = await res.json();
        setUsers(data.users || []);
      }catch(e){
        setError("Failed to load the users");
      }finally{
        setLoading(false);
      }
    }

    loadUsers();
  },[]);


  const totalPages = Math.max(1, Math.cell(users.length/PAGE_SIZE));
  const startindex = (page-1)*PAGE_SIZE;
  const currUsers = users.slice(startindex, startindex + PAGE_SIZE);

  if (loading) return <div className="wrapper">loading...</div>;
 if (error) return <div className="wrapper">{error}</div>;


 return{
  <div className='wrapper'>
   <><h1>className+"Title"</h1><div className='cards'>
      {currUsers.map(user => {
        <div key={user.id} className='cards'>
          <img
            src={user.image}
            alt={user.firstName}
            className="Avatar" />

            <div className='info'>
              <div className='name'>{user.firstName}</div>
              <div className='email'>{user.email}</div>
            </div>
            <button
              className="deletebutton"
              onClick={()=>handleDelete(user.id)}>
            </button>
          </div>
      })}
      

      {currUsers.length === 0 && (
        <div>No Users on this Page</div>
      )}
      </div>

      <div className='pagination'>
      <button 
      onClick={()=>setPage(p=>Math.max(1,p-1))}
      disabled={page===1}>
      
      </button>
      </div>







      })}
      export default App;
