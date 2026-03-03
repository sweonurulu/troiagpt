import './App.css';
import { useEffect, useState, useRef } from "react";
import troiagptlogo from "./assets/troiagpt-logo2.png";
import addBtn from "./assets/add-30.png";
import msgIcon from "./assets/message.svg";
import home from "./assets/home.svg";
import saved from "./assets/bookmark.svg";
import rocket from "./assets/rocket.svg";
import sendbtn from "./assets/send.svg";
import nouserlogo from "./assets/nonuser.jpg";
import { sendMsgToTroiaGPT } from './api.js'; // TroiaGPT fonksiyonunu kullan

function App() {

  const msgend = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      text: "Merhaba, ben TroiaGPT! Bana Türkçe sorularını sorabilir ve TroiaGPT’nin yetenekleri hakkında bilgi alabilirsin.",
      isBot: true,
    }
  ]);

  useEffect(()=>{
    msgend.current.scrollIntoView();
  },[messages]);
  
  const handleSend = async (inputParam) => {
    const text = inputParam || input;
    if (!text.trim()) return;

    setInput("");
    const userMessage = { text, isBot: false };
    setMessages(prev => [...prev, userMessage]);

    const res = await sendMsgToTroiaGPT(text);
    const botMessage = { text: res, isBot: true };
    setMessages(prev => [...prev, botMessage]);
  };

  const handleEnter = async (e) => {
    if (e.key === "Enter") {
      await handleSend();
    }
  };
  
  const handleQuery = async (e) => {
    const text = e.target.value;
    if (!text.trim()) return;

    const userMessage = { text, isBot: false };
    setMessages(prev => [...prev, userMessage]);

    const res = await sendMsgToTroiaGPT(text);
    const botMessage = { text: res, isBot: true };
    setMessages(prev => [...prev, botMessage]);
  };

  return (
    <div className="App">
        <div className='sidebar'> 
          <div className='upperside'>
            <div className='uppersidetop'>
              <img src={troiagptlogo} alt="" className="logo" /><span className="brand">TroiaGPT</span>
              <div>
                <button className="midbtn" onClick={()=>{window.location.reload()}} >
                  <img src={addBtn} alt="" className="addbtn" />Yeni Sorgu
                </button>
                <div className="uppersidebottom">
                  <button className="query" onClick={handleQuery} value={"TroiaGPT nedir?"}>
                    <img src={msgIcon} alt="" />TroiaGPT nedir?
                  </button>
                  <button className="query" onClick={handleQuery} value={"TroiaGPT Türkçe nasıl çalışır?"}>
                    <img src={msgIcon} alt="" />TroiaGPT Türkçe nasıl çalışır?
                  </button>
                  <button className="query" onClick={handleQuery} value={"TroiaGPT ile neler yapılabilir?"}>
                    <img src={msgIcon} alt="" />TroiaGPT ile neler yapılabilir?
                  </button>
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
                <img src={message.isBot?troiagptlogo:nouserlogo} className="chatimg" alt="" />
                <p className="txt">{message.text}</p>
              </div>
            )}
            <div ref={msgend}/>
          </div>
          <div className="chatfooter">
            <div className="inp">
              <input type="text" placeholder="Mesaj Gönder" value={input} onKeyDown={handleEnter} onChange={(e)=>{setInput(e.target.value)}} /> 
              <button className="send" onClick={()=>handleSend(input)} ><img src={sendbtn} alt="" /></button>
            </div>
            <p>TroiaGPT, Türkçe metinler ve sorulara yanıtlar üretir. Bu demo versiyonda TroiaGPT’yi test ediyorsunuz.</p>
          </div>
        </div>
    </div>
  );
}

export default App;