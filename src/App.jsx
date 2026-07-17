// import Galaxy from './Galaxy';
import Circular from './components/circular'
import Header from './components/header'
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

<div className='bg-black min-h-screen '>
  <Header />
  <Circular/>

</div>
// </div>

  )
}

export default App