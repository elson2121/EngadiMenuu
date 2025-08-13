import React, { Component } from 'react'
import "./Foodcont.css"
import SingleFood from '../SingleFood/SingleFood'
import '../../assets/userData.js'
import { userData } from '../../assets/userData.js'
export default class Foodcont extends Component {
  render() {
     
    // console.log(userData);
    return (
       <div className="foods-container">
        {userData?.map((item,i)=>{
          const {img,title,price,desc,group}=item 
  return <SingleFood 
   key={i}
 imagelink={img}
 foodname= {title}
foodprice={price}
 fooddesc={desc}
 group={group}
 />
        })}
    
      </div>
    )
  }
}
