import React from 'react'

const Login = () => {
  return (
    <main className="min-h-screen flex justify-center items-center">
        <div className="form-container">
            <h1>Login Page</h1>

            <form>

                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' name='email' placeholder='Enter Your Email Address' />
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id='password' placeholder='Enter Your Password' />
                </div>
                <button className='button primary-button'>Button</button>
            </form>
        </div>
    </main>
  )
}

export default Login
