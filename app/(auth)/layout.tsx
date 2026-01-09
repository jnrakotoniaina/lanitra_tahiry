import React from 'react'
import Image from 'next/image';

const Layout = ({ children }: {children: React.ReactNode}) => {
  return (
    <div className='flex min-h-screen'>
        <section className="bg-blue-300 hidden w-1/2 items-center justify-center p-20 lg:flex xl:w-2/5">
            <div className="flex w-full max-h-[800px] max-w-[430px] flex-col justify-center space-y-12">
                <Image src="/logo.png" alt="logo" width={324} height={182} className="h-auto"/>
            
              <div className='space-y-5 text-white'>
                <h1 className="h1"> Manage your files the best way</h1>
                <p className="body-1">
                    This is place where you store your files
                </p>
              </div>
              <Image src="/illustration-file.png" alt="file" width={342} height={342} className=" transition-all hover:rotate-2 hover:scale-105"/>
            </div>
        </section>

        <section className="flex flex-1 flex-col items-center bg-amber-50 p-4 py-10 lg:justify-center lg:10 lg:py-0">
          <div className='mb-16 lg:hidden'>
            <Image
              src="/logo.png"
              alt="logo"
              width={324}
              height={182}
              className="h-auto w-[300px] lg:w-[350px]"
            />

          </div>
          {children}
        </section>
      
    </div>
  )
}

export default Layout;
