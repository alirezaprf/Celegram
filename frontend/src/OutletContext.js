import React, { createContext, useContext, useState } from 'react';

const OutletContext = createContext();

export const OutletProvider = ({ children }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <OutletContext.Provider value={{ selectedItem, setSelectedItem }}>
      {children}
    </OutletContext.Provider>
  );
};

export const useOutletContext = () => useContext(OutletContext);
