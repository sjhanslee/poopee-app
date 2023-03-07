import { useCallback, useState } from 'react';

const useToggle = (initialState = false) => {
  const [state, setState] = useState<boolean>(initialState);
  // console.log('🎛🎛🎛 useToggle INIT_STATE:', initialState, 'STATE:', state);

  // Define and memorize toggler function in case we pass down the component,
  // This function change the boolean value to it's opposite value
  const toggle = useCallback(() => {
    // console.log('🎛⭐️🎛 useToggle toggle useCallback');
    setState((prevState) => !prevState);
  }, []);

  return [state, toggle] as const; // * need 'as const' to prevent TypeScript from inferring a union type
};

export default useToggle;
