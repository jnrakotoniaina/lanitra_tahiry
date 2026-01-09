"use client";

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

import { lineSpinner } from 'ldrs'
import { verifySecret, sendEmailOTP } from '@/lib/actions/user.action'
import { useRouter } from 'next/navigation'

const OTPModal = ({ accountId,email}:{accountId: string; email:string;}) => {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(true);
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit =  async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            //Call API to verify OTP
            const sessionId = await verifySecret ({accountId,password});

            if (sessionId) router.push("/")

        } catch (error){
            console.log("Failed to verify OTP",error);
        }
        setIsLoading(false);
    }

    const handleResendOtp = async () => {
        //Call API resend OTP
        await sendEmailOTP({email})
    }


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} >
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent className="shad-dialog">
            <DialogHeader>
                <DialogTitle className='font-bold text-2xl flex justify-center'>Enter your OTP</DialogTitle>
                     <DialogDescription className='text-black text-[16px] text-center'>
                        We have sent a code to <span className='pl-1 text-blue-300'>{email}</span> <br></br>Enter it below
                    </DialogDescription> 
            </DialogHeader>
            <div className='flex justify-center'>
            <InputOTP maxLength={6} value={password} onChange={setPassword}>
                <InputOTPGroup className='shad-otp'>
                    <InputOTPSlot index={0} className="shad-otp-slot"/>
                    <InputOTPSlot index={1} className="shad-otp-slot"/>
                    <InputOTPSlot index={2} className="shad-otp-slot"/>
                    <InputOTPSlot index={3} className="shad-otp-slot"/>
                    <InputOTPSlot index={4} className="shad-otp-slot"/>
                    <InputOTPSlot index={5} className="shad-otp-slot"/>
                </InputOTPGroup>
            </InputOTP>
            </div>
            <div className='flex justify-center'>
            <DialogFooter className=''>
                {/* <DialogClose asChild>
                </DialogClose> */}
                <Button type="button" 
                        onClick={handleSubmit}
                        className='bg-blue-300 w-[200px] relative'
                >Continue
                    <div className="absolute right-6">
                        {isLoading&& (
                        <l-line-spinner
                            size="20"
                            stroke="3"
                            speed="1"
                            color="white"
                        />)}
                    </div>
                </Button>
            </DialogFooter>
            </div>
            <div className='text-center'>
                Didn't get a code?
                <Button type="button" variant="link" className='pl-1 text-blue-300 hover:no-underline cursor-pointer' onClick={handleResendOtp}>
                 Click to resend   
                </Button>
            </div>
        </DialogContent>
    </Dialog>
  )
}

export default OTPModal
