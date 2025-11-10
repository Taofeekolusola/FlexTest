import { useState } from 'react'
import FirstPage from './FirstPage'
import SecondPage from './SecondPage'

function App() {
  const [currentPage, setCurrentPage] = useState('first');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      {currentPage === 'first' && <FirstPage onNavigate={handleNavigate} />}
      {currentPage === 'second' && <SecondPage onNavigate={handleNavigate} />}
    </> 
  )
}
export default App