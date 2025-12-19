import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';

import Form from '../Form';
import GuessResults from '../GuessResults';
import WonBanner from '../WonBanner';
import LostBanner from '../LostBanner';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessList, setGuessList] = React.useState([])
  const [status, setStatus] = React.useState('running')

  function handleNewGuess(guess) {
    const newGuess = {
      guess,
      id: crypto.randomUUID(),
    };

    const nextGuessList = [...guessList, newGuess];
    setGuessList(nextGuessList);
    if (guess.toUpperCase() === answer) {
      setStatus('won')
    } else if (nextGuessList.length >= NUM_OF_GUESSES_ALLOWED) {
      setStatus('loss')
    }
  }

  return <>
    {status}
    <GuessResults guessList={guessList} answer={answer}/>
    <Form handleNewGuess={handleNewGuess} status={status}/>
    {status === 'won'&& (
      <WonBanner numOfGuesses={guessList.length}/>
    )}
    {status === 'loss' && (
      <LostBanner answer={answer}/>
    )}
  </>;
}

export default Game;
