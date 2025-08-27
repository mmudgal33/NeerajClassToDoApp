import "../App.css";   // file in outer folder
import Todos from "./Todos";
const AppJS = () => {
    return (
        <div className='container'>
            <h1 className='text-center'>ToDo App in ReactJS Functional component based</h1>
            <Todos />
        </div>
    );
};
export default AppJS;



//import Todos from "./components_function_todoApp/Todos";   wrong for same folder
//import Todos from "./Todos";   write this way