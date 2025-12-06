import React, { createContext, useContext, useEffect, useState } from 'react'
import all_product from '../assets/all_product'

const RatingsContext = createContext()

const STORAGE_KEY = 'shop_ratings_v1'
const STORAGE_USER = 'shop_user_ratings_v1'

export function RatingsProvider({ children }){
  
  const [ratings, setRatings] = useState(() => {
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw) return JSON.parse(raw)
    }catch(e){}
    const map = {}
    all_product.forEach(p => {
      map[p.id] = { avg: p.rating || 0, count: p.ratingCount || 0 }
    })
    return map
  })


  const [userRatings, setUserRatings] = useState(() => {
    try{
      const raw = localStorage.getItem(STORAGE_USER)
      if(raw) return JSON.parse(raw)
    }catch(e){}
    return {}
  })

  useEffect(() => {
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings)) }catch(e){}
  }, [ratings])

  useEffect(() => {
    try{ localStorage.setItem(STORAGE_USER, JSON.stringify(userRatings)) }catch(e){}
  }, [userRatings])

  function getRating(id){
    return ratings[id] || { avg:0, count:0 }
  }

  function getUserRating(id){
    return userRatings[id] || 0
  }

 
  function submitRating(id, value){
    value = Number(value) || 0
    if(value < 1 || value > 5) return

    setRatings(prev => {
      const cur = prev[id] || { avg:0, count:0 }
      const prevUser = userRatings[id]

     
      if(prevUser && prevUser > 0){
        const total = (cur.avg * cur.count) - prevUser + value
        const newAvg = cur.count > 0 ? total / cur.count : value
        return { ...prev, [id]: { avg: Number(newAvg.toFixed(2)), count: cur.count } }
      }

 
      const newCount = cur.count + 1
      const newAvg = ((cur.avg * cur.count) + value) / newCount
      return { ...prev, [id]: { avg: Number(newAvg.toFixed(2)), count: newCount } }
    })

   
    setUserRatings(prev => ({ ...prev, [id]: value }))
  }

  return (
    <RatingsContext.Provider value={{ ratings, getRating, submitRating, getUserRating, userRatings }}>
      {children}
    </RatingsContext.Provider>
  )
}

export function useRatings(){ return useContext(RatingsContext) }
export default RatingsContext
