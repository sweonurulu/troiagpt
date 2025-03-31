import './App.css';
import { useEffect, useState } from "react";
import gptLogo from "./assets/chatgpt.svg";
import addBtn from "./assets/add-30.png";
import msgIcon from "./assets/message.svg";
import home from "./assets/home.svg";
import saved from "./assets/bookmark.svg";
import rocket from "./assets/rocket.svg";
import comulogo from "./assets/logo (1).png";
import sendbtn from "./assets/send.svg";
import usericon from "./assets/user-icon.png";
import gptimglogo from "./assets/chatgptLogo.svg";
import nouserlogo from "./assets/nonuser.jpg";
import { sendMsgToOpenAI } from './api.js';
import { useRef } from 'react';


function App() {

  const msgend = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      text: "Merhaba, Ben COMUGPT, Çanakkale Onsekiz Mart Üniversitesi hakkındaki sorularını bana sorabilirsin.",
      isBot: true,
    }
  ]);

  useEffect(()=>{
    msgend.current.scrollIntoView();
  },[messages]);
  

  const handleSend = async (inputParam) => {
    const text = inputParam || input; // parametre yoksa state'ten al
    if (!text.trim()) return; // boşsa gönderme
  
    setInput("");
    const userMessage = { text, isBot: false };
  
    setMessages(prev => [...prev, userMessage]);
  
    const res = await sendMsgToOpenAI(text);
    const botMessage = { text: res, isBot: true };
  
    setMessages(prev => [...prev, botMessage]);
  };
  

  const handleEnter = async (e) => {
    if (e.key === "Enter") {
      await handleSend(); // artık parametresiz çağrılabilir
    }
  };
  
  const handleQuery = async (e) => {
    const text = e.target.value; // parametre yoksa state'ten al
    if (!text.trim()) return; // boşsa gönderme
  
    const userMessage = { text, isBot: false };
  
    setMessages(prev => [...prev, userMessage]);
  
    const res = await sendMsgToOpenAI(text);
    const botMessage = { text: res, isBot: true };
  
    setMessages(prev => [...prev, botMessage]);
  };

  return (
    <div className="App">
        <div className='sidebar'> 
          <div className='upperside'>
            <div className='uppersidetop'>
              <img src={comulogo} alt="" className="logo" /><span className="brand">COMUGPT</span><div>
                <button className="midbtn" onClick={()=>{window.location.reload()}} ><img src={addBtn} alt="" className="addbtn" />Yeni Sorgu</button>
                <div className="uppersidebottom">
                  <button className="query" onClick={handleQuery} value={"ÇOMÜ Rektörü kimdir?"} ><img src={msgIcon} alt="" />ÇOMÜ Rektörü kimdir?</button>
                  <button className="query" onClick={handleQuery} value={"ÇOMÜ'de kaç fakülte vardır?"}><img src={msgIcon} alt="" />ÇOMÜ'de kaç fakülte vardır?</button>
                  <button className="query" onClick={handleQuery} value={"ÇOMÜ ne zaman kuruldu?"}><img src={msgIcon} alt="" />ÇOMÜ ne zaman kuruldu?</button>
                </div>
            </div>
            </div>
          </div>
          <div className='lowerside'>
          <div className="listitems"><img src={home} alt="Home" className="listitemsimg" />Anasayfa</div>
          <div className="listitems"><img src={saved} alt="Saved" className="listitemsimg" />Kaydedilen Sorgular</div>
          <div className="listitems"><img src={rocket} alt="Upgrade to Pro" className="listitemsimg" />Profesyonel Sürüme Yükselt</div>
            
          </div>
        </div>
        <div className='main'>
          <div className="chats">
            {messages.map((message, i)=> 
              <div key={i} className={message.isBot?"chat bot":"chat"}>
                <img src={message.isBot?comulogo:nouserlogo} className="chatimg" alt="" />
                <p className="txt">{message.text}</p>
              </div>
            )}
            <div ref={msgend}/>
          </div>
          <div className="chatfooter">
            <div className="inp">
              <input type="text" placeholder="Mesaj Gönder" value={input} onKeyDown={handleEnter} onChange={(e)=>{setInput(e.target.value)}} /> <button className="send" onClick={()=>handleSend(input)} ><img src={sendbtn} alt="" /></button>
            </div>
            <p>COMUGPT, Çanakkale Onsekiz Mart Üniversitesi hakkında metinler üretir. COMUGPT Demo versiyonunu kullanmaktasınız.</p>
          </div>
        </div>
    </div>
  );
}

export default App;
