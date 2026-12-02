import { BrowserRouter, Route, Routes } from "react-router-dom";

import Kala from "../Pages/Kala/Kala";
import Home from "../Pages/Home/Home";
import Support from "../Pages/support/support";
import Profile from "../Pages/Profile/Profile";



const App = () => {
    return ( 
        <BrowserRouter basename="/final">
         <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/kala" element={<Kala/>}/>
            <Route path="/support" element={<Support/>}/>
            <Route path="/profile"  element={<Profile/>}/>
            
         </Routes>
        </BrowserRouter>
     );
}
 
export default App;