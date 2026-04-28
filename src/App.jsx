import React from 'react'
import Layout from './components/Layout'
import Home from './components/Home'
import About from './components/About'
import Profile from './components/Profile'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Fetch data;
const profileData = async () => {
  const response = await fetch(`https://api.github.com/users/anshucodes-25`)

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub profile")
  }

  return await response.json()

}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: "profile",
        element: <Profile />,
        loader: profileData
      }
    ]
  }
])





const App = () => {
  return <RouterProvider router={router}/>
}

export default App