
import './App.css'
import Users from './Components/Users'

const usersPromise = fetch('http://localhost:3000/users').then(res => res.json())

function App() {

 
 

  return (
    <>
      <h2 className='text-5xl font-bold text-gray-600'>simple Crud operations</h2>
      <Users usersPromise={usersPromise}></Users>
    </>
  )
}

export default App
