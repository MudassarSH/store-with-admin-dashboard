import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation';
import React from 'react'

import prismaDb from '@/lib/pismaDb';
import {SettingsForm} from './components/SettingsForm';

const SettingsPage = async ({params}) => {
  const {userId} = auth();
  if(!userId){
    redirect('/sign-in');
  }
  const store = await prismaDb.store.findFirst({
    where:{
      userId: userId,
      id: params.storeId
    }
  });
  if(!store){
    console.log("No store found")
    redirect('/')
  };
  return (
    <div className='flex flex-col'>
      <div className='flex-1 space-y-6 p-8 pt-6'>
      <SettingsForm initialData={store}/>
      </div>
    </div>
  )
}

export default SettingsPage