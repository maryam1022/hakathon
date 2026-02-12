import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './Pages/Home'
import Layout from './Pages/Layout'
import Dashboard from './Pages/Dashboard'
import WriteArticle from './Pages/WriteArticle'
import BlogTitle from './Pages/BlogTitle'
import GenerateImages from './Pages/GenerateImages'
import RemoveBackground from './Pages/RemoveBackground'
import ReviewResume from './Pages/ReviewResume'
import Community from './Pages/Community'
import { useAuth } from '@clerk/clerk-react'
import { useEffect } from 'react'

const App = () => {
  const {getToken} = useAuth()

  useEffect(() => {
    getToken().then((token)=>console.log(token));
  }, [])
  return (
    <Routes>
      {/* Public Route */}
      <Route path='/' element={<Home />} />

      {/* AI Layout Routes */}
      <Route path='/ai' element={<Layout />}>
        <Route index element={<Dashboard />} />

        <Route path='write-article' element={<WriteArticle />} />
        <Route path='blog-titles' element={<BlogTitle />} />
        <Route path='generate-images' element={<GenerateImages />} />
        <Route path='remove-background' element={<RemoveBackground />} />
        
        <Route path='review-resume' element={<ReviewResume />} />
        <Route path='community' element={<Community />} />
      </Route>
    </Routes>
  )
}

export default App
