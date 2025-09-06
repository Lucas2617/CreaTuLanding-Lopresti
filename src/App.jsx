import React from 'react';
import { useState } from 'react'
import NavBar from './NavBar'
import ItemListContainer from './ItemListContainer'

function App() {

  const mensaje = "¡Bienvenido a nuestra tienda!"

  return (

    <div>
      <ItemListContainer greeting={mensaje} />
        <NavBar>
        </NavBar>
    </div>
    
  )
}

export default App
