import './App.css'
import { FcSearch } from "react-icons/fc";
import { FaUserAlt } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa6";
function App() {

  return (
    <>
   <nav className="flex justify-around">
    <div className='logo mt-5'>
      <h1 className='cursive-text'>Ayani </h1>
    </div>
    <div className="nav-images mt-5">
     <FcSearch  className='inline ml-10 '/>
      <FaUserAlt  className='inline ml-10 ' />
      <FaCartArrowDown  className='inline ml-10 '  />
    </div>
   </nav>

    <header className="mt-20 flex justify-around">
      <div className='card-one'>
        <h1 className="font-bold mb-9 text-3xl">Summer Wears</h1>
      <p className='w-[340px] font-light'>hello everyome Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate, excepturi molestias animi minima nostrum culpa. Numquam voluptate eius dolorum maiores veniam facere aliquid minus rem optio! Non, ea! Deleniti, dolore!</p>
      <img src="https://plus.unsplash.com/premium_photo-1683140435505-afb6f1738d11?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="image 1" className='mt-5' />
      </div>
      <div className='card-one'>
        <h1 className="font-bold mb-9 text-3xl">Spring Wears</h1>
          <img src="https://plus.unsplash.com/premium_photo-1683140435505-afb6f1738d11?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="image 2" />
      <p className='w-[340px] font-light'>hello everyome Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate, excepturi molestias animi minima nostrum culpa. Numquam voluptate eius dolorum maiores veniam facere aliquid minus rem optio! Non, ea! Deleniti, dolore!</p>
      
      </div>
    </header>

    <section className="flex justify-around pt-20">
      <div className="flex flex-col justify-around items-start">
        <h1 className="font-bold mb-4 text-3xl">Winter Wears </h1>
        <p className='w-[340px] mb-5 font-light'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus, ipsa molestias. Ut earum qui quidem praesentium incidunt dolores at nulla, quasi voluptas corporis amet quia explicabo nostrum est ratione officia.</p>
        <button className='border border-[#AF7452] pt-2 pb-2 pl-5 pr-5'>Shop Now </button>
      </div>
      <img src="https://plus.unsplash.com/premium_photo-1683140435505-afb6f1738d11?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387" alt="image3" className='w-[300px] mb-8' />
    </section>

    <section className='flex justify-around items-center mt-20 p-10'>
      <div>
    <h1 className='font-bold mb-6'>Buy now,Pay Later </h1>
    <p className='font-thin w-56'>0% interest financial available pay after 30 days </p>
     <button className='border border-[#AF7452] pt-2 pb-2 pl-5 pr-5 mt-4'>Shop Now </button>
      </div>
      <div>
<h1 className='font-bold mb-6'>CashBack Points </h1>
    <p className='font-thin w-56'>your total cashback point is <h1 className='font-bold inline'>300</h1> points </p>
     <button className='border border-[#AF7452] pt-2 pb-2 pl-5 pr-5 mt-4'>Shop Now </button>
      </div>
      <div>
<h1 className='font-bold mb-6'>Online Payment </h1>
    <p className='font-thin w-56'>We currently accept all kind of payments cash/Online  </p>
     <button className='border border-[#AF7452] pt-2 pb-2 pl-5 pr-5 mt-4'>Pay Now </button>
      </div>
    </section>
</>
  )
}

export default App
