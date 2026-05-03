import { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import UserDetails from './components/UserDetails';

function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      const url = `https://api.freeapi.app/api/v1/public/randomusers?page=${page}`;
      const options = {method: 'GET', headers: {accept: 'application/json'}};

      try {
        const response = await fetch(url, options);
        const fetchedUsers = await response.json();
        console.log('Fetched Users:', fetchedUsers.data.data);
        setUsers(fetchedUsers?.data?.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [page]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>User Directory</h1>
        <p>Explore our community members</p>
      </header>

      {isLoading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="error-state">
          <p>Error: {error}</p>
        </div>
      )}

      {!isLoading && !error && Array.isArray(users) && users.length > 0 && (
        <div className="users-grid">
          {users.map((user) => (
            <UserCard 
              key={user.login.uuid || Math.random()} 
              user={user} 
              onClick={setSelectedUser} 
            />
          ))}
        </div>
      )}

      {!isLoading && !error && (
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', padding: '2rem' }}>
          <button 
            onClick={() => setPage(page - 1)} 
            disabled={page === 1}
            style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
          >
            Previous
          </button>
          <span style={{ padding: '0.5rem' }}>Page {page}</span>
          <button 
            onClick={() => setPage(page + 1)}
            style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
          >
            Next
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedUser && (
        <UserDetails 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
        />
      )}
    </div>
  );
}

export default App;
