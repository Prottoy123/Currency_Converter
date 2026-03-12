import { useState,useEffect} from "react";


function useCurrencyInfo(currency) {
  const [data,setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(
      `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => {
        if (res && res[currency]) {
          setData(res[currency]);
        } else {
          setData({}); // ✅ fallback so Object.keys() never breaks
        }
      })
      .catch(() => setData({})); // ✅ handle errors safely
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
