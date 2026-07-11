import { useState } from "react"
import { generateFizzBuzz } from "./utilities/generateFizzBuzz"


export default function App() {

  const [results, setResults] = useState<string[]>(generateFizzBuzz())
  

  return (
    <div className="fizzbuzz-grid">
      {results.map((result, index) => (
      <p key={index} className="fizzbuzz-item"> {result}</p>

      ))}
    </div>
  )
}