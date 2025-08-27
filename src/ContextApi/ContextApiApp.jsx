import { createContext, useContext, useState } from "react";
import UserContext from "./UserContext"
//import userContext from "./UserContext";

export default function ContextApiApp() {
    const [user, setUser] = useState({ name: "Rohit", from: "Delhi" })
    return (
        <div>
            <UserContext.Provider value={{ user }}>
                <Navbar />
                <MainPage />
            </UserContext.Provider>
        </div>
    );
}

function Navbar() {
    return <nav style={{ background: "#10ADDE", color: '#fff' }} > DemoApp</nav>
}

function MainPage({  }) {
    return (<div><h3>Main Page</h3>
        <Content /> </div>)
}

function Content({  }) {
    return (<div><Message  /></div>);
}

function Message({  }) {
    const Context = useContext(UserContext)
    return <p>welcome {Context.user.name} from {Context.user.from}</p>;
}