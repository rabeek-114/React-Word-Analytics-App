import { useState } from "react"
import Warning from "./Warning";

export default function Textarea({setCharacter, setWord, setInsta, setFB, insta}) {
const [text, setText] = useState("");
const [showWarning, setWarning] = useState(false);
const [warningMessage, setWarningMessage] = useState("");

  const handleTextArea = (e) => {
    let newText = e.target.value;
    let newTextCount = newText.length;
    let newWordCount = newText.trim().split(/\s+/).length
    if(newText.includes("<script>")) {
      setWarning(true);
      setWarningMessage("No Script Tag Allowed..");
      newText = newText.replace("<script>", "");
    } else if(newText.includes("@")) {
      setWarning(true);
      setWarningMessage("No Special Characters Allowed..")
      newText = newText.replace("@", "");
    }
    setText(newText);
    setCharacter(newTextCount);
    setWord(newWordCount);
    setInsta(insta - 1);
    setFB(Math.floor(Math.random()*(999-100+1)+100));

  }
  return (
    <div className="textarea">
     <textarea
      value={text}
      placeholder="Enter Text"
      spellCheck="false"
      onChange={handleTextArea}/>
      {
        showWarning ?  <Warning warningMessage={warningMessage} /> : null
      }
     
    </div>
      
  )
}
