
import { Suspense } from 'react'
import './App.css'
import AvailablePlayer from './assets/components/AvailablePlayer/AvailablePlayer'
import Navbar from './assets/components/NavBar/Navbar'
import SelectedPlayer from './assets/components/SelectedPlayer/SelectedPlayer'
import frame from './assets/Frame.png'


const fetchPlayers = async () => {
  const res = await fetch('/players.json')
  return res.json()
}


function App() {
  const playerPromise = fetchPlayers();


  return (
  
     <>
     <Navbar></Navbar>
     <div className='max-w-[1200px] mx-auto'>
      <img src={frame}></img>
     </div>
     <div className='flex justify-between max-w-[1200px] mx-auto mt-4 items-center'>
      <h1 className='text-[20px] font-bold'>Available Players</h1>
      <div>
        <button className="btn btn-soft btn-primary">Available</button>
        <button className="btn btn-soft ">Selected(0)</button>

      </div>
      
     </div>
     <Suspense fallback={<span class="loading loading-spinner loading-xl"></span>}><AvailablePlayer playerPromise={playerPromise}></AvailablePlayer></Suspense>
     <SelectedPlayer></SelectedPlayer>

     </>
  )
}

export default App
