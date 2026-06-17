import React from 'react'

const Loginform = () => {
  return (
    <>

    <h1>Formtask</h1>
    <form>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name"/>
        <br/>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password"/>
        <br/>
        <label htmlFor="password">ConfirmPassword:</label>
        <input type="password" id="password" name="password"/>
        <br />
        <button type="submit">Submit</button>
        
        </form>
        </>
   
  )
}

export default Loginform