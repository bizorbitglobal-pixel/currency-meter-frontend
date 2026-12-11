"use client";

import { useState } from "react";
import CurrencyList from "./CurrencyList";
import TopTradeSetupsNow from "./TopTradeSetupsNow";

export default function LiveMeterAndSetups() {
  const [currencies, setCurrencies] = useState([]);
  const [updatedAt, setUpdatedAt] = useState(null);

  return (
    <>
      <div className="max-w-6xl mx-auto w-full px-4 py-4 sm:py-6">
        <CurrencyList
          onDataChange={(items, time) => {
            setCurrencies(items);
            setUpdatedAt(time);
          }}
        />
      </div>

      <TopTradeSetupsNow currencies={currencies} updatedAt={updatedAt} />
    </>
  );
}