import React, { useState } from 'react'
import ProductInfo from '../Components/ProductInfo'

export default function Product() {
    const [data , setData]=useState([
  {
    id: 1,
    name: "Men's Classic White T-Shirt",
    price: 1150,
    currency: "EGP",
    description: "قميص تي شيرت كلاسيكي أبيض من القطن عالي الجودة.",
    imageUrl: "https://www.american-giant.com/cdn/shop/files/M2-2T-1-WH_30719.jpg?v=1710441344", 
  },
  {
    id: 2,
    name: "Men's Leather Jacket",
    price: 1350,
    currency: "EGP",
    description: "قميص تي شيرت كلاسيكي أبيض من القطن عالي الجودة.",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/61/3045801/1.jpg?7515", // مثال
  },
  {
    id: 3,
    name: "Men's White T-Shirt on Outdoors",
    price: 1400,
    currency: "EGP",
    description: "قميص أبيض في الهواء الطلق على موديل.",
    imageUrl: "https://m.media-amazon.com/images/I/41j3XzqpKlL._AC_.jpg", // مثال
  },
  {
    id: 4,
    name: "Men's Suits",
    price: 1560,
    currency: "EGP",
    description: " Good For Formal Meeting",
    imageUrl: "https://images-cdn.ubuy.co.in/67dd06c5a4c2f21f111c3b45-formal-suits-for-men-wedding-slim-fit-3.jpg", // مثال
  },
  {
    id: 5,
    name: "Men's Leather Jacket",
    price: 1300,
    currency: "EGP",
    description: "جاكيت جلد رجالي أنيق وعصري للمناسبات الخاصة.",
    imageUrl: "https://m.media-amazon.com/images/I/71njd-nlGJL._UY1000_.jpg",
  },
  {
    id: 6,
    name: "Formal Classic",
    price: 1620,
    currency: "EGP",
    description: "قميص أبيض أنيق مع جاكيت نيفي للمظهر الرسمي.",
    imageUrl: "https://images-cdn.ubuy.co.in/685b119b20bd7ec83a0482ba-men-shirts-formal-shirt-pocket-matching.jpg",
  },
  {
    id: 7,
    name: "Men's Formal Shirt",
    price: 2450,
    currency: "EGP",
    description: "قميص عملي مع جاكيت workwear للإطلالة العصرية.",
    imageUrl: "https://img.joomcdn.net/bcba8fad5fe4478ff566b670785dd6418a5c5683_original.jpeg",
  },
  {
    id: 8,
    name: "Smart Casual shirt ",
    price: 1250,
    currency: "EGP",
    description: "قميص مخطط مع جاكيت دنيم أو تويد، أنيق وعصري.",
    imageUrl: "https://tiimg.tistatic.com/fp/1/007/603/mens-regular-fit-full-sleeves-maroon-plain-pure-cotton-casual-wear-shirt-340.jpg",
  },
  
    ])
  return (
    <div className='flex flex-col justify-center items-center w-full'>
        <h1 className='text-5xl  font-bold text-gray-200 mt-10'>Products</h1>
        <ProductInfo data={data} setData={setData} />
    </div>
  )
}
