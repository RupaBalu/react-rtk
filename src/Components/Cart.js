import { useDispatch, useSelector } from "react-redux";
// import { DELETE } from "../store/actions";

import { deleteItem } from "../store/productSlice";

const Cart = () => {
    const cart = useSelector((state) => state.pr.cartData);
    const loginDet = useSelector((state) => state.login.loginData);
    const dispatch = useDispatch();
    const deleteItem1 = (index, price) => {
        // dispatch({type: DELETE, payLoad: {index, price}})
        dispatch(deleteItem({index,price}));
    }
    return (
        <div className="sub-ctr">
            <h3>Cart Component: {loginDet}</h3>
            <hr />
            <ul>
                {cart.map((item, index) => (
                    <li onClick={() => deleteItem1(index, item.price)} key={index}>{item.price}</li>
                ))}
            </ul>
        </div>
    )
}
export default Cart;