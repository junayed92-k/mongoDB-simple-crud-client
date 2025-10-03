import React, { use, useState } from 'react';
import { Link } from 'react-router';

const Users = ({usersPromise}) => {
    const initialUsers = use(usersPromise);
    const [users, setUsers] = useState(initialUsers);
    // console.log(initialUsers);

     const handleAddUser = e  =>{
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
     const newUser = {name, email};
     console.log(newUser);


    //  create user in the db 
    fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
            'content-type' : 'application/json'
        },
        body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data =>{
        console.log('data after creating  user ', data)
        if(data.insertedId){
            newUser._id = data.insertedId;
            const updatedUsers = [...users, newUser];
            setUsers(updatedUsers);
            alert('user added successfully.')
            e.target.reset();
        }

    })

  }


  const handleUserDelete = (id) => {
    console.log('delete this user', id)
    fetch(`http://localhost:3000/users/${id}`, {
        method: 'DELETE'
    } )
    .then(res => res.json())
    .then(data =>{
        if(data.deletedCount){
          const remainingUsers = users.filter(user => user._id !== id);
            alert('user deleted successfully.')
          setUsers(remainingUsers);
          console.log('after delete', data)
        }
    })
  }


    return (
        <div>
            {/* add user */}
            <div>
                <h4 className='font-bold py-4'>Users: {users.length}</h4>
                <form  onSubmit={handleAddUser} className='form bg-gray shadow py-5 px-6 space-y-3'>
                    <input name='name' type="text" placeholder="Type your name" className="input" />
                     <br />                    
                    <input name='email' type="email" placeholder="Type your email" className="input" />
                    <br />
                    <input className='btn ' type="submit"  value="Add User"/>
                </form>
            </div>
            {/* view users */}
            <div className='users mt-6 space-y-3'>
                
                {
                    users.map(user => <p className='space-x-2 flex justify-center items-center' key={user._id}>
                        <p className='font-semibold'>{user.name}:</p>   {user.email}
                        <Link className='text-blue-400 p-2' to={`/users/${users._id}`}>Details</Link>
                        <Link to={`/update/${user._id}`}>Edit</Link>
                        <button className=' btn btn-secondary' onClick={() => handleUserDelete (user._id)}>x</button>
                        </p>)
                }
            </div>
        </div>
    );
};

export default Users;