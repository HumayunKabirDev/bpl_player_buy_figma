import { Suspense, useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Banner from './components/banner/Banner'
import Footer from './components/footer/Footer'
import NavBer from './components/Navber/NavBer'
import SelectedPlayer from './components/selectedPlayers/SelectedPlayer'
import AvailablePlayers from './components/availablePlayers/AvailablePlayers'

const fetchPlayers = async () => {
  const res = await fetch("/Players.json")
  return res.json();
}
const playerPromise = fetchPlayers();

function App() {

  const [toggle, setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(1000000)
  const [parchesPlayers, setParchesPlayers] = useState([])

  const removePlayer = (p) => {
    const filteredData = parchesPlayers.filter(ply => ply.id !== p.id)
    setParchesPlayers(filteredData)
    setAvailableBalance(availableBalance + parseInt(p.price.split("USD").join("")))
  }

  return (
    <>
      <NavBer availableBalance={availableBalance} />
      <Banner />

      <div className="max-w-[1140px] mx-auto flex justify-between items-center mt-20">
        <h1 className='text-2xl font-bold'>{toggle === true ? "Available Players" : `Selected Players(${parchesPlayers.length}/6)`}</h1>

        <div className="flex items-center text-gray-500 font-semibold">

          <button onClick={() => setToggle(true)} className={`py-2 px-5 border-[2px] border-r-0 border-gray-200 rounded-l-xl ${toggle === true ? "bg-[#E7FE29]" : ""}`}>Available</button>

          <button onClick={() => setToggle(false)} className={`py-2 px-5 border-[2px] border-l-0 border-gray-200 rounded-r-xl ${toggle === false ? "bg-[#E7FE29]" : ""}`}>Selected({parchesPlayers.length})</button>
        </div>
      </div>

      {
        toggle === true ? <Suspense fallback={<div className="flex justify-center items-center h-[50px]"> <span className="loading loading-dots loading-xl"></span>
        </div>}> <AvailablePlayers parchesPlayers={parchesPlayers} setParchesPlayers={setParchesPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayers> </Suspense> : <SelectedPlayer  setToggle={setToggle} removePlayer={removePlayer} parchesPlayers={parchesPlayers} />
      }
      <ToastContainer />
      <Footer />

      
    </>
  )
}

export default App
