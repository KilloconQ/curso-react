import { useRef, useState } from 'react';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';
import type { Gif } from '../interfaces/gif.interface';

// const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
    gifsCache.current[term] = gifs;
  };

  const handleSearch = async (query: string) => {
    const queryTrimmed = query.trim().toLowerCase();
    if (!queryTrimmed.length) return;
    if (previousTerms.includes(queryTrimmed)) {
      setGifs(gifsCache.current[queryTrimmed]);
      return;
    }
    setPreviousTerms([queryTrimmed, ...previousTerms.slice(0, 7)]);
    const gifs = await getGifsByQuery(queryTrimmed);
    setGifs(gifs);

    gifsCache.current[queryTrimmed] = gifs;
  };

  return {
    //Properties
    gifs,
    previousTerms,

    //Actions
    handleSearch,
    handleTermClicked,
  };
};
