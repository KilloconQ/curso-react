import { giphyApi } from '../api/giphy.api';

import type { Gif } from '../interfaces/gif.interface';
import type { GiphyResponse } from '../interfaces/giphy.response';

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
  if (query.trim().length === 0) {
    return [];
  }

  try {
    const url = `/search`;
    const response = await giphyApi<GiphyResponse>(url, {
      params: {
        q: query,
        limit: 10,
      },
    });

    const transformedResponse = response.data.data.map((gif) => ({
      id: gif.id,
      title: gif.title,
      url: gif.images.original.url,
      width: Number(gif.images.original.width),
      height: Number(gif.images.original.height),
    }));

    return transformedResponse;
  } catch (error) {
    console.error(error);
    return [];
  }
};
