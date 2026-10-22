import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Home from './components/Home'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />
    <Route path='/team-builder' ></Route>
    <Route path='/pokemon/:name' />
  </Route>,
)

const router = createBrowserRouter(routes)

export default router
