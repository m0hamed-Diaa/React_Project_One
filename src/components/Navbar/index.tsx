
import "./index.scss"

const styles = {
    listItems:  {
        listStyle:"none",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
}

interface IProps {
    copmanyName: string,
    aboutText: string,
    contactTxt: string,
    loginTxt: boolean,
    setState: (val: boolean) => void,
}
const Navbar = ({aboutText, copmanyName, contactTxt, loginTxt, setState}: IProps) => {
    return (
        <nav>
            <ul className="navbar-list" style={{... styles.listItems, borderRadius: 10}}>
                <li><a href="#">{copmanyName}</a></li>
                <li><a href="#">{aboutText}</a></li>
                <li><a href="#">{contactTxt.toUpperCase()}</a></li>
                <li><button onClick={() => {
                    setState(!loginTxt);
                }}>{loginTxt ? "Log out" : "Login"}</button></li>
            </ul>
        </nav>
    );
}
export default Navbar;


