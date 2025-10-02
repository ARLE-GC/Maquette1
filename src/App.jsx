import React from "react";



function App() {

  return (
   <div className="max-w-6xl mx-auto px-6 py-1">
    <div className="flex space-x-20">
      <div className="grid md:grid-cols-0 gap-10 items-center">
      <div>
        <h2 className="text-4xl font-bold leading-snug mb-4">Discover the<br/>beauty around<br/>the world</h2>
        <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet,<br/>
        consectetur adipiscing elit.<br/>
        Faucibus in libero risus semper<br/>
        habitant arcu.</p>
         <button className="px-5 py-2 bg-black text-white rounded-md hover:bg-gray-800">
         <a href="" >Get started</a>
      </button>
      </div>
     
    </div>
    <div class="flex py-19">
      
        <img src="./image/1.png" alt="Image 1" className="w-1/2 h-100 object-cover rounded-xl shadow translate-[-50px]"/>
        <img src="./image/2.png" alt="Image 2" className="w-1/2 h-100 object-cover rounded-xl shadow"/>
    </div>

    </div>
    <div className="grid md:grid-cols-3 gap-8 mt-1">
      <div>
        <span className="text-gray-400 font-semibold text-xl">01</span>
        <img src="./image/3.png" alt="" className="mt-3 w-full h-64 object-cover rounded-xl shadow"/>
      </div>
      <div>
        <span className="text-gray-400 font-semibold text-xl">02</span>
        <img src="./image/4.png" alt="" className="mt-3 w-full h-64 object-cover rounded-xl shadow"/>
      </div>
      <div>
        <span className="text-gray-400 font-semibold text-xl">03</span>
       <img src="./image/5.png" alt="" className="mt-3 w-full h-64 object-cover rounded-xl shadow"/>
      </div>
    </div>
   </div>
  )
}

export default App;
