
export default function Cards({plugin}) {
  return (
    <div>
        <div className='w-full'>
            <img className="w-full h-120 mb-2 rounded-lg" src={plugin.img} alt="" />
        </div>
        <h2 className="text-[20px]">{plugin.title}</h2>
        <p className="text-[#489DFF]">${plugin.price}</p>
        <button className="mt-4 bg-[#489DFF] px-12.5 py-4 rounded-lg text-white">Buy</button>
    </div>
  )
}
