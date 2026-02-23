import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import Spinner from './spinner';
import useGif from '../hooks/useGif';


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


const Tag = () => {

    const[tag,setTag]=useState('car')

    const[gif,loading,fetchData]=useGif(tag);

   
    function changeHandler(event) {
        setTag(event.target.value)
    }
  return (
    <div className='tag-container'>
      <h1 className='tag-heading'> Random {tag} Gif</h1>
      {
        loading ? (<Spinner/>) : ( <img src={gif} className='img-c1' />)
      }
     <input className='tag-input' 
     onChange={changeHandler} 
     value={tag }/>
      <button onClick={()=> fetchData(tag)} className='tag-button'>Generate</button>
    </div>
  )
}

export default Tag


