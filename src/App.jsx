import { useState } from 'react'


function App() {
  const [BgColor, setBgColor] = useState('FFFFFF')
  

  function HexGenerator(){
    let RandomNumbers = 'ABCDEF0123456789'
    let result = ''

    for (let i=0;i<6;i++){
      let RandomGenerator = Math.floor(Math.random() * RandomNumbers.length)
      result+=RandomNumbers[RandomGenerator]
    }
    setBgColor(`#${result}`)
    console.log(result)
  }

  function RGBGeneratorFunc(){

    
      let r = Math.floor(Math.random() * 257)
      let g = Math.floor(Math.random() * 257)
      let b = Math.floor(Math.random() * 257)

      setBgColor(`rgb(${r},${g},${b})`)
  }


  function HSLColorGenerator(){
    let h = Math.floor(Math.random() * 361)
    let s = Math.floor(Math.random() * 101)
    let l = Math.floor(Math.random() * 101)

    setBgColor(`hsl(${h},${s}%,${l}%)`)
     

  }


  
    
  return (
   <>
    <div className="color w-screen h-screen p-2 " style={{backgroundColor:BgColor} }>
  
    <div className="Buttons flex flex-row justify-center gap-4 p-2">
    <button onClick={()=>HexGenerator()} className='border bg-amber-400 p-2  hover:scale-105 '>
      Hex Color
    </button>
    <button onClick={()=>RGBGeneratorFunc()} className='border bg-amber-400 p-2 hover:scale-105'>
      RGB Color
    </button>
    <button  onClick={()=>HSLColorGenerator()}  className='border bg-amber-400 p-2 hover:scale-105 '>
      Random Color
    </button>
    </div>

    <div className="displayAnnas text-center mt-30">

      <h1 class="font-roboto text-2xl">
        The Color is :   {BgColor}
        </h1>


    </div>
    
   

   </div>
   
   </>
  )
}

export default App
