import React from 'react'
import  BrowseHeader  from "./BrowseHeader";
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
<BrowseHeader/>
<Outlet/>

    </div>
  )
}

export default Layout