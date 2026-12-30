import React from 'react'
import {BrowserRouter as Router , Routes , Route , NavLink , Navigate } from 'react-router-dom'
import Createpost from './pages/Createpost'
import Feed from './pages/Feed.jsx'

const App = () => {
  return (
    <Router>
      <nav className='navbar'>
        <NavLink to='/feed' className='navbar-brand'>Posts</NavLink>
        <div className='navbar-links'>
          <NavLink to='/feed'>Feed</NavLink>
          <NavLink to='/create-post'>Create Post</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path = '/' element={<Navigate to='/feed' replace />}/>
        <Route path = '/create-post' element={<Createpost/>}/>
        <Route path = '/feed' element={<Feed/>}/>
      </Routes>
    </Router>
  )
}

export default App
