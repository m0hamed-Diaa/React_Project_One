import { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar'
import LoginForm from './components/Form/LoginForm';
import UserDetails from './components/UserDetails';
function App() {
  const copmanyName = "My Company";
  const aboutText = "About us";
  const contactTxt = "Contact us";
  const [loginTxt, setState] = useState(false);
  const [userDate, setUserData] = useState({
    username: "",
    email: "",
    address: "",
    password: "",
    phone: "",
  });
  return (
    <>
      <Navbar copmanyName={copmanyName} aboutText={aboutText} contactTxt= {contactTxt} loginTxt={loginTxt} setState={setState}/>
      {loginTxt ? <UserDetails user={userDate}/> : <LoginForm userData={userDate} setUserData={setUserData} setState={setState}/>}
    </>
  )
}

export default App
