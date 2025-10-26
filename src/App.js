import './App.css';

import { useEffect,useState } from 'react';

import axios from 'axios';

import Container from '@mui/material/Container';

function App() {
  const [products,setProducts]=useState([]);
  const [activeCategory,setActiveCategory]=useState("All Products");
  const[cart,setCart]=useState(JSON.parse(localStorage.getItem("cart"))||[]);

   useEffect(() => {
    axios
      .get(`${process.env.PUBLIC_URL}/products.json`)
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Failed to load JSON:", error);
      });
  }, []);


  const categories=[...new Set(products.map(p=>p.category))];
  const displayedProducts=activeCategory==="All Products"?products:products.filter((product)=>product.category===activeCategory)

  function handleClick(e){
    const button=e.target;
    const id=button.getAttribute("data-id");
    const title=button.getAttribute("data-title");
    const price=parseFloat(button.getAttribute("data-price"));

    let existing=cart.find((item)=>item.id===id);
    let updatedCart;

    if(existing){
      updatedCart=cart.map((item)=>
        item.id===id?{...item,quantity:item.quantity+1}:item
      )
    }else{
      updatedCart=[...cart,{id,title,price,quantity:1}];
    }
    setCart(updatedCart);
    localStorage.setItem("cart",JSON.stringify(updatedCart));
  }

  function handleDelete(e){
    const button=e.target;
    const id=button.getAttribute("data-id");

    let updatedCart=cart.filter((item)=>item.id!==id);
    setCart(updatedCart);
    localStorage.setItem("cart",JSON.stringify(updatedCart));
  }

  return (
    <div className="App">
      <h1>Products With Cart</h1>
      <Container maxWidth="lg">
        <nav>
          <ul id="navbar" style={{display:"flex",justifyContent:"center",alignItems:"center",marginBottom:"20px"}}>
            <li style={{padding:"10px",margin:"5px",cursor:"pointer",borderRadius:"6px",transition:".3s"}} onClick={()=>setActiveCategory("All Products")} className={activeCategory==="All Products"?"nav-item active":"nav-item"}>All Products</li>
            {categories.map((category,index)=>
              <li style={{padding:"10px",margin:"5px",cursor:"pointer",borderRadius:"6px",transition:".3s"}} key={index} onClick={()=>setActiveCategory(category)} className={activeCategory===category?"nav-item active":"nav-item"}>{category}</li>
           )}
          </ul>
        </nav>
        <div className='data' style={{display:"flex",gap:"15px",alignItems:"flex-start"}}>
          <div className='products' id="product-list" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",flex:1,gap:"15px"}}>
            {
              displayedProducts.map((product)=>
                <div key={product.id} className='product-card' style={{background:"white",padding:"20px",position:"relative",border:"1px solid #ddd", borderRadius:"6px"}}>
                  <span className='id' style={{position:"absolute" ,top:"10px",right:"10px",background:"#007bff",color:"white",padding:"2px 6px",borderRadius:"6px"}}>#{product.id}</span>
                  <img src={`${process.env.PUBLIC_URL}/imgs/${product.image}`} style={{maxWidth:"100px",display:"block",margin:"0 auto 20px"}} alt={product.title} />

                  <h2 style={{fontSize:"18px",margin:"0 0 10px"}}>{product.title}</h2>
                  <p className='description' style={{lineHeight:"1.5",height:"100px",color:"#666"}}>{product.description}</p>
                  <div className='info-container' style={{display:"flex",justifyContent:"space-between"}}>
                    <p className='price' style={{color:"#e63946",fontWeight:"bold",margin:"0 0 10px"}}>${product.price}</p>
                    <p className='amount' style={{color:"#666",margin:"0 0 10px"}}>
                       {
                        cart.find((item)=>item.id===product.id.toString())?.quantity||0
                       }
                    </p>
                  </div>
                  <button data-id={product.id} data-title={product.title} data-price={product.price} style={{display:"block",background:"#007bff",color:"white",cursor:"pointer",border:"none",borderRadius:"6px",padding:"5px 10px"}}
                  onClick={handleClick}
                  >Add To Cart</button>
                </div>
              )
            }
          </div>
          <div className='cart' id="cart" style={{padding:"20px",background:"white",borderTop:"1px solid #ddd",width:"300px",position:"sticky",top:"10px"}}>
            <h2 style={{margin:"0 0 10px",borderBottom:"2px solid #ccc"}}>Cart</h2>
            <ul className='cart-items' id="cart-items">
              {cart.map((item)=>
                <li key={item.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20PX"}}>
                  <div>
                    <h4 style={{margin:"0"}}>{item.title}</h4>
                    <span style={{color:"#666"}}>{item.price} x {item.quantity}</span>
                  </div>
                  <button data-id={item.id} className='delete-btn' onClick={handleDelete}
                  style={{background:"#e63946",color:"white",border:"none",borderRadius:"6px",padding:"6px 10px",cursor:"pointer"}}
                  >Delete</button>
                </li>
              )}
            </ul>
            <p className='cart-amount' style={{display:"flex",justifyContent:"space-between",margin:"0"}}>
              Total:<span className='total-money'>$<span className='cart-total' style={{fontWeight:"bold",color:"#009688"}}>
                {cart.reduce((sum,item)=>sum+item.price*item.quantity,0).toFixed(2)}
                </span></span>
            </p>
          </div>
        </div>
       </Container>
    </div>
  );
}

export default App;
