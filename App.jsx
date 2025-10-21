import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() { 

 const [username, setUsername,] = useState(''); 

 

 const handleUsernameChange = (event) => { 

   setUsername(event.target.value); 

//custom hook

function useLocalStorage(key,initialValue){
  const [value,setValue] = useState(() => {
    const stored=localStorage.getItem(key);
    returnlocalStorage.getItem(key) || intitial.value;
});

}

///useeffect
   useEffect(()=> {
    localStorage.setItem(username,'username',key,value);
   },[username,key,value]);
return[value,setValue];


 }; 

 

 return ( 

   <div> 

     <h1>Welcome!</h1> 

     <InputWithLabel 

       id="username" 

       value={username} 

       onInputChange={handleUsernameChange} 

     > 

       Username: 

     </InputWithLabel> 

     <p>Hello, {username || 'Guest'}!</p> 



   </div> 

 ); 

} 

 

function InputWithLabel(props) { 

 return ( 

   <> 

     <label htmlFor={props.id}>{props.children}</label> 

     <input 

       id={props.id} 

       type="text" 

       value={props.value} 

       onChange={props.onInputChange} 

     /> 

   </> 

 ); 

} 

 

export default App; 

 

