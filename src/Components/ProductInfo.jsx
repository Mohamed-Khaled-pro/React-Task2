export default function ProductInfo({ data, setData }) {
  const handleDelete = (id) => {
    let newData = data.filter((e) => e.id !== id);
    setData(newData);
  };
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-10">
      {data.map((e) => (
        <div
          key={e.id}
          className="bg-gray-900 text-gray-50 relative border-2 border-white"
        >
          <button
            onClick={() => handleDelete(e.id)}
            className="absolute top-0 right-0 bg-red-500  text-white flex justify-center items-center px-3 text-2xl m-2 rounded-full opacity-40 cursor-pointer"
          >
            X
          </button>
          <div>
            <img src={e.imageUrl} className="w-full h-80" />
          </div>
          <div className="h-60 w-full p-5">
            <h1 className="font-bold text-xl text-shadow-sm">{e.name}</h1>
            <h4 className="font-bold text-lg text-gray-400 text-wrap p-2 mt-4">
              {e.description}
            </h4>
            <h1 className="absolute bottom-0 m-10 font-bold text-xl text-gray-100 text-end">
              {e.price} {e.currency}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
}
