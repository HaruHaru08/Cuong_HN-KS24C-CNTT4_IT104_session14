import React, { Component } from 'react'
import "./Bai8.css"

type User={
    email:string,
    password:string,
}
type InitialState={
    user:User,
    message:string,
}
export default class Bai8 extends Component<object,InitialState> {
    constructor(props:object){
        super(props)
        this.state={
            user:{
                email:"",
                password:"",
            },
            message:"",
        }
    }
    handleSubmit=(e:React.FormEvent)=>{
        e.preventDefault()
        const {email,password}=this.state.user;
        if(!email||!password){
            this.setState({message:"Email va mat khau khong duoc de trong"})
            return;
        }
        const users:User[]=JSON.parse(localStorage.getItem("users")||"[]")
        const found=users.find((user:User)=>user.email===email &&user.password===password)
        if(found){
            this.setState({message:"Dang nhap thanh cong"})
        }else{
            this.setState({message:"Dang nhap that bai"})
        }
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({user:{...this.state.user,[name]:value}})
    }
  render() {
    const {email,password}=this.state.user;
    const {message}=this.state
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h2>Dang Nhap</h2>
            <label htmlFor="">Email</label><br />
            <input type="email" name="email" value={email} onChange={this.handleChange}/><br />
            <label htmlFor="">Mat khau</label><br />
            <input type="text" name="password" value={password} onChange={this.handleChange} /><br />
            <button>Dang nhap</button>
        </form>
        <p>{message}</p>
      </div>
    )
  }
}
