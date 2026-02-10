import { DataGrid } from '@mui/x-data-grid';
import { Loader } from 'lucide-react';
import React from 'react'
import { FaBoxOpen } from 'react-icons/fa';
import { MdAddShoppingCart } from 'react-icons/md';
import { useSelector } from 'react-redux';

const AdminProduct = () => {
  const products = [{}]
  const pagination = {}
  const emptyProduct = !products || products?.length === 0;
  const { isLoading, errorMessage } = useSelector((state) => state.errors)
  return (
    <div>
    <div className='pt-6 pb-10 flex justify-end'>
      <button
        className='bg-green-600 hover:bg-green-800 text-white font-semibold py-2 px-4 flex items-center justify-center rounded-md shadow-md transition'
      >
        <MdAddShoppingCart className='text-xl'/>
        Add Product
      </button>
      </div>
      {!emptyProduct && (
      <h1 className='text-slate-800 text-3xl text-center font-bold'>All Product</h1>
    )}
    {isLoading ? (
      <Loader />
    ) : (
      <>
        {emptyProduct ? (
          <div className='flex flex-col items-center justify-center'>
            <FaBoxOpen size={50} className='mb-3'/>
            <h2 className='text-2xl font-semibold'>No Product exist</h2>
          </div>
        ) : (
          <div className='max-w-full'>
          </div>
        )}
      </>
    )}
    </div>
    
  )
}

export default AdminProduct
