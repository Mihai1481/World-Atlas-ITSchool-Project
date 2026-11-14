import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url, {
      headers: {
        Authorization: "Bearer rc_live_3aa96b49682a49daa6e5dd97ad6a6095",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setData(data);
      });
  }, [url]);

  return data;
}
