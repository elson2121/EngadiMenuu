import React, { Component } from 'react'
import './SingleFood.css'
export default class SingleFood extends Component {
  render() {
    let {imagelink,foodname,foodprice,fooddesc,group}=this.props
    return (
      <div className="single-food">
          <div className="img">
            <img src={ imagelink}
             
            />
          </div>
          <div className="title-price">
            <h3>{foodname}</h3>
            <p>{foodprice}</p>
            {/* /display the group if extis only  */}
            {group &&<p>Group:{group}</p>}
          </div>
          <div className="food-desc">
            {fooddesc}
          </div>
        </div>
    ) }}