import { useState, useEffect } from "react";
import "./Home.css"
import axios from 'axios'
import { Link } from 'react-router-dom'

export const Home = () => {
    const BASE_URL = 'https://e-comm-vv07.onrender.com';
    const [products,setProducts]=useState([])
    const [category,setCategory]=useState("")
    const [err,setErr] = useState("")
    const [loading,setLoading] =useState(true)

    useEffect(()=>{

        const fetchProduct=async()=>{

            try {
                


                const response = await.
            }
        }
    })
}