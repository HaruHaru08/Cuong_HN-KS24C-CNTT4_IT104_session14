import { Component } from 'react'

export default class Notification  extends Component {
    componentDidMount(): void {
        console.log("Component da duoc mount!");
    }
  render() {
    return (
      <div>
        Notification Component
      </div>
    )
  }
}
