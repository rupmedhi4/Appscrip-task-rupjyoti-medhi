"use client"
import './HeaderRow.css'
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu } from 'react-icons/fi'
import { IoLogoDribbble } from "react-icons/io"
import { useState } from 'react'


export default function HeaderRow() {


  return (
    <div className="header-top-wrapper">
      <div className="header-top-row">
        <div className="left">
          <FiMenu className="hamburger-icon" onClick={() => setShowNav(!showNav)} />
          <IoLogoDribbble className="logo-icon"/>
        </div>

        <div className="logo-middle">
          <span className="logo-text">LOGO</span>
        </div>

        <div className="right">
          <FiSearch className="icon"/>
          <FiHeart className="icon"/>
          <FiShoppingBag className="icon"/>
          <FiUser className="icon desktop-only"/>
          <span className="lang">ENG ▼</span>
        </div>
      </div>

      
    </div>
  )
}
