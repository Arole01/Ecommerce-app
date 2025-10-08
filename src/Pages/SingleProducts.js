import axios from "axios";
import{ useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const SingleProduct = () => {
    const [product,setProduct] = useState({})
    const [related,setRelated] = useState([])
    const [getCategory, setGetCategory] = useState(true)
    const [loading, setLoading] = useState(true)
    const id = useParams()
    const BASE_URL = 'https://e-comm-vv07.onrender.com';


    useEffect(()=>{
        const fetchProduct = async()=>{
            try {
                setLoading(true)
                const response= await axios.get(`${BASE_URL} GET /products/getProductsByCategory/${categoryName}`);
    setProduct(response.data)

    if (!response.data.category || !response.data.category.name){
        setGetCategory(false)
        setRelated([])
        setLoading(false)
        return
    }

    setGetCategory(true)

    const categoryResponse = await axios.get(`${BASE_URL}/products/getProductsByCategory/:categoryname`);

    const filter = categoryResponse.data.filter((allItems)=>allItems._id != response.data._id)

    setRelated(filter)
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

            <div className="allproducts">
                <div className="product-card" key={product.id}>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <h3>#{product.price}</h3>
                    <img src={product.image} alt=""/>
                    <button className="btn">Buy</button>
                </div>
            </div>

            <h1>Related products</h1>
                <div className='related-products'>
                {loading ? (
                    <p>Loading related products</p>
                ) : related.length > 0 ? (
                related.map((items)=> (
                <div key={items._id}>
                    
                    <h2>{items.name}</h2>
                    <p>{items.description}</p>
                    <h3>${items.price}</h3>
                    <Link to={`/${items._id}`}><img src={items.image} alt=''></img></Link>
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