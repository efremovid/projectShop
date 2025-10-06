// текущее значение глобального стейта
export function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_SHOW_MODAL":
      return {
        ...state,
        isShowModal: !state.isShowModal,
      };
    case "CLOSE_ALERT":
      return {
        ...state,
        alertText: "",
      };
    case "REMOVE_ORDER":
      return {
        ...state,
        orders: state.orders.filter((el) => el.id !== action.payload.id),
      };
      case "ADD_PRODUCTS": 
      return {
...state, products: action.payload

      }

    default:
      return state;
  }
}

// const fruit = {
//   apple: "red",
//   orange: "orange",
//   carrot: "orange",
// };

// const fruit2 = {
//   ...fruit,
//   apple: "green",
// };

// console.log(fruit2);

// const state = {
//   products: [],
//   isShowModal: true,
//   orders: [],
//   alertText: "",
// };

// const newState = { ...state, isShowModal: !state.isShowModal };
