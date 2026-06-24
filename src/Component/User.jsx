import React, { useEffectEvent } from "react";
import { useState } from "react";

const User = ({name}) => {
  const [count]= useState(0)

useEffect(() => {
 
}, [])



  return (
    <div className="border-2 mx-40  py-20">
      <h1>Count: {count}</h1>
      <h1>Name: {name}</h1>
      <h2>Location: Sangmnaer</h2>
      <h3>Contact: @harshkharde</h3>
    </div>
  );
};

export default User;
