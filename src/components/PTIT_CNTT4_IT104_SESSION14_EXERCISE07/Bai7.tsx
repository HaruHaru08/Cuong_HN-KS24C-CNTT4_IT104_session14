import React, { Component,createRef } from 'react'
import "./Bai7.css"

type User={
    name:string,
    email:string,
    password:string,
    address:string,
}
type InitialState={
    user:User,
    message:string,
}
export default class Bai7 extends Component<object,InitialState> {
    nameInputRef:React.RefObject<HTMLInputElement|null>;
    constructor(props:object){
        super(props)
        this.state={
            user:{
                name:"",
                email:'',
                password:'',
                address:'',
            },
            message:'',
        };
        this.nameInputRef=createRef();
    }
    componentDidMount(): void {
       if(this.nameInputRef.current){
         this.nameInputRef.current.focus();
       }
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const{name,value}=e.target;
        this.setState({
            user:{...this.state.user,[name]:value}
        })
    }
    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const{name,email,password,address}=this.state.user;
        if(!name||!email||!password){
            this.setState({message:"Ten,Emai va Mat khau khong duoc de trong"});
            return
        }
        const users=JSON.parse(localStorage.getItem("users")||"[]");

        let checkEmail:boolean=false;
        for (const user of users) {
            if(user.email==email){
                checkEmail=true;
                break;
            }
        }
        if(checkEmail){
            this.setState({message:"Email da ton tai,vui long nhap email khac"});
            return;
        }
        const newUser={name,email,password,address};
        users.push(newUser);
        localStorage.setItem("users",JSON.stringify(users));
        this.setState({
           user:{
             name:"",
            email:"",
            password:"",
            address:"",
           },
           message:"Dang ky tai khoan thanh cong",
        })
        if(this.nameInputRef.current){
            this.nameInputRef.current.focus();
        }
    }
  render() {
    const {name,email,password,address}=this.state.user;
    const {message}=this.state;
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h2>Dang ky tai khoan</h2>
            <label htmlFor="">Ten sinh vien</label><br />
            <input type="text" name="name" value={name} onChange={this.handleChange} ref={this.nameInputRef} /><br />
            <label htmlFor="">Email</label><br />
            <input type="email" name="email" value={email} onChange={this.handleChange}/><br />
            <label htmlFor="">Mat khau</label><br />
            <input type="text" name="password" value={password} onChange={this.handleChange} /><br />
            <label htmlFor="">Dia chi</label><br />
            <input type="text" name="address" value={address} onChange={this.handleChange}/><br />
            <button>Dang ky</button>
        </form>
        <p>{message}</p>
      </div>
    )
  }
}
