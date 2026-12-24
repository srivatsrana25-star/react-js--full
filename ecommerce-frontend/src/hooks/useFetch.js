import { useEffect, useState } from 'react';

// request must accept an AbortSignal; it runs again when key changes
export default function useFetch(request, key) {
  const [state, setState] = useState({ data: null, error: '', loading: true });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: '', loading: true });

    request(controller.signal)
      .then((data) => setState({ data, error: '', loading: false }))
      .catch((err) => {
        if (!controller.signal.aborted) setState({ data: null, error: err.message, loading: false });
      });

    return () => controller.abort();
  }, [key]);

  return state;
}
