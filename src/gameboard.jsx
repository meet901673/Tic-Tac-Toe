import { act, useState } from "react"


export default function Gameboard({ update, active, updateturns, board }) {

    return <ul id="gameboard" >
        {
            board.map((row, rowIndex) => {
                return <li key={rowIndex}>
                    <ul >
                        {
                            row.map((col, colIndex) => {
                                return <li key={colIndex}>
                                    <button onClick=
                                        // {()=>handleclick(rowIndex,colIndex)}>{col}</button>
                                        {() => updateturns(rowIndex, colIndex)} disabled={col != null}>{col}</button>
                                </li>
                            })
                        }
                    </ul>
                </li>
            })
        }
    </ul>
}