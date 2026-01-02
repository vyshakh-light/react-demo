
import Autofocusinput from './components/Autofocusinput.jsx';
import Filterlist from './components/Filterlist.jsx';
import Form from './components/form.jsx';
import Liveclock from './components/Liveclock.jsx';
import Users from './components/users.jsx';
import Userlist from './components/Userlist.jsx';
export default function App() {
  return(<div>
   <h1>Rishikesh</h1>
   <Form/>
   <Liveclock/>
   <Autofocusinput/>
   <Users/>
   <Filterlist/>
   <Userlist/>
    </div>);
}