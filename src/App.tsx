// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import AlertBox from './components/AlertBox';

// function App() {
//   console.log('App component rendered');
//   const [count, setCount] = useState(0)

//   return (
//     <div className = 'bg-stone-800'>
     
//       <AlertBox type ="success" message=' Good job'> </AlertBox>
//     </div>
//   )
// }

// export default App

// src/App.tsx
import ProductDisplay from './components/ProductDisplay';
import UserProfileCard from './components/UserProfileCard';
import AlertBox from './components/AlertBox';
import Button from './components/Button';
import Section from './components/Section';

function App() {
  // sample data
  const user = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Software Engineer',
    avatarUrl: 'https://images.icon-icons.com/1378/PNG/512/avatardefault_92824.png',
  };

  const product = {
    id: 'p1',
    name: 'Wireless Headphones',
    price: 1999.99,
    description: 'High-quality headphones with noise cancellation.',
    imageUrl: 'https://icycouture.co/cdn/shop/products/patterns-prints-headphones-design-206453.jpg?v=1740885137&width=1080',
    inStock: true,
  };

  return (
    <main className="bg-stone-900 text-white min-h-screen p-5">
      <h1 className="text-4xl mb-6">Components Library</h1>

    {/* Buttons demo */}
  <section className="mb-8">
    <h2 className="text-2xl mb-3">Buttons</h2>
    <div className="flex gap-3 flex-wrap">
      <Button text="Click me!" onClick={() => alert('clicked')} />
      <Button text="Submit" type="submit" />
      <Button text="Disabled" disabled />
      <Button text="Custom" className="bg-purple-600 hover:bg-purple-700" />
    </div>
  </section>




      {/* AlertBox how Abraham showed us */}
  <Section title="AlertBox">
    <AlertBox
      type="success"
      message="Your profile has been updated successfully!"
      onClose={() => alert('Alert closed')}
    >
      <p className="text-sm">You can now continue using the application.</p>
    </AlertBox>

    <AlertBox type="error" message="Error!" onClose={() => alert('Alert closed')}>
      <p className="text-sm">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla
        soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque
        provident repudiandae placeat dolorem adipisci cupiditate!
      </p>
    </AlertBox>

    <AlertBox type="warning" message="Warning!">
      <p className="text-sm">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla
        soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque
        provident repudiandae placeat dolorem adipisci cupiditate!
      </p>
    </AlertBox>

    <AlertBox type="info" message="Info!">
      <p className="text-sm">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla
        soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque
        provident repudiandae placeat dolorem adipisci cupiditate!
      </p>
    </AlertBox>
  </Section>
      
      {/* Product section */}
      <section className="mb-10">
        <h2 className="text-2xl mb-3">Product</h2>
        <ProductDisplay
          product={product}
          showDescription
          showStockStatus
          onAddToCart={(id) => alert(`Added product ${id}`)}
        >
          <div className="text-sm text-gray-400">Free shipping available</div>
        </ProductDisplay>
      </section>

      {/* User section */}
      <section>
        <h2 className="text-2xl mb-3">User Profile Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UserProfileCard user={user} showEmail={false} showRole />
          <UserProfileCard
            user={user}
            showEmail
            showRole
            onEdit={(id) => alert(`Editing user ${id}`)}
          >
            <div className="text-sm text-gray-500">Last login: 2 hours ago</div>
          </UserProfileCard>
        </div>
      </section>
    </main>
  );
}

export default App;