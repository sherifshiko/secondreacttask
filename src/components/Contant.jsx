import React, { Component } from 'react';
import Product from './Product';

export default class Contant extends Component {
  constructor() {
    super();
    this.state = {
      apiData: []
    }
  }

  componentDidMount() {
    fetch('https://api.escuelajs.co/api/v1/products')
      .then(response => response.json())
      .then(data => {
        this.setState({ apiData: data });
      })
  }

  render() {
    console.log(this.state.apiData);
    return (
      <>
        {this.state.apiData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9 overflow-hidden ">
            {this.state.apiData.map((product) => (
              <div className="md:col-span-1 " key={product.id}>
                <div className=''>
                  <img src={product.images[0]} className="w-52 m-auto" alt="card image" />
                </div>
                <div className=" p-4 text-center">
                  <h5 className="text-lg font-bold text-amber-50"> {product.title} </h5>
                  <p className="text-gray-600"> {product.description.slice(0,50)} </p>
                  <h6 className="text-xl font-bold text-emerald-500"> {product.price} $</h6>
                  <div className="flex justify-center p-1 space-x-2 mt-2">
                    <a href="#" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">View product</a>
                    <a href="#" className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded addBtns">add product to card</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  }
}
