import React, { useState } from 'react';
import RoomScene from './RoomScene.jsx';

const menu = [
  { id: 'new', label: 'Новая игра' },
  { id: 'continue', label: 'Продолжить' },
  { id: 'settings', label: 'Настройки' },
  { id: 'about', label: 'Об игре' }
];

export default function App() {
  const [active, setActive] = useState('new');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [crt, setCrt] = useState(true);
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [toast, setToast] = useState('');

  const notify = (text) => {
    setToast(text);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2400);
  };

  const choose = (id) => {
    setActive(id);
    if (id === 'new' || id === 'continue') {
      setDialogOpen(true);
      setMessage(id === 'new'
        ? 'О, привет. Я как раз тебя ждала… ну, почти. Как ты?'
        : 'Снова ты. Я уже начала думать, что ты пропал.');
    } else if (id === 'settings') {
      setCrt(value => !value);
      notify(crt ? 'Эффект CRT выключен' : 'Эффект CRT включён');
    } else {
      notify('Virtual Companion · визуальный прототип 0.2');
    }
  };

  const send = () => {
    const clean = reply.trim();
    if (!clean) return;
    setMessage('«' + clean + '» — хм. Я пока только учусь тебя понимать. Скоро мы сможем поговорить по-настоящему.');
    setReply('');
  };

  return (
    <main className={`game-shell ${crt ? 'crt-on' : ''}`}>
      <RoomScene />
      <div className="vignette" />
      <header className="brand">
        <div className="brand-kicker">A LITTLE WORLD JUST FOR YOU</div>
        <div className="brand-title">VIRTUAL<br/>COMPANION <span>♡</span></div>
        <div className="brand-subtitle">your own little universe · 1999</div>
      </header>

      <nav className="main-menu" aria-label="Главное меню">
        <div className="menu-label">MAIN MENU</div>
        {menu.map((item) => (
          <button key={item.id} className={active === item.id ? 'menu-item active' : 'menu-item'} onClick={() => choose(item.id)}>
            <span className="menu-cursor">{active === item.id ? '▶' : '　'}</span>{item.label}
          </button>
        ))}
      </nav>

      <aside className="room-note"><span className="note-dot"/> 01:24 AM <span>·</span> RAINY NIGHT</aside>
      <div className="character-tag"><span className="online-dot"/> SHE'S HERE <b>♡</b></div>

      {dialogOpen && <section className="dialog-panel">
        <div className="dialog-top"><span>INCOMING THOUGHT</span><button aria-label="Закрыть диалог" onClick={() => setDialogOpen(false)}>×</button></div>
        <p className="dialog-text">{message}</p>
        <form onSubmit={e => {e.preventDefault(); send();}}>
          <input value={reply} onChange={e => setReply(e.target.value)} placeholder="Напиши ей что-нибудь…" aria-label="Сообщение персонажу"/>
          <button type="submit">Отправить <span>↗</span></button>
        </form>
        <div className="dialog-foot">♡  YOUR CONVERSATION IS JUST BEGINNING</div>
      </section>}

      {toast && <div className="toast">{toast}</div>}
      <footer className="status-bar"><span>MEMORY <b>00%</b></span><span>♡</span><span>BUILD 0.2.0</span><span>PSX MODE</span></footer>
      <div className="scanlines" aria-hidden="true"/>
    </main>
  );
}