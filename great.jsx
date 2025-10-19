import React from 'react';

export default function UserDetails({ user }) {
  if (!user) return null;

  return (
    <div style={{ border: '2px solid green', padding: '10px', marginTop: '20px' }}>
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
    </div>
  );
}