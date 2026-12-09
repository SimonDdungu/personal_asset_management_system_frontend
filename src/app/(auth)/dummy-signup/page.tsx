import { ArrowRightIcon, Icon } from 'lucide-react'
import React from 'react'
import AssetLifestyleImage from '@/src/a_branding//backgrounds/auth-background-1.png'
import Image from 'next/image'
import logo from "@/src/a_branding/Logo_transparent.png"
import AuthGuard from '@/src/context/auth/AuthGuard'

const page = () => {
  return (
   <AuthGuard guestOnly>
   <main className="!ml-0 grid min-h-screen !w-full grid-cols-[minmax(420px,.9fr)_minmax(520px,1.1fr)] bg-white max-[920px]:grid-cols-1">
      <section className="relative min-h-screen overflow-hidden bg-[#182443] text-white max-[920px]:hidden">
        <Image className="absolute inset-0 h-full w-full object-cover object-center" src={AssetLifestyleImage} alt="" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#101a2dc7_0%,#101a2d61_38%,#101a2de8_100%),linear-gradient(90deg,#101a2d99_0%,transparent_75%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#315ee821_0%,transparent_45%)]" />
        <div className="relative z-[1] mx-auto flex min-h-screen w-full flex-col px-[clamp(38px,6vw,72px)] pb-[34px] pt-[42px]">
          <div className="flex items-center gap-2.5 font-['Manrope',sans-serif] text-xl font-medium tracking-wide text-white">
            <Image src={logo} className="w-20" alt="Logo" />
            <span>Accretion AMS</span>
          </div>
          <div className="mb-[34px] mt-auto pt-[90px]">
            <span className="mb-[17px] block text-[10px] font-bold tracking-[1.8px] text-[#9eafe0]">YOUR FINANCIAL HOME</span>
            <h1 className="mb-[18px] font-['Manrope',sans-serif] text-[clamp(34px,3.5vw,49px)] font-bold leading-[1.12] tracking-[-1.8px] text-white">Everything you own.<br />One clear picture.</h1>
            <p className="m-0 max-w-[450px] text-[14px] leading-[1.7] text-[#b6c0d8]">Bring physical and financial assets together, understand their value, and keep important records organized.</p>
          </div>
        </div>
      </section>

      <section className="grid min-h-screen place-items-center bg-white px-[clamp(38px,7vw,90px)] py-11 max-[920px]:px-7 max-[920px]:py-[45px] max-[520px]:place-items-start max-[520px]:px-5 max-[520px]:py-7">
        <div className="w-full max-w-[470px]">
          <div className="mb-[50px] hidden items-center gap-2.5 font-['Manrope',sans-serif] text-[21px] font-bold tracking-[-0.5px] text-[#182034] max-[920px]:flex max-[520px]:mb-[38px]">
            <span className="relative block h-[29px] w-[29px] rotate-45 rounded-[9px] bg-[#315ee8] shadow-[0_5px_14px_#315ee844]">
              <span className="absolute bottom-[7px] left-[7px] h-[9px] w-[6px] -rotate-45 rounded-full bg-white" />
              <span className="absolute bottom-[6px] right-[7px] h-[15px] w-[6px] -rotate-45 rounded-full bg-white" />
            </span>
            <span>Accretion AMS</span>
          </div>
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-[#315ee8]">GET STARTED</span>
            <h2 className="mb-[7px] mt-[9px] font-['Manrope',sans-serif] text-[27px] font-bold tracking-[-0.7px] text-[#19243b] max-[520px]:text-[24px]">Create your Accretion AMS account</h2>
            <p className="mb-[25px] text-[11px] text-[#8a93a5]">Set up your personal asset workspace in a few seconds.</p>
          </div>

          

          <form className="grid gap-3.5" >
            <div className="grid grid-cols-2 gap-[11px] max-[520px]:grid-cols-1">
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]"><span>First name</span><input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="firstName" autoComplete="given-name" placeholder="Enter first name" required /></label>
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]"><span>Last name</span><input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="lastName" autoComplete="family-name" placeholder="Enter last name" required /></label>
            </div>
            <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]"><span>Email address</span><input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="email" type="email" autoComplete="email" placeholder="Enter your email address" required /></label>
            
            <div className="grid grid-cols-2 gap-[11px] max-[520px]:grid-cols-1">
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]"><span>Gender</span><input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="firstName" autoComplete="given-name" placeholder="Male" required /></label>
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]"><span>Phone number</span><input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="lastName" autoComplete="family-name" placeholder="Enter phone number" required /></label>
            </div>

            <div className="grid grid-cols-2 gap-[11px] max-[520px]:grid-cols-1">
                <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]">
                <span>Password</span>
                <input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="password" type="password" autoComplete="new-password" placeholder="Create a secure password" minLength={8}  required />
                
                </label>

                    <label className="flex flex-col gap-1.5 text-[9px] font-semibold text-[#586277]">
                <span>Confirm Password</span>
                <input className="h-[42px] w-full rounded-lg border border-[#dfe3ea] bg-white px-[11px] text-[10px] text-[#354057] outline-none placeholder:text-[#b0b6c1] focus:border-[#6d8bef] focus:shadow-[0_0_0_3px_#315ee812]" name="password" type="password" autoComplete="new-password" placeholder="Confirm secure password" minLength={8}  required />
                
                </label>

            </div>
            
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-[9px] border border-[#315ee8] bg-[#315ee8] text-xs font-bold text-white shadow-[0_7px_18px_#315ee82e] hover:bg-[#244fd3]" type="submit">Create account <ArrowRightIcon size={16} /></button>
          </form>

          <p className="mb-0 mt-5 text-center text-xs text-[#8b93a3]">Already have an account? <button className="border-0 bg-transparent p-0 font-semibold text-[#315ee8]" >Log in</button></p>
        </div>
      </section>
    </main>
   </AuthGuard>
  )
}

export default page