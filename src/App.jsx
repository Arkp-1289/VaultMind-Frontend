import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import AppRoutes from './Routes/AppRoutes'
import './styles/GlobalStyles.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
       <AppRoutes />    
      </BrowserRouter>
    </>
  )
}

export default App
