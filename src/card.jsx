import React from 'react'
import "./card.css"
export default function Card(props) {
  return (
    <div className="card">
        <p>{props.name}</p>
        <h1>{props.number}</h1>
        </div>
  )
}
