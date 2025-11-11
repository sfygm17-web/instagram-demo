import add from "../assets/add.svg";
import home from "../assets/home.svg";
import search from "../assets/search.svg";
import reel from "../assets/reel.svg";
import account from "../assets/account.svg";

export default function Navbar(){
    return(
        <>
            <div className="navbar">
                <img src={home} alt="home" width="30" height="30" />
                <img src={search} alt="search" width="30" height="30" />
                <img src={add} alt="add" width="30" height="30" />
                <img src={reel} alt="reel" width="30" height="30" />
                <img src={account} alt="account" width="30" height="30" />
            </div>
        </>
    );
}

