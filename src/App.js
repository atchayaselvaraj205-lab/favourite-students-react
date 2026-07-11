import {BrowserRouter, Routes,Route} from "react-router-dom"
import Navbar from "./Components/Navbar";
import StudentList from "./Pages/StudentList";
import { StudentProvider } from "./Context/StudentContext";
import FavouriteStudents from "./Pages/FavouriteStudents";


function App(){
  return(
    <StudentProvider>
    <BrowserRouter>
    <Navbar></Navbar>

    <Routes>
      <Route path="/" element={<StudentList></StudentList>}></Route>
      <Route path="/favourites" element={<FavouriteStudents></FavouriteStudents>}></Route>
    </Routes>
    </BrowserRouter>
    </StudentProvider>
  )
}
export default App;