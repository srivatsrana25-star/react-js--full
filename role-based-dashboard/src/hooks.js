import { useEffect, useState } from 'react';

export default function useApi(path) {
  const [state, setState] = useState({ data: null, error: '' });

  useEffect(() => {
    let active = true;
    fetch(import.meta.env.VITE_API_BASE_URL + path)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load data.');
        return res.json();
      })
      .then((data) => active && setState({ data, error: '' }))
      .catch((err) => active && setState({ data: null, error: err.message }));
    return () => { active = false; };
  }, [path]);

  return state;
}
