import React, { useEffect } from 'react'
import "./Sidebar.css";
import { MyContext } from './MyContext';
import { useContext } from 'react';
import {v1 as uuidv1} from "uuid";

const Sidebar = () => {
  const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats} = useContext(MyContext);

  const getAllThreads = async() => {
    try{
      const response = await fetch("http://localhost:8080/api/thread");
      const res = await response.json();
      const filterData = res.map(thread => ({threadId: thread.threadId, title: thread.title}));
      setAllThreads(filterData);
    } catch(err){
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads()
  }, [currThreadId])

  const createNewChat = () =>{
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  }

  const changeThread = async(newThreadId) => {
    setCurrThreadId(newThreadId);

    try{
      const response = await fetch(`http://localhost:8080/api/thread/${newThreadId}`);
      const res = await response.json();
      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch(err){
      console.log(err);
    }
  }

  const deleteThread = async(threadId) => {
    try{
      const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {method: "DELETE"});
      const res = await response.json();

      // updated threads re-render
      setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));

      if(threadId === currThreadId){
        createNewChat();
      }
      
    } catch(err){
      console.log(err);
    }
  }

  return (
    <section className='sidebar'>
      {/* {new chat button} */}
      <button onClick={createNewChat}>
        <img src="https://th.bing.com/th/id/OIP.d1VYfwvueMthcwxUC52QiwHaHg?w=159&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="gpt logo" className='logo'/>
        <span><i className="fa-solid fa-pen-to-square"></i></span>
      </button>

      {/* {history} */}

      <ul className='history'>
        {
          allThreads?.map((thread, idx) => (
            <li key={idx} onClick={(e) => changeThread(thread.threadId)} className={thread.threadId === currThreadId ? "highlighted" : " "}>{thread.title}<i className="fa-solid fa-trash" onClick={(e) => {
              e.stopPropagation(); //stop event bubbling
              deleteThread(thread.threadId);
            }}></i></li>
          ))
        }
      </ul>

      {/* {sign} */}
      <div className="sign">
        <p>By ApnaCollege &hearts;</p>
      </div>
    </section>
  )
}

export default Sidebar;