import { Outlet } from 'react-router'
import { Link } from 'react-router'


function App() {
  return (

    <div>
      <h1>Team Rockets recruitment center</h1>

      <div className='Team-button'>
    <Link to={`/team-builder`}><button>Your Team</button></Link>
    </div>

      <Outlet />
    </div>
    
    
  )
}

export default App
