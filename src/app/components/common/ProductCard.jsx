
export default function ProductCard({data}) {
  //data.
  // let {title ,description,thumbnail,price}=data
  
  return (

      <> 
      {
        
        
        data ? <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={data.thumbnail}
        alt=""
        className="w-full h-52 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold">{data.title}{data.price}</h3>
        <p className="text-gray-600 text-sm mt-2">
            {data.description}
        </p>
        <button className="bg-brand bg-black p-3 text-white px-4 py-2 rounded">Read more</button>
      </div>
    </div> :
        <figure>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
        alt=""
        className="w-full h-52 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold">Product 1</h3>
        <p className="text-gray-600 text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>
        </figure>
        
        

      }
        </>



    
  );
}



