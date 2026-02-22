import { useState } from "react"

export default function Batsman() {

    let [runs, setRuns] = useState(0)

    const handleSingle = () => {
        let updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }

    const handleDouble =()=>{
        let updatedRuns = runs +2;
        setRuns(updatedRuns)
    }

    const handleFour = () => {
        let updatedRuns = runs + 4;
        setRuns(updatedRuns)
    }

    const handleSix = () => {
        let updatedRuns = runs + 6;
        setRuns(updatedRuns)
    }

    return (
        <div>
            <h3>Batsman: bangla</h3>
            <h1>score: {runs}</h1>
            <button onClick={handleSingle}>single</button>
            <button onClick={handleDouble}>double</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}