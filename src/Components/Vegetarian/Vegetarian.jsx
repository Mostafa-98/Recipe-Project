
import axios from 'axios';

import { RotatingLines } from 'react-loader-spinner';
import { useQuery } from 'react-query';
import { NavLink } from 'react-router-dom';



const Vegetarian = () => {




    async function getAllProduct() {


        return await axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian")






    }


    const { isLoading, error, data, isFetching } = useQuery('products', getAllProduct)


    if (isLoading) {

        return <div className='h-screen bg-green-400 flex flex-wrap justify-center items-center'>
            <RotatingLines
                visible={true}
                height="96"
                width="96"
                color="grey"
                strokeWidth="5"
                animationDuration="0.75"
                ariaLabel="rotating-lines-loading"
                wrapperStyle={{}}
                wrapperClass=""
            />

        </div>
    }

    return (
        <>





            <div className="p-4 ">
                <div className="flex flex-wrap p-4 border-2  border-gray-200 border-dashed rounded-lg dark:border-gray-700">
                    {data?.data.meals.map((product, index) => (
                        <div key={index} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-2">
                            <div className="p-4 bg-white hover:shadow-xl group mb-5  hover:scale-105 duration-300 transition-all  shadow-md rounded-lg dark:bg-gray-800">
                                <img src={product.strMealThumb} alt={product.strMeal} className=" group-hover:rotate-[360deg] duration-700 transition-all  rounded-full w-full" />
                                <h3 style={{ fontFamily: 'Pacifico, cursive' }} className="text-2xl text-center mb-5 mt-2">{product.strMeal.split(" ").splice(0, 3).join(" ")}</h3>
                                <NavLink to={`/productdetails/${product.idMeal} `} className=" block text-center w-full  bg-[#919D36] border rounded-2xl p-2 mt-2">Recipe</NavLink>
                            </div>
                        </div>
                    ))}
                </div>
            </div>









        </>
    )
}

export default Vegetarian