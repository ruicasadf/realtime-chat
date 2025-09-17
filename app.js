const { useState, useEffect, useContext, createContext, useRef } = React;

// Global Context for app state
const ChatContext = createContext();

// Initial data
const initialData = {
  users: [
    {
      id: 1,
      name: "John Doe",
      username: "john_doe",
      email: "john@example.com",
      avatar: "",
      online: true
    },
    {
      id: 2,
      name: "Jane Smith",
      username: "jane_smith",
      email: "jane@example.com",
      avatar: "",
      online: true
    },
    {
      id: 3,
      name: "Bob Johnson",
      username: "bob_johnson",
      email: "bob@example.com",
      avatar: "",
      online: false
    },
    {
      id: 4,
      name: "Alice Brown",
      username: "alice_brown",
      email: "alice@example.com",
      avatar: "",
      online: true
    },
    {
      id: 5,
      name: "Charlie Davis",
      username: "charlie_davis",
      email: "charlie@example.com",
      avatar: "",
      online: true
    }
  ],
  channels: [
    {
      id: 1,
      name: "General",
      description: "General discussion",
      creator: 1,
      participants: [1, 2, 3, 4, 5],
      created_at: "2025-01-01T10:00:00Z",
      messages: [
        {
          id: 1,
          user_id: 1,
          content: "Welcome to the General channel!",
          timestamp: "2025-01-01T10:00:00Z"
        },
        {
          id: 2,
          user_id: 2,
          content: "Hello everyone!",
          timestamp: "2025-01-01T10:05:00Z"
        }
      ]
    },
    {
      id: 2,
      name: "Random",
      description: "Random conversations",
      creator: 2,
      participants: [1, 2, 4],
      created_at: "2025-01-01T11:00:00Z",
      messages: [
        {
          id: 3,
          user_id: 2,
          content: "This is the random channel",
          timestamp: "2025-01-01T11:00:00Z"
        }
      ]
    }
  ]
};

// Login Component
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username && username.trim().length > 0) {
      setIsLoading(true);
      
      // Add small delay to show loading state
      setTimeout(() => {
        onLogin(username.trim());
        setIsLoading(false);
      }, 100);
    } else {
      alert('Пожалуйста, введите ваше имя пользователя');
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <h1>Добро пожаловать в Sibers Chat</h1>
        <p>Введите ваше имя пользователя для начала общения</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Введите ваше имя пользователя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              disabled={isLoading}
            />
          </div>
          <button 
            type="submit" 
            className="btn btn--primary btn--full-width"
            disabled={isLoading || !username.trim()}
          >
            {isLoading ? 'Подключение...' : 'Присоединиться к чату'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Create Channel Modal
function CreateChannelModal({ isOpen, onClose, onCreateChannel }) {
  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (channelName.trim()) {
      onCreateChannel({
        name: channelName.trim(),
        description: description.trim()
      });
      setChannelName('');
      setDescription('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Создать новый канал</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Название канала</label>
            <input
              type="text"
              className="form-control"
              placeholder="Введите название канала"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label className="form-label">Описание (необязательно)</label>
            <textarea
              className="form-control"
              placeholder="Введите описание канала"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              Создать канал
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// User Search Modal
function UserSearchModal({ isOpen, onClose, onAddUser }) {
  const { users, currentChannel } = useContext(ChatContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (searchTerm.trim()) {
      const results = users.filter(user => 
        !currentChannel.participants.includes(user.id) &&
        (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
         user.username.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchTerm, users, currentChannel]);

  const handleAddUser = (user) => {
    onAddUser(user);
    setSearchTerm('');
    setSearchResults([]);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Добавить пользователей</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="form-group">
          <input
            type="text"
            className="form-control"
            placeholder="Поиск пользователей по имени или email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map(user => (
              <div key={user.id} className="search-result-item">
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="search-result-info">
                  <p className="search-result-name">{user.name}</p>
                  <p className="search-result-email">{user.email}</p>
                </div>
                <button 
                  className="btn btn--primary add-user-btn"
                  onClick={() => handleAddUser(user)}
                >
                  Добавить
                </button>
              </div>
            ))}
          </div>
        )}
        {searchTerm && searchResults.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <p>Пользователи не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Channel List Component
function ChannelList({ onCreateChannel }) {
  const { channels, currentChannel, setCurrentChannel } = useContext(ChatContext);
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="sidebar sidebar-left">
      <div className="sidebar-header">
        <h3>Каналы</h3>
        <button 
          className="add-channel-btn"
          onClick={() => setShowCreateModal(true)}
          title="Создать канал"
        >
          +
        </button>
      </div>
      <div className="sidebar-content">
        {channels.map(channel => (
          <div
            key={channel.id}
            className={`channel-item ${currentChannel?.id === channel.id ? 'active' : ''}`}
            onClick={() => setCurrentChannel(channel)}
          >
            <span className="channel-prefix">#</span>
            <span className="channel-name">{channel.name}</span>
            {channel.messages.length > 2 && currentChannel?.id !== channel.id && (
              <span className="unread-count">{channel.messages.length - 2}</span>
            )}
          </div>
        ))}
      </div>
      <CreateChannelModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateChannel={onCreateChannel}
      />
    </div>
  );
}

// Message Component
function Message({ message, isOwn, user }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`message ${isOwn ? 'own' : ''}`}>
      <div className="message-avatar">
        {user?.name?.charAt(0).toUpperCase() || 'U'}
      </div>
      <div className="message-content">
        <div className="message-header">
          <span className="message-author">{user?.name || 'Неизвестный пользователь'}</span>
          <span className="message-time">{formatTime(message.timestamp)}</span>
        </div>
        <p className="message-text">{message.content}</p>
      </div>
    </div>
  );
}

// Message Input Component
function MessageInput({ onSendMessage }) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { currentUser, setTypingUsers, typingUsers } = useContext(ChatContext);
  const typingTimeoutRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
      setIsTyping(false);
      // Remove from typing users
      if (setTypingUsers && currentUser) {
        setTypingUsers(prev => prev.filter(id => id !== currentUser.id));
      }
    }
  };

  const handleTyping = (value) => {
    setMessage(value);
    
    if (value.trim() && !isTyping && setTypingUsers && currentUser) {
      setIsTyping(true);
      setTypingUsers(prev => [...prev.filter(id => id !== currentUser.id), currentUser.id]);
    }
    
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set new timeout to stop typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      if (setTypingUsers && currentUser) {
        setTypingUsers(prev => prev.filter(id => id !== currentUser.id));
      }
    }, 1000);
  };

  return (
    <div className="message-input-container">
      <form className="message-input-form" onSubmit={handleSubmit}>
        <textarea
          className="message-input form-control"
          placeholder="Введите сообщение..."
          value={message}
          onChange={(e) => handleTyping(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          rows={1}
        />
        <button type="submit" className="btn btn--primary send-btn">
          Отправить
        </button>
      </form>
    </div>
  );
}

// Messages List Component
function MessagesList() {
  const { currentChannel, users, currentUser, typingUsers = [] } = useContext(ChatContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentChannel?.messages, typingUsers]);

  if (!currentChannel) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">💬</div>
        <h3>Выберите канал</h3>
        <p>Выберите канал из списка слева, чтобы начать общение</p>
      </div>
    );
  }

  const getUser = (userId) => users.find(u => u.id === userId);
  const typingUsersList = typingUsers.filter(id => id !== currentUser?.id).map(id => getUser(id)).filter(Boolean);

  return (
    <div className="messages-container">
      {currentChannel.messages.length === 0 ? (
        <div className="welcome-message">
          <h3>Добро пожаловать в #{currentChannel.name}!</h3>
          <p>Это начало вашего общения в данном канале.</p>
        </div>
      ) : (
        currentChannel.messages.map(message => (
          <Message
            key={message.id}
            message={message}
            user={getUser(message.user_id)}
            isOwn={message.user_id === currentUser?.id}
          />
        ))
      )}
      
      {typingUsersList.length > 0 && (
        <div className="typing-indicator">
          <span>
            {typingUsersList.map(user => user.name).join(', ')} печата{typingUsersList.length > 1 ? 'ют' : 'ет'}
          </span>
          <div className="typing-dots">
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
}

// User List Component
function UserList({ onAddUser, onRemoveUser }) {
  const { currentChannel, users, currentUser } = useContext(ChatContext);
  const [showUserSearch, setShowUserSearch] = useState(false);

  if (!currentChannel) return null;

  const channelUsers = currentChannel.participants.map(id => users.find(u => u.id === id)).filter(Boolean);
  const isCreator = currentChannel.creator === currentUser?.id;

  return (
    <div className="sidebar sidebar-right">
      <div className="sidebar-header">
        <h3>Участники ({channelUsers.length})</h3>
        {isCreator && (
          <button 
            className="btn btn--sm btn--primary"
            onClick={() => setShowUserSearch(true)}
            title="Добавить пользователей"
          >
            +
          </button>
        )}
      </div>
      <div className="sidebar-content">
        {channelUsers.map(user => (
          <div key={user.id} className="user-item">
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
              {user.online && <div className="online-indicator"></div>}
            </div>
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <p className="user-status">{user.online ? 'В сети' : 'Не в сети'}</p>
            </div>
            {isCreator && user.id !== currentUser?.id && (
              <button
                className="remove-user-btn"
                onClick={() => onRemoveUser(user)}
                title="Удалить пользователя"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      
      <UserSearchModal
        isOpen={showUserSearch}
        onClose={() => setShowUserSearch(false)}
        onAddUser={onAddUser}
      />
    </div>
  );
}

// Chat Area Component
function ChatArea({ onSendMessage }) {
  const { currentChannel } = useContext(ChatContext);

  return (
    <div className="chat-area">
      <div className="chat-header">
        <div className="chat-title">
          <h2>#{currentChannel?.name || 'Выберите канал'}</h2>
          {currentChannel?.description && (
            <span className="participant-count"> - {currentChannel.description}</span>
          )}
        </div>
        {currentChannel && (
          <span className="participant-count">
            {currentChannel.participants.length} участни{currentChannel.participants.length === 1 ? 'к' : currentChannel.participants.length < 5 ? 'ка' : 'ков'}
          </span>
        )}
      </div>
      
      <MessagesList />
      
      {currentChannel && (
        <MessageInput onSendMessage={onSendMessage} />
      )}
    </div>
  );
}

// Main Dashboard Component
function Dashboard() {
  const { 
    channels, 
    setChannels, 
    currentChannel, 
    setCurrentChannel, 
    currentUser,
    users,
    setUsers
  } = useContext(ChatContext);

  // Set default channel
  useEffect(() => {
    if (!currentChannel && channels.length > 0) {
      setCurrentChannel(channels[0]);
    }
  }, [channels, currentChannel, setCurrentChannel]);

  // Sync current channel with updated channels data
  useEffect(() => {
    if (currentChannel) {
      const updatedChannel = channels.find(c => c.id === currentChannel.id);
      if (updatedChannel && updatedChannel !== currentChannel) {
        setCurrentChannel(updatedChannel);
      }
    }
  }, [channels, currentChannel, setCurrentChannel]);

  const handleSendMessage = (content) => {
    if (!currentChannel || !currentUser) return;

    const newMessage = {
      id: Date.now() + Math.random(),
      user_id: currentUser.id,
      content: content,
      timestamp: new Date().toISOString()
    };

    // Update channels with new message
    setChannels(prev => {
      const updated = prev.map(channel => 
        channel.id === currentChannel.id 
          ? { ...channel, messages: [...channel.messages, newMessage] }
          : channel
      );
      return updated;
    });

    // Simulate real-time messages from other users occasionally
    if (Math.random() < 0.3) {
      setTimeout(() => {
        const otherUsers = users.filter(u => 
          u.id !== currentUser.id && 
          currentChannel.participants.includes(u.id) &&
          u.online
        );
        
        if (otherUsers.length > 0) {
          const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];
          const responses = [
            "Согласен!",
            "Интересная мысль 🤔",
            "Хорошая идея",
            "Понятно, спасибо",
            "А что думаете об этом?",
            "Отлично!",
            "Можете рассказать подробнее?"
          ];
          
          const responseMessage = {
            id: Date.now() + Math.random() + 1,
            user_id: randomUser.id,
            content: responses[Math.floor(Math.random() * responses.length)],
            timestamp: new Date().toISOString()
          };

          setChannels(prev => prev.map(channel => 
            channel.id === currentChannel.id 
              ? { ...channel, messages: [...channel.messages, responseMessage] }
              : channel
          ));
        }
      }, 1000 + Math.random() * 3000);
    }
  };

  const handleCreateChannel = ({ name, description }) => {
    const newChannel = {
      id: Date.now(),
      name: name,
      description: description,
      creator: currentUser.id,
      participants: [currentUser.id],
      created_at: new Date().toISOString(),
      messages: []
    };

    setChannels(prev => [...prev, newChannel]);
    setCurrentChannel(newChannel);
  };

  const handleAddUser = (user) => {
    if (!currentChannel) return;

    setChannels(prev => prev.map(channel => 
      channel.id === currentChannel.id 
        ? { 
            ...channel, 
            participants: [...channel.participants, user.id],
            messages: [
              ...channel.messages,
              {
                id: Date.now() + Math.random(),
                user_id: user.id,
                content: `${user.name} присоединился к каналу`,
                timestamp: new Date().toISOString()
              }
            ]
          }
        : channel
    ));
  };

  const handleRemoveUser = (user) => {
    if (!currentChannel) return;

    setChannels(prev => prev.map(channel => 
      channel.id === currentChannel.id 
        ? { 
            ...channel, 
            participants: channel.participants.filter(id => id !== user.id),
            messages: [
              ...channel.messages,
              {
                id: Date.now() + Math.random(),
                user_id: user.id,
                content: `${user.name} покинул канал`,
                timestamp: new Date().toISOString()
              }
            ]
          }
        : channel
    ));
  };

  // Simulate users going online/offline
  useEffect(() => {
    const interval = setInterval(() => {
      setUsers(prev => prev.map(user => ({
        ...user,
        online: Math.random() > 0.2 // 80% chance to be online
      })));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [setUsers]);

  return (
    <div className="chat-app">
      <ChannelList onCreateChannel={handleCreateChannel} />
      <ChatArea onSendMessage={handleSendMessage} />
      <UserList onAddUser={handleAddUser} onRemoveUser={handleRemoveUser} />
    </div>
  );
}

// Main App Component
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialData.users);
  const [channels, setChannels] = useState(initialData.channels);
  const [currentChannel, setCurrentChannel] = useState(null);
  const [typingUsers, setTypingUsers] = useState([]);

  const handleLogin = (username) => {
    // Create or find user
    let user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    
    if (!user) {
      user = {
        id: Date.now(),
        name: username,
        username: username.toLowerCase().replace(/\s+/g, '_'),
        email: `${username.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        avatar: '',
        online: true
      };
      setUsers(prev => [...prev, user]);
    } else {
      // Update user status to online
      setUsers(prev => prev.map(u => 
        u.id === user.id ? { ...u, online: true } : u
      ));
    }
    
    setCurrentUser(user);
  };

  const contextValue = {
    currentUser,
    users,
    setUsers,
    channels,
    setChannels,
    currentChannel,
    setCurrentChannel,
    typingUsers,
    setTypingUsers
  };

  return (
    <ChatContext.Provider value={contextValue}>
      {currentUser ? <Dashboard /> : <Login onLogin={handleLogin} />}
    </ChatContext.Provider>
  );
}

// Render the application
ReactDOM.render(<App />, document.getElementById('root'));