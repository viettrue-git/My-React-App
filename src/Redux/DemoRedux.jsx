import { Provider, useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import store from "./Store";

function DemoRedux() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <Provider store={store}>
      <div>
        <h1>Giá trị thực tế : {count}</h1>
      </div>
      <button onClick={() => dispatch({ type: "INCREMENT" })}> + </button>;
    </Provider>
  );
}

export default DemoRedux;
