
import { Suspense } from 'react'
import './App.css'
import AvailablePlayer from './assets/components/AvailablePlayer/AvailablePlayer'
import Navbar from './assets/components/NavBar/Navbar'
import SelectedPlayer from './assets/components/SelectedPlayer/SelectedPlayer'


const fetchPlayers = async () => {
  const res = await fetch('/players.json')
  return res.json()
}


function App() {
  const playerPromise = fetchPlayers();


  return (
  
     <>
     <Navbar></Navbar>
     <Suspense fallback={<span class="loading loading-spinner loading-xl"></span>}><AvailablePlayer playerPromise={playerPromise}></AvailablePlayer></Suspense>
     <SelectedPlayer></SelectedPlayer>

     </>
  )
}

export default App
