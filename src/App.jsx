import { useEffect, useState } from "react";
import useFetch from "./utils/useFetch";
import shuffleCharacters from "./utils/shuffleCharacters";

import "./App.css";

import Card from "./components/Card/Card";

const rickAndMortyUrl = "https://rickandmortyapi.com/api/character";

function App() {
  const { data, isLoading, error } = useFetch(rickAndMortyUrl);
  const [characters, setCharacters] = useState([]);
  const [charactersClicked, setCharactersClicked] = useState(new Set());
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    setCharacters(data);
  }, [data]);

  if (isLoading) {
    return <p>Loading data...</p>;
  }

  if (!characters.length) {
    return <p>No characters yet...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  const handleClick = (characterId) => {
    const hasCharacterId = charactersClicked.has(characterId);
    const randomizedCharacters = shuffleCharacters([...characters]);

    setCharacters(randomizedCharacters);

    if (hasCharacterId) {
      setCharactersClicked(new Set());
      return setScore(0);
    }

    setCharactersClicked((prevCharactersIds) =>
      new Set(prevCharactersIds).add(characterId)
    );

    setScore((prevScore) => {
      const nextScore = prevScore + 1;

      if (nextScore > bestScore) {
        setBestScore(nextScore);
      }

      return nextScore;
    });
  };

  return (
    <main>
      <section className="scoreCounter">
        <p>Score: {score}</p>
        <p>Best Score: {bestScore}</p>
      </section>
      <section className="mainArea">
        <h1>Rick and Morty Memory Game</h1>
        <div className="cardsContainer">
          {characters.map((character) => (
            <Card
              key={character.id}
              avatar={character.image}
              name={character.name}
              handleClick={() => handleClick(character.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
