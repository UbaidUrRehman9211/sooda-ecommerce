"use client"
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/common/ProductCard'
import axios from 'axios';

export default function product() {
  let [product,setProduct]=useState([])

  let getProduct=()=>{
    axios.get('https://dummyjson.com/products')
      .then((res)=>{
          setProduct(res.data.products)
      }
        
    )
  }

  useEffect(()=>{
      getProduct()
  },[])

  return (
    <div>
       <section className="py-10 bg-gray-100">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-center mb-10">
          Latest Products
        </h2>
    
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              
            {
              product.map((obj,index)=> <ProductCard key={index} data={obj}/>)
            }
              
            </div>
    
          </div>
        </section>


    </div>
  )
}




