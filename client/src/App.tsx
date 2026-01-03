import { Route, Switch } from "wouter";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import History from "./pages/History";
import Applications from "./pages/Applications";
import AppliedJobs from "./pages/AppliedJobs";




export default function App() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/profile" component={Profile} />
      <Route path="/history" component={History} />
      <Route path="/applications" component={Applications} />
     <Route path="/applied-jobs" component={AppliedJobs} />
     
      <Route>
        <Login />
      </Route>
    </Switch>
  );
}
