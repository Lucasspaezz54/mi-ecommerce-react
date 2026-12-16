import { useState, useEffect } from "react";
const useProduct =(url)=>{
    const [loading, setloading]=useState(true);
    const [product, setproduct]=useState([]);
    const [error, seterror]=useState(null);
    useEffect(()=>{
        const featchProduct =async()=>{
            try{const response=await fetch(url)
                if(!response.ok){
                    throw new Error('Error: no pudimos obtener los productos')
                }
                const data = await response.json()
                setproduct(data)
            }

            catch(err){
                seterror(err.message)
            }
            finally{
                setloading(false)
            }
        }
        featchProduct()
    }, [])
    return{loading,product,error}
}
export default useProduct