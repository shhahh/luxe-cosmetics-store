import { useCart } from '../CartContext';
import { useMemo } from 'react'; // Hook 6: useMemo

export default function Cart() {
  const { cart, dispatch } = useCart();

  // useMemo: Total price tabhi calculate hoga jab cart change hoga
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  const handlePayment = () => {
    const upiId = "yourname@okicici"; // <--- Apni UPI ID yahan dalo
    const name = "Cosmetic Store";
    const amount = total;
    
    // UPI Intent URL (Mobile par click karte hi PhonePe/GPay khul jayega)
    const upiUrl = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR`;
    
    if (total > 0) {
      window.location.href = upiUrl;
    } else {
      alert("Cart empty hai boss!");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? <p>Cart is empty.</p> : (
        <div>

        {cart.map((item, idx) => (
  <div key={idx} className="flex flex-col md:flex-row items-center gap-6 border-b border-gray-100 pb-10">
    {/* Product Image */}
    <img src={item.img} className="w-24 h-32 md:w-32 md:h-44 object-cover rounded-sm" />
    
    <div className="flex-1 text-center md:text-left">
      <h3 className="text-lg font-serif uppercase tracking-widest text-gray-900">{item.name}</h3>
      <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-[0.2em] leading-relaxed max-w-sm mx-auto md:mx-0">
        {item.desc}
      </p>
      <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
        <span className="text-sm font-bold tracking-widest text-black">INR {item.price}.00</span>
        {item.oldPrice && (
          <span className="text-xs text-gray-300 line-through tracking-widest">INR {item.oldPrice}.00</span>
        )}
      </div>
    </div>
    
    <button onClick={() => dispatch({type: 'REMOVE', id: item.id})} className="text-[9px] uppercase tracking-widest font-bold text-red-300 hover:text-red-600 transition">Remove</button>
  </div>
))}

          <div className="mt-12 mb-10 p-6 bg-[#fcfcfc] border border-dashed border-gray-200">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
              <span className="text-gray-400 italic">Member Discount Applied</span>
              <span className="text-pink-600">- INR 2,500.00</span>
            </div>
          </div>
          
          <div className="mt- text-2xl font-bold">Total: ₹{total}</div>
          
          {/* Payment Button */}
         <button
                  onClick={handlePayment}
                  className="w-full bg-black text-white py-4 text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-gray-800 transition shadow-xl">
                  Proceed to UPI Payment 💳
          </button>
        </div>
      )}
    </div>
  );
}