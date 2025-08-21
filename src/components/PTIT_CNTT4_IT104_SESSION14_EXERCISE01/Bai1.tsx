import { Component } from 'react'

type User={
    userName:string
}
export default class Bai1 extends Component<object,User> {
    constructor(props:object){
        super(props);
        this.state={
            userName:""
        }
    }
    componentDidMount(): void {
        this.setState({userName:"Pham Thanh Dat"})
    }
  render() {
    return (
      <div>
        <p>Ho va ten: {this.state.userName}</p>
      </div>
    )
  }
}
