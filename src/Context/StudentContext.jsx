import { createContext, useState } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {

  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => 
    {
    setFavourites((prev)=>
        [...prev,student]);
  };

  const removeFavourite = (id) => {
    setFavourites(
      favourites.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}