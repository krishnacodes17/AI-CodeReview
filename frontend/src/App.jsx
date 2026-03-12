import { useState , useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import prism from "prismjs"
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import axios from "axios"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";





function App() {
  const [count, setCount] = useState(0)
  const [code, setcode] = useState(`function sum(){
  return a+b
}`)

const [review, setreview] = useState(``)

  useEffect(()=>{
    prism.highlightAll()
  },[])



 async function reviewCode (){

 const response = await axios.post("http://localhost:3000/ai/get-review",{code})

//  console.log(response.data)
 setreview(response.data)
 }


  return (
    <>
       <main>
        <div className="left">
        <div className="code">
          <Editor 
          value={code}
          onValueChange={code => setcode(code)}
          highlight={code => prism.highlight(code, prism.languages.javascript  , "javascript")}
          padding={10}
          style={{
            fontSize:35,
            border:"1px solid , #000000",
            backgroundColor: "#2d2d2d",
            borderRadius:"5px",
            height:"100%",
            width:"100%",
            lineHeight:1.2,
            letterSpacing:1.8,
          }}

          
          
          
          />
        </div>
        <div onClick={reviewCode} className="review"> Review </div>
       </div>


       <div className="right">
         <Markdown
          rehypePlugins={[rehypeHighlight]}
         >{review}</Markdown>
       </div>
       </main>
    </>
  )
}

export default App

