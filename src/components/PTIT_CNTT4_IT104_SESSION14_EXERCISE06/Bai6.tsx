import React, { Component } from 'react'

type Gender={
    gender:string,
    selectedGender:string
}
export default class Bai6 extends Component<object,Gender> {
    constructor(props:object){
        super(props);
        this.state={
            gender:"",
            selectedGender: "",
        }
    }
    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        this.setState({gender:this.state.selectedGender});
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({selectedGender:e.target.value});
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <p>Gioi tinh: {this.state.gender}</p>
            <input type="radio" value={"Nam"} name="gender" onChange={this.handleChange}/> Nam <br />
            <input type="radio" value={"Nu"} name="gender" onChange={this.handleChange}/> Nu <br />
            <input type="radio" value={"Khac"} name="gender" onChange={this.handleChange}/> Khac <br />
            <button>Submit</button>
        </form>
      </div>
    )
  }
}
