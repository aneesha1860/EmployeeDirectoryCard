import React from 'react'

const EmployeeCard = ({name, title, email, imageUrl}) => {
  return (
    <div className='employee-card'>
        <img src={imageUrl} alt={name} className='employee-image' />
        <h3 className='employee-name'>{name}</h3>
        <p className='employee-title'>{title}</p>
        <a href={`mailto:${email}`} className='employee-email'>
            {email}
        </a>
    </div>
  );
}

export default EmployeeCard