import React, { ReactNode } from 'react'
//sending children as props and specifiying it type as reactnode
const AuthLayout = ({children}:{children:ReactNode}) => {
  return (
    //getting above children
    <div className="auth-layout">{children}</div>
  )
}

export default AuthLayout