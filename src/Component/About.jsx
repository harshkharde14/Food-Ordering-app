import User from "./User";
import {Component} from "react";
import UserClass from "./UserClass";

class About extends Component {
  constructor(props) {
    super(props);

    console.log("parent constructor");
  }

componentDidMount(){
 //console.log("parent did mount")
}

  render() {
   // console.log("parent render");

    return (
      <div>
        <h1> About page</h1>
        {/* <User name={"harsh kharde(function)"}/> */}
        <UserClass name={"harsh kharde(class)"} location={"sangmner (class)"} />
      </div>
    );
  }
}

export default About;
