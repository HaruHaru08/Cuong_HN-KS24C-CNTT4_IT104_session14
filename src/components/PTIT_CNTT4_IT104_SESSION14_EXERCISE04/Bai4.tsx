import { Component } from 'react'

type Company={
    name:string;
}
export default class Bai4 extends Component<object,Company> {
   constructor(props:object){
    super(props);
    this.state={
        name:"Hoc code de di lam"
    }
   }
   update=()=>{
    this.setState({name:"Hoc code se thanh cong.Co len!!!"})
   }
   shouldComponentUpdate(): boolean {
        console.log("Gia tri sau khi bam submit: ",this.state.name)
       return false
   }
  render() {
    return (
      <div>
        <h2>Company: {this.state.name}</h2>
        <button onClick={this.update}>Change state</button>
      </div>
    )
  }
}
