import React, { useState } from "react"
import { SiFacebook } from "react-icons/si"

export default function Login({ onAdd }) {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedPassword = password.trim()

    if (!trimmedName || !trimmedPassword) return

    onAdd({
      name: trimmedName,
      password: trimmedPassword,
    })

    setName("")
    setPassword("")
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="loginup">
        <h2 className="head">Instagram</h2>

        <div className="login">
          <input
            placeholder="Phone number, username, or email"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="password">
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn" type="submit">
          Log in
        </button>
      </form>

      <p>-------------------OR--------------------</p>

      <div>
        <h4 className="header">
          <SiFacebook /> Log in with Facebook
        </h4>

        <p className="para">Forgot password?</p>
        <br />
        <p>Don't have an account? Sign up</p>
      </div>
    </>
  )
}
