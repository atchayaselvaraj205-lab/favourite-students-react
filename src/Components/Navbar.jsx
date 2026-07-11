import {Link} from "react-router-dom"
 
function Navbar()
{
    return(
        <nav>
            <Link to ="/">List of Students</Link>
            <Link to ="/favourites">Favourite Students</Link>
        </nav>
    );
}

export default Navbar