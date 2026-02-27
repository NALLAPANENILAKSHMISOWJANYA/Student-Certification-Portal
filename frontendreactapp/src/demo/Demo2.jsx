import React, { useState } from 'react'

export default function Demo2()
{
    // flag is state object and setFlag is a function to modify the flag value
    const [flag, setFlag] = useState(false)

    function change()
    {
        setFlag(!flag)
    }

  return (
    <div>
        <h1>Conditional Rendering</h1>
        <button onClick={change}>Change</button> <br></br>
        {
            // writing javascript code so {}
            //true - klu, flase - klef
            //intially flag is false so it prints false,change click true
            //change give !flag, now we change klu to klef so many times
            flag? <b>KLU</b> : <b>KLEF</b>
        }
    </div>
  )
}
