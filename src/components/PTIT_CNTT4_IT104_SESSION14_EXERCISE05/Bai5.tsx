import React, { Component } from 'react'
import "./Bai5.css"

type Ware={
    id:string,
    name:string,
    price:number,
    quantity:number,
}
type InitialState={
    ware:Ware,
}
export default class Bai5 extends Component<object,InitialState> {
constructor(props:object){
        super(props);
        this.state={
            ware:{
                id:"",
                name:"",
                price:0,
                quantity:0,
            }
        }
    }
    handleSumit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(this.state.ware);
        
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({
            ware:{...this.state.ware,[name]:value}
        })
    }
  render() {
    return (
      <div id='formAdd'>
         <form action="" onSubmit={this.handleSumit}>
        <h2>Thêm mới sản phẩm</h2>
        <label htmlFor="">Mã sản Phẩm</label><br />
        <input type="text" name="id" onChange={this.handleChange} /><br />
        <label htmlFor="">Tên sản phẩm</label><br />
        <input type="text" name="name" onChange={this.handleChange} /><br />
        <label htmlFor="">Giá</label><br />
        <input type="text" name="price" onChange={this.handleChange} /><br />
        <label htmlFor="quantity">Số lượng</label><br />
        <input type="number"max={100} min={0} name="quantity" onChange={this.handleChange} />
        <br /><button>Đăng Ký</button>
      </form>
      </div>
    )
  }
}
