import { useMemo, useRef, useState } from 'react';

const Icon = ({ name, size = 20 }) => {
  const paths = {
    chat: <><path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.5-5A8 8 0 1 1 21 12Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    feed: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h10M7 16h6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92Z" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    back: <path d="m15 18-6-6 6-6" />,
    settings: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" /></>,
    video: <><path d="M15 10l4.5-2.5v9L15 14" /><rect x="3" y="6" width="12" height="12" rx="2" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const contacts = [
  { id: 1, name: 'Sarah Chen', handle: 'sarah.c', initials: 'SC', color: '#ef9a79', online: true, last: 'See you at the gallery!', time: '10:32', unread: 2 },
  { id: 2, name: 'Design Circle', handle: '6 members', initials: 'DC', color: '#7e73ba', online: true, last: 'Maya: The final colors are ready', time: '9:48', unread: 4 },
  { id: 3, name: 'Alex Morgan', handle: 'alex.m', initials: 'AM', color: '#63a3b8', online: true, last: 'Sent a photo', time: 'Yesterday' },
  { id: 4, name: 'Noah Williams', handle: 'noahw', initials: 'NW', color: '#bd8a64', online: false, last: 'Thanks for the update', time: 'Yesterday' },
  { id: 5, name: 'Weekend Crew', handle: '8 members', initials: 'WC', color: '#4f8c78', online: false, last: 'Leo: Saturday works for me', time: 'Mon' },
];

const seedMessages = [
  { id: 1, text: 'Hey! Are we still on for the gallery opening?', mine: false, time: '10:24' },
  { id: 2, text: 'Absolutely. I booked us a table nearby after.', mine: true, time: '10:26' },
  { id: 3, text: 'Perfect — can’t wait! I’ll meet you at 7.', mine: false, time: '10:32' },
];

const seedStatuses = [
  { id: 'sarah-status', name: 'Sarah Chen', initials: 'SC', color: contacts[0].color, text: 'A slow morning and a very good cup of coffee ☕', time: '12 min ago' },
  { id: 'design-status', name: 'Design Circle', initials: 'DC', color: contacts[1].color, text: 'The final colors are ready ✨', time: '25 min ago' },
  { id: 'alex-status', name: 'Alex Morgan', initials: 'AM', color: contacts[2].color, text: 'Chasing the last light 🌅', time: '1 hr ago' },
  { id: 'noah-status', name: 'Noah Williams', initials: 'NW', color: contacts[3].color, text: 'Fresh air and no plans 🌿', time: '2 hr ago' },
];

const profilePosts = [
  { title: 'Golden hour in the garden', mark: 'GOLDEN HOUR', image: '/profile-posts/golden-hour.jpg' },
  { title: 'A quiet Sunday morning', mark: 'SLOW MORNINGS', image: '/profile-posts/sunday-morning.jpg' },
  { title: 'Flowers from the market', mark: 'FRESH PICKS', image: '/profile-posts/market-flowers.jpg' },
  { title: 'Coffee and a good book', mark: 'SUNDAY RITUAL', image: '/profile-posts/coffee-book.jpg' },
  { title: 'A walk by the coast', mark: 'OUT OF OFFICE', image: '/profile-posts/coast-walk.jpg' },
  { title: 'Peaches for the weekend', mark: 'IN SEASON', image: '/profile-posts/weekend-fruit.jpg' },
  { title: 'Little details at home', mark: 'LITTLE THINGS', image: '/profile-posts/home-details.jpg' },
  { title: 'Evening in the city', mark: 'AFTER HOURS', image: '/profile-posts/city-evening.jpg' },
  { title: 'A table for friends', mark: 'GATHER TOGETHER', image: '/profile-posts/dinner-table.jpg' },
];

function SettingsOptions({ theme, setTheme, notify }) {
  return <>
    <div className="settings-title">Your app</div>
    <button className="setting-row" onClick={() => notify('Notifications updated')}><span className="setting-icon"><Icon name="mic" size={18} /></span><div><strong>Notifications</strong><small>Messages and activity</small></div><b>›</b></button>
    <button className="setting-row" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}><span className="setting-icon">◐</span><div><strong>Appearance</strong><small>{theme === 'light' ? 'Light theme' : 'Dark theme'}</small></div><span className={`toggle ${theme === 'dark' ? 'on' : ''}`}><i /></span></button>
  </>;
}

function App() {
  const [tab, setTab] = useState('chat');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [newChatSearch, setNewChatSearch] = useState('');
  const [statuses, setStatuses] = useState(seedStatuses);
  const [statusComposerOpen, setStatusComposerOpen] = useState(false);
  const [statusDraft, setStatusDraft] = useState('');
  const [activeStatus, setActiveStatus] = useState(null);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(seedMessages);
  const [likedPosts, setLikedPosts] = useState({});
  const [toast, setToast] = useState('');
  const [theme, setTheme] = useState('light');
  const chatSearchRef = useRef(null);

  const visible = useMemo(() => contacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())), [search]);
  const availableContacts = useMemo(
    () => contacts.filter((contact) => `${contact.name} ${contact.handle}`.toLowerCase().includes(newChatSearch.toLowerCase())),
    [newChatSearch],
  );
  const ownStatus = statuses.find((status) => status.mine);

  const notify = (text) => {
    setToast(text);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2200);
  };

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((items) => [...items, { id: Date.now(), text, mine: true, time: 'Now' }]);
    setDraft('');
  };

  const openChat = (contact) => {
    setNewChatOpen(false);
    setNewChatSearch('');
    setMessages(seedMessages);
    setSelected(contact);
  };

  const focusChatSearch = () => {
    setTab('chat');
    window.requestAnimationFrame(() => chatSearchRef.current?.focus());
  };

  const publishStatus = (event) => {
    event.preventDefault();
    const text = statusDraft.trim();
    if (!text) return;
    setStatuses((items) => [{
      id: Date.now(),
      name: 'Jamie Davis',
      initials: 'JD',
      color: '#711f3a',
      text,
      time: 'Just now',
      mine: true,
    }, ...items]);
    setStatusDraft('');
    setStatusComposerOpen(false);
  };

  if (selected) {
    return <div className={`app-shell ${theme === 'dark' ? 'dark' : ''}`}>
      <header className="conversation-header">
        <button className="icon-button" onClick={() => setSelected(null)} aria-label="Back"><Icon name="back" size={22} /></button>
        <div className="chat-avatar avatar-small" style={{ '--avatar': selected.color }}>{selected.initials}<i /></div>
        <div className="conversation-title"><strong>{selected.name}</strong><span>{selected.online ? 'Online now' : 'Last seen yesterday'}</span></div>
        <button className="icon-button" onClick={() => notify('Starting audio call…')} aria-label="Audio call"><Icon name="phone" size={19} /></button>
        <button className="icon-button" onClick={() => notify('Opening call options…')} aria-label="More options"><Icon name="more" size={20} /></button>
      </header>
      <main className="message-list">
        <div className="day-divider"><span />Today<span /></div>
        {messages.map((message) => <div className={`message ${message.mine ? 'mine' : ''}`} key={message.id}>
          {!message.mine && <div className="mini-avatar" style={{ '--avatar': selected.color }}>{selected.initials}</div>}
          <div className="bubble-wrap"><div className="bubble">{message.text}</div><time>{message.time}</time></div>
        </div>)}
      </main>
      <footer className="composer">
        <button className="icon-button attach" onClick={() => notify('Attachment menu opened')} aria-label="Add attachment"><Icon name="plus" size={21} /></button>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Write a message…" aria-label="Message" />
        {draft ? <button className="send" onClick={send} aria-label="Send"><Icon name="send" size={18} /></button> : <button className="icon-button mic" onClick={() => notify('Hold to record a voice note')} aria-label="Voice message"><Icon name="mic" size={18} /></button>}
      </footer>
      {toast && <div className="toast">{toast}</div>}
    </div>;
  }

  return <div className={`app-shell ${theme === 'dark' ? 'dark' : ''}`}>
    <header className="topbar">
      <div className="top-actions">
        <button className="icon-button" onClick={focusChatSearch} aria-label="Search"><Icon name="search" size={19} /></button>
      </div>
      <button className="profile-button" onClick={() => setTab('profile')} aria-label="Profile">JD</button>
    </header>

    {tab === 'chat' && <main className="screen">
      <div className="screen-heading"><div><h1>Chats</h1></div><button className="new-chat" onClick={() => setNewChatOpen(true)} aria-label="New chat"><Icon name="edit" size={19} /></button></div>
      <label className="search-box"><Icon name="search" size={16} /><input ref={chatSearchRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations" /></label>
      <div className="section-title"><span>Favorites</span><button onClick={() => notify('All favorites shown')}>View all</button></div>
      <div className="favorites">
        {contacts.slice(0, 4).map((contact) => <button key={contact.id} onClick={() => setSelected(contact)}><div className="chat-avatar" style={{ '--avatar': contact.color }}>{contact.initials}{contact.online && <i />}</div><span>{contact.name.split(' ')[0]}</span></button>)}
      </div>
      <div className="section-title recent"><span>Recent</span><button onClick={() => notify('No unread conversations')}>Mark read</button></div>
      <div className="chat-list">
        {visible.map((contact) => <button className="chat-row" key={contact.id} onClick={() => setSelected(contact)}>
          <div className="chat-avatar" style={{ '--avatar': contact.color }}>{contact.initials}{contact.online && <i />}</div>
          <div className="chat-copy"><div className="chat-name"><strong>{contact.name}</strong><time>{contact.time}</time></div><div className="chat-preview"><span>{contact.last}</span>{contact.unread && <b>{contact.unread}</b>}</div></div>
        </button>)}
      </div>
    </main>}

    {tab === 'feed' && <main className="screen feed-screen">
      <div className="screen-heading"><div><h1>Feeds</h1></div><button className="new-chat" onClick={() => notify('Create a post')} aria-label="Create a post"><Icon name="edit" size={19} /></button></div>
      <div className="section-title story-heading"><span>Status</span><button onClick={() => setStatusComposerOpen(true)}>Add status +</button></div>
      <div className="story-row">
        <button className="story-item" onClick={() => ownStatus ? setActiveStatus(ownStatus) : setStatusComposerOpen(true)} aria-label={ownStatus ? 'View your status' : 'Add your status'}>
          <span className={`story-ring ${ownStatus ? '' : 'your-story'}`} style={{ '--avatar': ownStatus ? ownStatus.color : '#711f3a' }}><span>JD</span>{!ownStatus && <b>+</b>}</span>
          <span>{ownStatus ? 'Your status' : 'Add status'}</span>
        </button>
        {statuses.filter((status) => !status.mine).map((status) => <button className="story-item" key={status.id} onClick={() => setActiveStatus(status)} aria-label={`View ${status.name}'s status`}>
          <span className="story-ring" style={{ '--avatar': status.color }}><span>{status.initials}</span></span><span>{status.name.split(' ')[0]}</span>
        </button>)}
      </div>
      <div className="section-title feed-latest"><span>Latest</span><button onClick={() => notify('Showing posts from your people')}>For you⌄</button></div>
      <article className="feed-post">
        <header className="post-author"><div className="chat-avatar avatar-small" style={{ '--avatar': contacts[0].color }}>SC</div><div><strong>Sarah Chen</strong><span>12 min ago · <span className="public-post">✦</span></span></div><button aria-label="More post options" onClick={() => notify('Post options')}>···</button></header>
        <p>Taking the long way home is always worth it when the light looks like this. 🌿</p>
        <img className="feed-photo" src="/profile-posts/golden-hour.jpg" alt="Golden-hour light over a garden" loading="lazy" decoding="async" />
        <div className="post-actions"><button className={likedPosts.sarah ? 'liked' : ''} onClick={() => setLikedPosts((previous) => ({ ...previous, sarah: !previous.sarah }))}><span>♥</span> {likedPosts.sarah ? 'Liked' : 'Like'}</button><button onClick={() => notify('Comments opened')}><Icon name="chat" size={15} /> Comment</button><span>{likedPosts.sarah ? 25 : 24} likes</span></div>
      </article>
      <article className="feed-post">
        <header className="post-author"><div className="chat-avatar avatar-small" style={{ '--avatar': contacts[2].color }}>AM</div><div><strong>Alex Morgan</strong><span>1 hr ago · <span className="public-post">✦</span></span></div><button aria-label="More post options" onClick={() => notify('Post options')}>···</button></header>
        <p>Weekend recipe experiment: peach, basil, and a little too much honey. No regrets. 🍑</p>
        <img className="feed-photo" src="/profile-posts/weekend-fruit.jpg" alt="Fresh peaches" loading="lazy" decoding="async" />
        <div className="post-actions"><button className={likedPosts.alex ? 'liked' : ''} onClick={() => setLikedPosts((previous) => ({ ...previous, alex: !previous.alex }))}><span>♥</span> {likedPosts.alex ? 'Liked' : 'Like'}</button><button onClick={() => notify('Comments opened')}><Icon name="chat" size={15} /> Comment</button><span>{likedPosts.alex ? 13 : 12} likes</span></div>
      </article>
      <article className="feed-post text-post">
        <header className="post-author"><div className="chat-avatar avatar-small" style={{ '--avatar': contacts[1].color }}>DC</div><div><strong>Design Circle</strong><span>3 hr ago · <span className="public-post">✦</span></span></div><button aria-label="More post options" onClick={() => notify('Post options')}>···</button></header>
        <p>Small reminder from the team: the first draft doesn’t have to be the final draft. Keep making things. ✨</p>
        <div className="post-actions"><button className={likedPosts.design ? 'liked' : ''} onClick={() => setLikedPosts((previous) => ({ ...previous, design: !previous.design }))}><span>♥</span> {likedPosts.design ? 'Liked' : 'Like'}</button><button onClick={() => notify('Comments opened')}><Icon name="chat" size={15} /> Comment</button><span>{likedPosts.design ? 39 : 38} likes</span></div>
      </article>
    </main>}

    {tab === 'profile' && <main className="screen profile-screen">
      <div className="profile-topline"><h1>jamie.d</h1><span className="profile-page-label">Profile</span><button className="profile-menu" onClick={() => notify('Profile options')} aria-label="Profile options"><Icon name="more" size={21} /></button></div>
      <section className="profile-summary" aria-label="Profile">
        <div className="profile-avatar">JD</div>
        <div className="profile-stats">
          <div><strong>24</strong><span>posts</span></div>
        </div>
      </section>
      <div className="profile-bio"><strong>Jamie Davis</strong><p>Designer, photo collector, and coffee enthusiast.</p><span>Making little moments count ✨</span></div>
      <button className="profile-edit" onClick={() => notify('Profile editor opened')}>Edit profile</button>
      <div className="profile-grid-tab"><Icon name="grid" size={17} /><span>POSTS</span></div>
      <div className="profile-post-grid" aria-label="Posts">
        {profilePosts.map((post) => <button key={post.title} className="profile-post-tile" onClick={() => notify(post.title)} aria-label={post.title}>
          <img className="profile-post-photo" src={post.image} alt="" loading="lazy" decoding="async" /><span className="tile-caption">{post.mark}</span>
        </button>)}
      </div>
    </main>}

    {tab === 'settings' && <main className="screen">
      <div className="screen-heading"><div><span className="eyebrow">PREFERENCES</span><h1>Settings</h1></div></div>
      <SettingsOptions theme={theme} setTheme={setTheme} notify={notify} />
    </main>}

    <nav className="bottom-nav" aria-label="Main navigation">
      {[
        ['chat', 'chat', 'Chats'],
        ['feed', 'feed', 'Feeds'],
        ['profile', 'user', 'Profile'],
        ['settings', 'settings', 'Settings'],
      ].map(([key, icon, label]) => <button key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}><span className="nav-icon">{icon === 'bell' ? <span className="bell">●</span> : <Icon name={icon} size={20} />}</span><span>{label}</span></button>)}
    </nav>
    {newChatOpen && <div className="new-chat-modal" role="dialog" aria-modal="true" aria-label="Start a new chat">
      <section className="new-chat-sheet">
        <div className="sheet-grip" />
        <div className="sheet-heading"><h2>New chat</h2><button className="sheet-close" onClick={() => setNewChatOpen(false)} aria-label="Close">×</button></div>
        <label className="search-box new-chat-search"><Icon name="search" size={16} /><input value={newChatSearch} onChange={(e) => setNewChatSearch(e.target.value)} placeholder="Search people" autoFocus /></label>
        <div className="new-chat-list">
          {availableContacts.map((contact) => <button className="new-chat-person" key={contact.id} onClick={() => openChat(contact)}>
            <div className="chat-avatar" style={{ '--avatar': contact.color }}>{contact.initials}{contact.online && <i />}</div>
            <div><strong>{contact.name}</strong><span>{contact.handle}</span></div>
            <span className="new-chat-arrow">›</span>
          </button>)}
        </div>
      </section>
    </div>}
    {statusComposerOpen && <div className="status-overlay" onClick={(event) => event.target === event.currentTarget && setStatusComposerOpen(false)}>
      <form className="status-dialog" role="dialog" aria-modal="true" aria-labelledby="status-dialog-title" onSubmit={publishStatus}>
        <div className="sheet-heading"><h2 id="status-dialog-title">Add a status</h2><button className="sheet-close" type="button" onClick={() => setStatusComposerOpen(false)} aria-label="Close">×</button></div>
        <label className="status-label" htmlFor="status-draft">What’s on your mind?</label>
        <textarea id="status-draft" className="status-textarea" value={statusDraft} onChange={(event) => setStatusDraft(event.target.value)} maxLength={140} placeholder="Share a little moment..." autoFocus />
        <div className="status-dialog-footer"><span>{statusDraft.length}/140</span><div><button className="status-cancel" type="button" onClick={() => setStatusComposerOpen(false)}>Cancel</button><button className="status-share" type="submit" disabled={!statusDraft.trim()}>Share status</button></div></div>
      </form>
    </div>}
    {activeStatus && <div className="status-overlay" onClick={(event) => event.target === event.currentTarget && setActiveStatus(null)}>
      <section className="status-viewer" role="dialog" aria-modal="true" aria-label={`${activeStatus.name}'s status`}>
        <header className="status-viewer-header">
          <div className="status-avatar" style={{ '--avatar': activeStatus.color }}>{activeStatus.initials}</div>
          <div><strong>{activeStatus.name}</strong><span>{activeStatus.time}</span></div>
          <button className="sheet-close" onClick={() => setActiveStatus(null)} aria-label="Close status">×</button>
        </header>
        <p>{activeStatus.text}</p>
      </section>
    </div>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}

export default App;
