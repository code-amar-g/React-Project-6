import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { motion, scale } from "framer-motion"

function Card({data , refrance}) {
  return (
    <motion.div drag dragConstraints={refrance} whileDrag={{scale: 1.1}} className='h-70 cursor-pointer w-60 rounded-[40px] bg-zinc-900 text-white px-5 py-10 relative overflow-hidden'>
        <FaRegFileAlt />
        <p className='text-sm mt-5 font-semibold leading-tight'>{data.desc}</p>
        <footer className='w-full absolute bottom-0 left-0 '>
            <div className='flex items-center justify-between py-3 px-10 mb-2'>
                <h5>{data.fileSize}</h5>
                <span className='w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center cursor-pointer'>
                    {data.close ? <IoClose size='.7em' /> : <LuDownload size='.7em' />}
                </span>
            </div>
           {
                data.tag.isOpen && (
                        <div className={`text-center w-full py-4 ${data.tag.tagColor === 'blue' ? 'bg-blue-600' : 'bg-green-600'} `}>
                            <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
                        </div>
                        ) 
            }

        </footer>

    </motion.div>
  )
}

export default Card