import React from 'react';
import './App.css';

function UserProfile({ avatar, username, email, isVerified }) {
  return (
<div>
      <img
        src={avatar}
        alt={username}
      />
      <h3>
        {username}
        {isVerified ? ' ✅' : ' Не подтвержден'}
      </h3>
      <p>{email}</p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <h1>Профили пользователей</h1>

      <UserProfile
        avatar="https://cdn1.flamp.ru/c4a9626c0b8d6e58357bd06febf17d4d.jpg"
        username="Анна Петрова"
        email="anna@1.com"
        isVerified={true}
      />

      <UserProfile
        avatar="https://avatars.mds.yandex.net/i?id=5808593dd8e4d3668b2718950b38c0c8_l-10263600-images-thumbs&n=13"
        username="Иван Сидоров"
        email="ivan@1.com"
        isVerified={false}
      />
    </div>
  );
}

export default App;