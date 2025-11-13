import React from 'react'
import WatchList from './WatchList'
import { Route, Routes } from "react-router-dom"
import Summary from './Summary'
import Orders from './Orders'
import Holding from './Holding'
import Positions from './Positions'
import Apps from './Apps'
import Funds from './Funds'


const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <WatchList />
            <div className="content">
                <Routes>
                    <Route exact path='/' element={<Summary />} />
                    <Route path='/orders' element={<Orders />} />
                    <Route path='/holdings' element={<Holding />} />
                    <Route path='/positions' element={<Positions />} />
                    <Route path='/funds' element={<Funds />} />
                    <Route path='/apps' element={<Apps />} />
                </Routes>
            </div>
        </div>
    )
}

export default Dashboard
