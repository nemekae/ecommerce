import {Header} from "./components/Header/Header.jsx"
import {Title} from "./components/Title/Title.jsx"
import {PropertyList} from "./components/PropertyList/PropertyList.jsx"
import {Footer} from "./components/Footer/Footer.jsx"
import "./App.css"

function App() {
  
  return (
    <div className="App">
      <Header />
      <main>
        <Title />
        <PropertyList />
      </main>
      <Footer />
    </div>
  );
}

export default App
