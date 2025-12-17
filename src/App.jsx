import "./App.css"
import img1 from './img/image36.png'
import img2 from './img/image38.png'
import img3 from './img/image39.png'
import img4 from './img/image43.png'
import { useState } from 'react';
import { Pagination } from 'antd';
import Card from './Card.jsx';

function App() {

    const plugins = [
    {
      id: 1,
      img: img1,
      title: 'RubIcon',
      price: 100
    },
    {
      id: 2,
      img: img2,
      title: 'Сamera',
      price: 200
    },
    {
      id: 3,
      img: img3,
      title: 'G Generator',
      price: 1000
    },
    {
      id: 4,
      img: img4,
      title: 'Invoice Creator',
      price: 100
    },
    {
      id: 5,
      img: img2,
      title: 'dsadsa',
      price: 100
    },
    {
      id: 6,
      img: img4,
      title: 'sdads',
      price: 200
    },
    {
      id: 7,
      img: img1,
      title: 'G Generator',
      price: 1000
    },
    {
      id: 8,
      img: img3,
      title: 'Invoice Creator',
      price: 100
    },
    {
      id: 9,
      img: img2,
      title: 'RubIcon',
      price: 100
    },
    {
      id: 10,
      img: img4,
      title: 'Сamera',
      price: 200
    },
    {
      id: 11,
      img: img1,
      title: 'G Generator',
      price: 1000
    },
    {
      id: 12,
      img: img2,
      title: 'Invoice Creator',
      price: 100
    }
  ];
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 4

  const startIndex = (currentPage - 1) * pageSize
  const currentPlugins = plugins.slice(startIndex, startIndex + pageSize)

  return (
   <div className="container">
    <section  className='grid grid-cols-2 gap-5 mt-5'>
     {currentPlugins.map((plugin) => (
        <Card key={plugin.id} plugin={plugin} />
      ))}
    </section>
    <div className='flex justify-center mt-6' >
      <Pagination
      current={currentPage}
      pageSize={pageSize}
      total={plugins.length}
      onChange={(page) => setCurrentPage(page)}
      />
    </div>
   </div>
  )
}

export default App
