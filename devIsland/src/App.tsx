
import React from "react"
import Amazon from "./components/AmazonComp"
import { ColorComponent } from "./components/ColorComponent"
const App = () => {

  const userName = "Amara"
  const greeting = (name) => `Hello, ${userName}! Welcome to Dev Island.`
  const userInfo = {
    name: "Amara",
    age: 25,
    occupation: "Medical Doctor",
    location: "USA"
  }

  // Inline Style object
  const inlineStyle: React.CSSProperties = {
    color: "blue",
    fontSize: "18px",
    textAlign: "center",
    margin: "20px 0"
  }

  const fullStyle: React.CSSProperties = {
    color: "purple",
    fontSize: "18px",
    textAlign: "center",
    margin: "20px 0"
  }




  return (
    <div style={fullStyle}>
      {/* passing strings with quotes */}
      <img 
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="Dev Island"
        width="600"
      />
      <h3>Welcome to Dev Island</h3>
      {/* Referencing a variable*/}
      <p> Your name is: {userName}</p>
      <p>{greeting(userName)}</p>

      <h4>User Information:</h4>
      <p>Age: {userInfo.age}</p>
      <p>Occupation: {userInfo.occupation}</p>
      <p>Location: {userInfo.location}</p>

      <Amazon />
      <ColorComponent color="green">This is a green paragraph.</ColorComponent>
      <ColorComponent color="blue">This is a blue paragraph.</ColorComponent>
      <ColorComponent color="red">This is a red paragraph.</ColorComponent>

      <h1 style={inlineStyle}>Let's Get Started!</h1>

    </div>
  )
}

export default App
