import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx'

function App() {
  return (
    <>
      <Navbar/>
      <ItemListContainer greeting="Lista de productos"/>
    </>
  )
}

export default App


