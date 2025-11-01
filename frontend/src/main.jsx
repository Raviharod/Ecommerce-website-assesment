import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import './style.css'
import App from './App.jsx'
import Home from './pages/Home/Home.jsx'
import Signup from './pages/signup/Signup.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children:[
      {
        path:"/",
        element:<Home />
      }
    ]
  },
  {
    path:"/signup",
    element:<App />,
    children:[
      {
        path:"/signup",
        element:<Signup />
      }
    ]
  },
 
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </StrictMode>,
)
