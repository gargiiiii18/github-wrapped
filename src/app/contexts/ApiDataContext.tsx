"use client"

import { createContext, useContext, useEffect, useState } from "react";
import { apiData } from "../../../types/githubRepo"

    interface ApIDataContextType {
        wrappedData : apiData | null;
        setWrappedData : (d: apiData | null) => void;
    }

    const ApiDataContext = createContext<ApIDataContextType | undefined>(undefined);

    export const ApiDataContextProvider = ({children} : {children: React.ReactNode}) => {
        const[wrappedData, setWrappedData] = useState<apiData | null>(null);


    // useEffect(() => {
    //  const fetchWrappedData = async() => {
    //      try {
    //         const response = await fetch("/api/wrapped")
    //         if(response.ok){
    //             const userWrappedData = await response.json();
    //             setWrappedData(userWrappedData);
    //         }
    //      } catch (error) {
    //         console.log(error);
    //      }
    //  } 
    //  fetchWrappedData();
    // }, []);

    
    // console.log(wrappedData);
    
  return (
    <ApiDataContext.Provider value={{wrappedData, setWrappedData}}>
        {children}
    </ApiDataContext.Provider>
  )
    }

export const useWrapped = () => {
    const ctx = useContext(ApiDataContext);
    if(!ctx) throw new Error("useWrapped must be inside ApiDataContextProvider");
    return ctx;
} 
