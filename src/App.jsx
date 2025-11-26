import { Component } from "react";
import Navbar from "./components/Navbar";
import Contant from "./components/Contant";
import Product from "./components/Product";




export default class App extends Component{

  render(){
    return <>
    <Navbar />
    <Contant />
    {/* <Product /> */}
    
    </>
  }
}