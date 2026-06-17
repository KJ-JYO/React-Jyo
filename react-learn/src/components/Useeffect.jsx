import React from 'react'

const Useeffect = () => {
    const [count,setCount]=React.useState(0)
    React.useEffect(()=> {console.log("Use effect is active")},[count])
  return (
    <>
    <h1>UseEffect</h1>
    <h2>Count:{count}</h2>
    <button onClick={() => setCount(count+1)}>ADD</button></>
    
  )
}

export default Useeffect