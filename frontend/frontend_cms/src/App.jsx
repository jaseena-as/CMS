import {RouterProvider} from 'react-router-dom'
import router from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import {useAuth} from "./context/AuthContext";


function App(){
  // const { user } = useAuth();

  return (

  <AuthProvider>
  <RouterProvider router={router}/>
  </AuthProvider>
 
  

  )
}

export default App;