import React from 'react';

function Form({handleNewGuess, status}) {
  const [guess, setGuess] = React.useState('');
  function  handleSubmit(event) {
    event.preventDefault();
    handleNewGuess(guess);
    setGuess('');
  }

  return (
    <form className="guess-input-wrapper"
          onSubmit = {handleSubmit}
      >
      <label htmlFor="guess-input">Enter guess:</label>
      <input id="guess-input" 
             type="text" value={guess}
             required
             disabled={status !== 'running'}
             minLength={5}
             maxLength={5}
             pattern="[a-zA-Z]{5}"
             title='5 letter word'
             onChange = { (event) => {
                const nextGuess = event.target.value.toLocaleUpperCase();
                setGuess(nextGuess);
            }}
      />
    </form>
  );
}

export default Form;
