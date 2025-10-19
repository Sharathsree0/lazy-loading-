import axios from 'axios';
import React, { useEffect, useState, lazy, Suspense } from 'react';

const LazyUserDetails = lazy(() => import('./great'));

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchdata();
  }, []);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setShowDetails(false); 
  };

  return (
    <>
      <h2>User List</h2>
      <p>Click a user, then click 'Show Details'.</p>
      <ul>
        {users.map((user) => (
          <li key={user.id} onClick={() => handleUserClick(user)} style={{ cursor: 'pointer' }}>
            {user.name}
          </li>
        ))}
      </ul>

      <hr />
      {selectedUser && (
        <button onClick={() => setShowDetails(true)}>
          Show Details for {selectedUser.name}
        </button>
      )}

      <Suspense fallback={<h3>🌀 Loading details...</h3>}>
        {showDetails && <LazyUserDetails user={selectedUser} />}
      </Suspense>
    </>
  );
}

export default App;