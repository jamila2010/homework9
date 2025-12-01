import { useContext } from "react"
import { Context } from "../context/Context"

export const useGlobalContext =()=>{
    const context=useContext(Context)

    if(!context){
        throw new Error ("useGlobalContext() must be used inside GlobalContextProvider() ")
    }

    return context
}