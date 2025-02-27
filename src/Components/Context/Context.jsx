import axios from "axios";
import { createContext, useEffect, useState } from "react";



const context = createContext()



const ContextProvider = ({ children }) => {

    const [products, setProducts] = useState(null)


    async function getAllProduct() {
        try {

            const { data } = await axios.get("https://www.themealdb.com/api/json/v1/1/search.php?s=")



            setProducts(data.meals)



        } catch (error) {
            console.log(error);

        }

    }

    useEffect(function () {
        getAllProduct()
    }, [])
    return (
        <context.Provider value={{ products }}>
            {children}
        </context.Provider>
    )
}

export default ContextProvider