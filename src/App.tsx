import { useEffect, useState } from 'react'
import { Input } from 'antd'
import './App.css'

function App() {
  const [cipher, setCipher] = useState("")
  const [plain, setPlain] = useState("")
  const [cToP, setCToP] = useState(new Array<string>(26).fill("*"))
  const [charAnalyis, setCharAnalyis] = useState(new Array<number>(26).fill(0))
  const [charFreq, setCharFreq] = useState(new Map<string, number>())

  useEffect(() => {
    let curPlain = ""
    for (let i = 0; i < cipher.length; i++) {
      if(cipher[i] === " ") {
        curPlain += " "
        continue
      }
      const c = cipher[i]
      const index = c.charCodeAt(0) - 97
      if(index < 0 || index > 25) {
        curPlain += c
        continue
      }
      if(cToP[index] === undefined) {
        console.log(index + " is undefined, word is " + c)
      }
      curPlain += cToP[index]
    }
    setPlain(curPlain)
  }, [cipher, cToP])

  useEffect(() => {
    const newCharFreq = new Map<string, number>()
    for(let i = 0; i < cipher.length; i++) {
      const c = cipher[i]
      const index = c.charCodeAt(0) - 97
      if(index < 0 || index > 25) {
        continue
      }
      newCharFreq.set(c, (newCharFreq.get(c) || 0) + 1)
    }
    // newCharFreq.sort((e1, e2) => e2[1] - e1[1])
    setCharFreq(newCharFreq)
  }, [cipher])

  useEffect(() => {

  }, [cipher])

  return (
    <>
      <div>
        <Input.TextArea rows={4} value={cipher} onChange={(e) => setCipher(e.target.value)}/>
      </div>
      <br />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {cToP.map((c, i) => {
          const char = String.fromCharCode(i + 97)
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <label>{char}:</label>
              <input
                value={c}
                style={{ width: "30px", textAlign: "center" }}
                onChange={(e) => {
                  const newCToP = [...cToP]
                  newCToP[i] = e.target.value
                  setCToP(newCToP)
                }}
              />
            </div>
          )
        })}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "1rem" }}>
        {Array.from(charFreq)
          .sort((e1, e2) => e2[1] - e1[1])
          .map((e) => (
            <div key={e[0]} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ fontWeight: "bold" }}>{e[0]}:</span>
              <span>{e[1]}</span>
            </div>
          ))}
      </div>
      <div>{plain}</div>
    </>
  )
}

export default App
