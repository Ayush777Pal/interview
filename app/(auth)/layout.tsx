import React, { ReactNode } from 'react'
import { isAuthenticated } from '@/lib/actions/auth.actions';
import { redirect } from 'next/navigation';

//sending children as props and specifiying it type as reactnode
const AuthLayout =async ({children}:{children:ReactNode}) => {
  //if user had been authenticted then why to again show him sign up or sign in page so redirect to /
    const isUserAuthenticated = await isAuthenticated();
    if(isUserAuthenticated){ redirect('/');}
  return (
    //getting above children
    <div className="auth-layout">{children}</div>
  )
}

export default AuthLayout