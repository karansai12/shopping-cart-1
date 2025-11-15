import useLocalstorage from "../hooks/useLocalstorage"


const Counter = () => {
const [count,setCount] = useLocalstorage("count",0)
const handelOnAdd=()=>{
  setCount(count + 1)
}
const handelOnminus=()=>{
  if(count > 0){ setCount( count - 1)}
}

  return (
    <div>
      <button onClick={handelOnAdd}>+</button>
      {count}
      <button onClick={handelOnminus}>-</button>
    </div>
  )
}

export default Counter
