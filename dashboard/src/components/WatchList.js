import React,{useState} from 'react'

import { watchlis } from '../data/data'
import {BarChart, BarChartOutlined, KeyboardArrowDown,KeyboardArrowUp, MoreHoriz} from '@mui/icons-material'
import {Tooltip,Grow} from '@mui/material'

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input type="text" name='search' id='search' placeholder='Search eg:infy, bse, nifty fut weekly, gold mcx' className='search' />
        <span className='counts'>{watchlis.length} / 50</span>
      </div>
      <ul className='list'>
        {watchlis.map((stock,index)=>{
          return(
          <WatchListItem stock={stock} key={index}/>
          )
        })}
      </ul>
    </div>
  )
}

export default WatchList


const WatchListItem=({stock})=>{
  const [showWatchlistActions, setshowWatchlistActions]=useState(false)

  const handleMouseEnter=(e)=>{
    setshowWatchlistActions(true)
  }

  const handleMouseExit = (e) => {
    setshowWatchlistActions(false)
  }

  return(
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className='percent'>{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down"/> 
          ) : (<KeyboardArrowUp className="down"/>)}
          <span className='price'>{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListAction uid={stock.name}/>}
    </li>
  )
}

const WatchListAction=({uid})=>{
  return (
    <span className='actions'>
      <span><Tooltip title="Buy (B)" placement='top' arrow ><button className='buy'>Buy</button></Tooltip>
        <Tooltip title="Sell (S)" placement='top' arrow ><button className='sell'>Sell</button></Tooltip>
        <Tooltip title="Analytics (A)" placement='top' arrow ><button className='action'><BarChartOutlined className='icon' /> </button></Tooltip>
        <Tooltip title="More" placement='top' arrow ><button className='btn' TransitionComponent={Grow}><MoreHoriz className='icon' /></button></Tooltip>
      </span>
    </span>
  )
}