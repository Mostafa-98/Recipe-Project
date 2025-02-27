import axios from "axios"
import { RotatingLines } from "react-loader-spinner"
import { useQuery } from "react-query"
import { NavLink, useParams } from "react-router-dom"



const ProductDetails = () => {

  const { id } = useParams()

  async function getProductDetails() {
    return await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  }

  const { data, isLoading } = useQuery(`/productdetails/${id}`, getProductDetails)

  if (isLoading) return <div className="h-screen bg-[#1A56DB] flex flex-wrap justify-center items-center">
    <RotatingLines
      visible={true}
      height="96"
      width="96"
      color="red"
      strokeWidth="5"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
      wrapperStyle={{}}
      wrapperClass=""
    />


  </div>
  return (

    <>
      <div className="p-4 ">
        <div className="flex   flex-wrap p-4   border-gray-200 border-dashed rounded-lg dark:border-gray-700">
          <div className="md:w-1/4">
            {data?.data?.meals?.[0]?.strCategory && <h1 className=" text-3xl font-bold" style={{ fontFamily: 'Pacifico, cursive' }}>{data.data.meals[0].strCategory}</h1>}
            {data?.data?.meals?.[0]?.strMealThumb && <img src={data.data.meals[0].strMealThumb} className="w-full rounded-3xl p-2 " alt="" />}
            <div className="flex flex-wrap justify-around mt-3">
              <NavLink style={{ fontFamily: 'Pacifico, cursive' }} to={data?.data?.meals?.[0]?.strSource ?? '#'} className="text-white bg-blue-700 hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5  text-center">
                <i className="fa-solid fa-globe"></i> Source
              </NavLink>
              <NavLink style={{ fontFamily: 'Pacifico, cursive' }} to={data?.data?.meals?.[0]?.strYoutube ?? '#'} className="text-white bg-red-700 hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5  text-center">
                <i className="fa-brands fa-youtube"></i> Youtube
              </NavLink>
            </div>
          </div>
          <div className="md:w-1/2 h-auto  ">
            {data?.data?.meals?.[0]?.strInstructions && <p className=" w-[80%] m-auto rounded-full" style={{ fontFamily: 'Pacifico, cursive' }}>{data.data.meals[0].strInstructions}</p>}
          </div>
          <div className="md:w-1/4">


            <div style={{ fontFamily: 'Pacifico, cursive' }} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700">
              <h5 className="mb-4 text-xl  text-black font-bold dark:text-gray-400"> Ingridents</h5>
              <hr />
              <div className="flex flex-col items-baseline text-gray-900 dark:text-white">
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient1}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure1}</p>
                </div>
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient2}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure2}</p>
                </div>
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient3}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure3}</p>
                </div>
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient4}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure4}</p>
                </div>
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient5}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure5}</p>
                </div>
                <div className="flex flex-row flex-wrap  w-full justify-between mb-3 ">
                  <p>{data?.data?.meals?.[0]?.strIngredient6}</p>
                  <p>{data?.data?.meals?.[0]?.strMeasure6}</p>
                </div>
              </div>
              
            </div>

          </div>
        </div>


      </div>

    </>
  )
}

export default ProductDetails