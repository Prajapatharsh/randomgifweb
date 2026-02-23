import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import Spinner from './spinner';
import useGif from '../hooks/useGif';


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


const Random = () => {

    const[gif,loading,fetchData]=useGif();

  return (
    <div className='random-container'>
      <h1 className='random-heading'> A Random Gif</h1>
      {
        loading ? (<Spinner/>) : ( <img src={gif} className='img-c1' />)
      }
     
      <button onClick={()=> fetchData()} className='random-button'>Generate</button>
    </div>
  )
}

export default Random
