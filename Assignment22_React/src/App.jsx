import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Footer from './Footer'
import UserProfileCard from './UserProfileCard'
function App() {
  return (
    <div>
      <Header />
      <UserProfileCard />
      <Footer />
    </div>
  );
}

export default App
