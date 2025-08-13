import React, { Component } from 'react'
import './Containerr.css'
import Header from '../Header/Header'
import Foodcont from '../Foodcont/Foodcont'
export default class Containerr extends Component {
  render() {
    return (
       <div className="all-container">
      {/* <!-- header start  --> */}
      <Header/>
      <Foodcont/>
      {/* <!-- header end  --> */}

      {/* <!-- all food items container start --> */}
     
      {/* <!-- all food items container start --> */}
    </div>
    )
  }
}
