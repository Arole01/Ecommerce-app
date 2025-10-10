import axios from "axios";
import{ useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const SingleProduct = () => {
    const [product,setProduct] = useState({})
    const [related,setRelated] = useState([])
    const [getCategory, setGetCategory] = useState(true)
    const [loading, setLoading] = useState(true)
    const {id} = useParams()
    const BASE_URL = 'https://e-comm-vv07.onrender.com';


    useEffect(()=>{
        const fetchProduct = async()=>{
            try {
                setLoading(true)
                const response= await axios.get(`${BASE_URL}/api/products/getProductsById/${id}`);
    setProduct(response.data)

    if (!response.data.category || !response.data.category.name){
        setGetCategory(false)
        setRelated([])
        
        return
    }

    const categoryName = response.data.category.name
    const categoryResponse = await axios.get(`${BASE_URL}/products/getProductsByCategory/${categoryName}`);

    const filter = categoryResponse.data.filter((item)=>item._id !== response.data._id)

    setRelated(filter)
    setGetCategory(true)

            } catch (error) {
                setGetCategory(false)
                setRelated([])
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()
    },[id])
    return(
        <section>
            <h1>Explore our collection of available products</h1>

            {loading ? (
      <p>Loading product...</p>
    ) : !product.name ? (
      <p>Product not found</p>
    ) :  (
            <div className="allproducts">
                <div className="product-card" key={product.id}>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <h3>#{product.price}</h3>
                    <img src={`${BASE_URL}${product.image}`} alt=""/>
                    <button className="btn">Buy</button>
                </div>
            </div>
            )}

            <h1>Related products</h1>
                <div className='related-products'>
                {loading ? (
                    <p>Loading related products</p>
                ) : related.length > 0 ? (
                related.map((item)=> (
                <div key={item._id}>
                    
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                    <h3>${item.price}</h3>
                    <Link to={`/${item._id}`}><img src={`${BASE_URL}${item.image}`} alt=''></img></Link>
                    <button className='btnn'>Buy</button>
                    <br/><br/>
                </div>
                ))
            ):(
                <p className="no-related">No related products in this category</p>
                )}
                </div>
        </section>
    )
}