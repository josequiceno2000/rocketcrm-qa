import { useState } from 'react'

interface Contact {
  id: number;
  name: string;
  email: string;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newContact = { id: Date.now(), name, email };
    setContacts([...contacts, newContact]);

    // Rest form to show success message
    setName('');
    setEmail('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000); // Hide after 3 seconds
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', fontFamily: 'sans-serif' }}>
      <h1 data-testid="page-title">RocketCRM Dashboard</h1>

      <section style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd' }}>
        <h2>Add New Contact</h2>
        <form onSubmit={handleAddContact} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            data-testid="contact-name-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            data-testid="contact-email-input"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" data-testid="add-contact-button">Add Contact</button>
        </form>

        {showSuccess && (
          <p data-testid="success-message" style={{ color: 'green' }}>
            Contact added successfully!
          </p>
        )}
      </section>

      <section>
        <h2>Contact List</h2>
        <ul data-testid="contact-list">
          {contacts.length === 0 ? (
            <p data-testid="no-contacts-msg">No contacts yet.</p>
          ) : (
            contacts.map(c => (
              <li key={c.id} data-testid="contact-item" style={{ marginBottom: '5px' }}>
                <strong>{c.name}</strong> ({c.email})
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  )
}

export default App