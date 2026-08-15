import UserCard from "./components/UserCard";
import profile from "./assets/profile.jpg";
import parrot from "./assets/parrot.jpg"

function App() {
     

  return (
   <div className="container">
    <UserCard name="King Fisher" image={profile} style={{"border-radius":"10px"}}/>
    <UserCard name="Parrot" image={parrot} style={{"border-radius":"10px"}}/>
   </div>
  )
}

export default App
