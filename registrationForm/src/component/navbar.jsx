import { Link } from "react-router-dom";


export function Navbar(){
    return(
        <>
          <nav>
            <li>
                <Link to={'/'}></Link>
            </li>
            <li>
                <Link to={'/'}>Home</Link>
            </li>
            <li>
                <Link to={'/registration'}>Registration</Link>
            </li>
            <li>
                <Link to={'/login'}>Log In</Link>
            </li>
            <li>
                <Link to={'/logout'}>Logout</Link>
            </li>
            

          </nav>
        </>
    )
}