import React from 'react'
import Product from './Props/Product';
// import PracticeProps from './Props/PracticeProps'
// import Button from './Props/Button'
// import ContextHook from './hooks/Context/ContextHook'
// import StateHook from './hooks/StateHook'
// import ReducerHook from './hooks/ReducerHook'
// import EffectHook from './hooks/EffectHook'
// import RefHook from './hooks/RefHook'

const App = () => {
  const list = [
    {name:"Lip Gloss",price:250,category:"Makeup"},
    {name:"Ear buds",price:2500,category:"Electronics"},
    {name:"Stanely",price:1000,category:"Crockery"}
  ];
  function cart(){
    alert("Item Added Successfully")
  }
  // const skills = ["HTML","CSS","JS","React"]
  // function message(){
  //   alert("Details are submitted")
  // }
  // const user = "Anousha";
  return (
    <>
      {/* <StateHook/> */}
      {/* <ReducerHook/> */}
      {/* <EffectHook/> */}
      {/* <RefHook/> */}
      {/* <ContextHook />
      <User */}

      {/* <PracticeProps name="Anousha Ahmed" role="Full Stack Developer" isActive={true} skills={skills} />
      <Button label="Click me" onProfileClick={message}/> */}
      <Product list={list} addToCart={cart}/>
      {/* <Button label="Add to cart" addTocart={cart}/> */}
    </>
  )
}

export default App
