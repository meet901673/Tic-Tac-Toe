import { useState } from "react";

export default function Player({name,symbol,onchange,active}){
   let [editplayer,seteditplayer]=useState(name);
   const [editing,setEditing]=useState(false);
   let player=<label>{editplayer}</label>;

   if(editing==true){
    player=<input type="text" value={editplayer} name="player" onChange={inputchange} />
   }

    function handleclick(){
    setEditing((editing)=>!editing);
    // console.log(editing);
    onchange(editplayer,symbol);
    }

    function inputchange(){
        // console.log(event.target.value);
        seteditplayer(event.target.value);
        
    }
    console.log("hehehe", handleclick);
    
    
    return<li className={active==true ? 'active' : ''}>
        {player}    <span>   {symbol} </span>
        <button onClick={()=>handleclick()}>{editing==true ? 'Save' :' Edit'}</button>
    </li>
}