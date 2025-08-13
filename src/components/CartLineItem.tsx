import React, { memo, type ChangeEvent } from "react";
import type {
  CartItemType,
  ReducerAction,
  ReducerActionType,
} from "../context/CartProvider";

type PropsType = {
  item: CartItemType;
  dispatch: React.ActionDispatch<[action: ReducerAction]>;
  REDUCER_ACTIONS: ReducerActionType;
};

const CartLineItem = ({ REDUCER_ACTIONS, dispatch, item }: PropsType) => {
  const img = new URL(`../images/${item.sku}.jpg`, import.meta.url).href;

  const lineTotal = item.quantity * item.price;

  const highestQuantity = 20 > item.quantity ? 20 : item.quantity;

  const optionValues = [...Array(highestQuantity).keys()].map((i) => i + 1);

  const options = optionValues.map((val) => {
    return (
      <option value={val} key={`opt${val}`}>
        {val}
      </option>
    );
  });

  const onChangeQuantity = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch({
      type: REDUCER_ACTIONS.QUANTITY,
      payload: { ...item, quantity: Number(e.target.value) },
    });
  };

  const onRemoveFromCart = () =>
    dispatch({
      type: REDUCER_ACTIONS.REMOVE,
      payload: item,
    });

  const content = (
    <li className="cart__item">
      <img src={img} alt={item.name} />
      <div aria-label="Item Name">{item.name}</div>
      <div aria-label="Item Price">
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(item.price)}
      </div>
      <label htmlFor="itemQty" className="offscreen"></label>
      <select
        name="itemQty"
        id="itemQty"
        className="cart__select"
        value={item.quantity}
        aria-label="Item Quantity"
        onChange={onChangeQuantity}
      >
        {" "}
        {options}{" "}
      </select>

      <div className="cart__item-subtotal" aria-label="Line Item Subtotal">
        {" "}
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(lineTotal)}
      </div>
      <button
        className="cart__button"
        aria-label="Remove Item From Cart"
        title="Remove Item From Cart"
        onClick={onRemoveFromCart}
      >
        ❌
      </button>
    </li>
  );

  return content;
};

function areItemsEqual(
  { item: prevItem }: PropsType,
  { item: nextItem }: PropsType
) {
  return Object.keys(prevItem).every((key) => {
    return (
      prevItem[key as keyof CartItemType] ===
      nextItem[key as keyof CartItemType]
    );
  });
}

const MemoizedCartLineItem = memo(CartLineItem, areItemsEqual);

export default MemoizedCartLineItem;
