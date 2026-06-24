import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: {
        name: "amol",
      },
    };
  }

  async componentDidMount() {
    const response = await fetch("https://api.github.com/users/harshkharde14");

    const json = await response.json();

    console.log(json);

    this.setState({
      userInfo: json,
    });
  }

  render() {
    const { name, location, bio, avatar_url } = this.state.userInfo;

    return (
      <div className="border-2 mx-40 py-20">
        <img src={avatar_url} alt="" />
        <h1>Name: {name}</h1>
        <h1>Bio: {bio}</h1>
        <h2>Location: {location}</h2>
        <h3>Contact: @harshkharde</h3>
      </div>
    );
  }
}

export default UserClass;
