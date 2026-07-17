// import Galaxy from './Galaxy';
import Circular from './components/circular'
import Header from './components/header'
import Memories from './components/memories'
import SpotifyPlayer from './components/SpotifyPlayer'
import Logs from './components/Logs'


import './App.css'

const App = () => {
  return (
//     <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
//   {/* <Galaxy  */}
//     mouseRepulsion
//     mouseInteraction
//     density={2}
//     glowIntensity={0.1}
//     saturation={0}
//     hueShift={140}
//     twinkleIntensity={0.3}
//     rotationSpeed={0.1}
//     repulsionStrength={2}
//     autoCenterRepulsion={0}
//     starSpeed={0.3}
//     speed={1}
// />

<div className='bg-black min-h-screen px-4 py-8 flex flex-col items-center gap-8'>
  
  {/* Group 1: Spotify Player */}
  <div className="w-full max-w-sm border border-white/20 rounded-2xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-white/5">
    <Header text="SONG"/>
    <SpotifyPlayer />
  </div>

  {/* Group 2: Memories */}
  <div className="w-full max-w-sm border border-white/20 rounded-2xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-white/5">
    <Header text="Happy motmot"/>
    <Memories text="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque sed doloremque deleniti, libero quaerat nihil illo, accusantium perspiciatis aperiam odit natus amet cumque debitis in magni tenetur aperiam odit natus amet cumque debitis in magni tenetur ."/>
  </div>

  {/* Group 3: Gallery */}
  <div className="w-full max-w-sm border border-white/20 rounded-2xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-white/5">
    <Header text="Memories"/>
    <Circular/>
  </div>

  {/* Group 4: Relationship Logs */}
  <div className="w-full max-w-sm border border-white/20 rounded-2xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-white/5">
    <Header text="Our Journey"/>
    <Logs />
  </div>

</div>
// </div>

  )
}

export default App