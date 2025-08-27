import { useState } from "react";

export default function AppPropsDrilling(){
    const [user,setUser] = useState({name:"Rahul"})
    return(
        <div>
            <Navbar/>
            <MainPage user = {user}/>
        </div>
    );
}

function Navbar(){
    return <nav style={{background:"#10ADDE",color:'#fff'}} > DemoApp</nav>
}

function MainPage({user}){
    return(<div><h3>Main Page</h3>
    <Content user ={user}/> </div>)
}

function Content({user}){
    return(<div><Message user ={user}/></div>);
}

function Message({user}){
    return <p>welcome {user.name}</p>;
}