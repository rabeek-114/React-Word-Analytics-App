import { useState } from "react";
import Stats from "./Stats";
import Textarea from "./Textarea";

export default function Container() {
  const [character, setCharacter] = useState(0);
  const [word, setWord] = useState(0);
  const [facebook, setFB] = useState(0);
  const [insta, setInsta] = useState(100);
  return (
    <main className="container">
      <Textarea setCharacter={setCharacter} setWord={setWord} setFB={setFB} setInsta={setInsta} insta={insta} />
      <Stats  character={character} word={word} facebook={facebook} insta={insta}  />
    </main>
  )
}
