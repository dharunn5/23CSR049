import React from 'react'
import './Login.css'
function Login() {
    return(
        <>
        <div className='f1'>
        <h1>Login form</h1>
        <form>
            <input placeholder = "Enter name" id = "name" size="33"></input>
            <br></br><br></br>
            <input type = "Enter Password" placeholder = "Enter password"></input>
        </form>
        </div>

        </>
    )
}
export default Login


