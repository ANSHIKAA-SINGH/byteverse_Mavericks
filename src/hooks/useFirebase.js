import { useState } from 'react';

export const useFirebase = () => {
  const [loading, setLoading] = useState(false);

  const performAction = async (action) => {
    setLoading(true);
    try {
      await action();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, performAction };
};
