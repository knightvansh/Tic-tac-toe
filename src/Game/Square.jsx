

import React from 'react'

const Square = (props) => {
  return (
    <div 
    onClick={props.onClick}
    
    style={{border:"1px solid",height:"100px",width:'100%',display:'flex', justifyContent:"center",
        alignItems:"center",
    }}
    className='square'>

   <h5>{props.value}</h5>
    </div>
  )
}

export default Square



// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/knightvansh/Tic-tac-toe.git
// git push -u origin main
