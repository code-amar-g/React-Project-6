import React, { useRef } from 'react'
import Card from './Card'
import { FaGalacticSenate, FaLessThanEqual, FaRandom } from 'react-icons/fa'

function Forgraound() {
  const ref = useRef(null);

  let size = Math.floor(Math.random()*10+1)+'mb';
  const data = [
    {
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing hello amar.',
      fileSize: size,
      close: true,
      tag: {isOpen : true, tagTitle: 'Donload Now', tagColor: 'green'},
    }, 
    {
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing hello amar.',
      fileSize: size,
      close: false,
      tag: {isOpen : true, tagTitle: 'Upload', tagColor: 'blue'},
    }, 
    {
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing hello amar.',
      fileSize: size,
      close: true,
      tag: {isOpen : false, tagTitle: 'Donload Now', tagColor: 'green'},
    }, 
];

  return (
    <div ref={ref}>
        <div className='fixed z-3 w-full h-screen flex flex-wrap gap-5 p-5'>
            {data.map((item , index) => (
              <Card data={item} refrance={ref}/>
            ))}
        </div>
    </div>
  )
}

export default Forgraound