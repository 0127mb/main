import React from 'react'
import Header from './component/Header'
import './App.css'
import Left from './component/Left'
import Main from './component/Main'
import Footer from './component/Footer'
export default function App() {
  return (
<>

<header>
  <Header></Header>
</header>
<div className="main">
   <Main></Main>
<Left></Left>
</div>
<footer>
  <Footer></Footer>
</footer>
</>
  )
}
