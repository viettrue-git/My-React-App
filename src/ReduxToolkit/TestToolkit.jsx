import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { increment, decrement, addBy } from "./counterSlice";
function TestToolkit() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(addBy(5))}>+5</button>
      <h1>Giá trị thực tế : {value}</h1>
    </>
  );
}
export default TestToolkit;
