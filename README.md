# Memory Game

This project is part of the React Course of the Odin Project.

## Project Description

This is a memory game, where the UI displays several cards. User can click each and everyone of them. The goal of this game is to click as many cards as possible without repeating previously clicked cards. Whenever a user clicks a "new" card, the score updates. If the user clicks a previously clicked card, the score resets.

## Project Implementation Details

1. App should fetch images from an API.
2. They should be stored in state.
3. Computations should be derived from state, not from effects.
4. It should store score, best score, and previously clicked cards.

All of these was done by making use of a custom useEffect hook called useFetch. The hook fetches the data from the api, saves it to state and then all the needed computations are derived from the state, instead of altering it in every render.
Also, the score and best score is stored in state variables.
Only an extra useEffect is used in order to set the characters once they are ready.
