import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppLayout from './layouts/AppLayout'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'
import RedirectLink from './pages/RedirectLink'
import UrlProvider from './context'
import RequireAuth from './components/requireAuth'
import LinkPage from './pages/LinkPage'

const route = createBrowserRouter([
  {
    element: <AppLayout/>,
    children:[
      {
        path: '/',
        element: <LandingPage/>
      },
      {
        path: '/dashboard',
        element: <RequireAuth>
          <Dashboard />
        </RequireAuth>
      },
      {
        path: '/auth',
        element: <Auth />
      },
      {
        path: '/link/:id',
        element: <RequireAuth>
          <LinkPage />
        </RequireAuth>

      },
      {
        path: '/:id',
        element: <RedirectLink/>
      }
    ]
  }
])
function App() {
  return (
    <UrlProvider>
      <RouterProvider router={route} />
    </UrlProvider>
  );
}

export default App
