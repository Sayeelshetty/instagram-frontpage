import React, { useState } from "react"
import "./App.css"
import Login from "./Components/Login.jsx"

export default function App() {
  const [store, setStore] = useState([])

  const storage = (user) => {
    setStore((prev) => [...prev, { ...user, id: Date.now() }])
  }

  return (
    <>
      <Login onAdd={storage} />

      {/* DISPLAY USERS */}
      <div className="max-w-lg mx-auto mt-8 space-y-4">
        {store.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-xl shadow-md p-5 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Username</p>
                <p className="text-lg font-semibold text-gray-900">
                  {user.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Password</p>
                <p className="text-lg font-mono text-gray-700">
                  {user.password}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
