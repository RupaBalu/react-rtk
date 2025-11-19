import logo from './logo.svg';
import './App.css';
import Purchase from './Components/Purchase';
import Cart from './Components/Cart';
import Total from './Components/Total';
import Login from './Components/Login';
// import PurchaseCl from './Components/PurchaseCl';

function App() {
  return (
    <div className='main-container'>
      {/* <PurchaseCl /> */}
      <Login />
      <Purchase />
      <Cart />
      <Total />
    </div>
  );
}

export default App;
