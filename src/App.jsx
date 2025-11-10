import React from 'react'
import Directory from './components/Directory'
import pic1 from './assets/pic1.png'
import pic2 from './assets/pic2.png'
import pic3 from './assets/pic3.png'

const App = () => {
  const employees = [
    {
      name: "Alice Johnson",
      title: "Software Engineer",
      email: "alice.johnson@example.com",
      profileImageUrl: pic1,
    },
    {
      name: "Bob Smith",
      title: "Product Manager",
      email: "bob.smith@example.com",
      profileImageUrl: pic2,
    },
    {
      name: "Carol Davis",
      title: "UX Designer",
      email: "carol.davis@example.com",
      profileImageUrl: pic3,
    },
  ];

  return (
    <div className='App'>
      <h1>Employee Directory</h1>
      <Directory employees={employees}/>
    </div>
  );
}

export default App