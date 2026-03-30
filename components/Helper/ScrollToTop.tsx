"use client"
import { ArrowUp } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const ScrollToTop = () => {

    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
      const toggleVisiblity = ()=>{
          if(window.scrollY > 300){
            setIsVisible(true)
          }else{
             setIsVisible(false)
          }
      }
      window.addEventListener("scroll", toggleVisiblity)
      return ()=> window.removeEventListener("scroll", toggleVisiblity)
    }, [])
    
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

  return (
    <div className="fixed bottom-4 right-4 animate-pulse">
       {
          isVisible && (
             <button className="bg-blue-700 text-white cursor-pointer rounded-full h-12 w-12 flex items-center justify-center focus:outline-none" onClick={scrollToTop}>
                 <ArrowUp />
             </button>
          )
       }
    </div>
  )
}

export default ScrollToTop
