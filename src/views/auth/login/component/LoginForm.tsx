"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { genderOptions } from "@/src/constants/auth/gender";
import { signUpFormTypes, signUpSchema } from "@/src/validation/auth/signup_Validation";
import { useCreateUser, useLogin } from "@/src/hooks/auth/useUser";
import { BlueButton, SelectInput, TextInput } from "@/src/components/ui";
import { PasswordInput } from "@/src/components/ui/input/PasswordInput";
import { useAuth } from "@/src/context/auth/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { loginFormTypes, loginSchema } from "@/src/validation/auth/login_Validation";
import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import AssetLifestyleImage from "@/src/a_branding/backgrounds/auth-background-1.png";
import logo from "@/src/a_branding/Logo_transparent.png";


export default function LoginForm() {
  const { mutateAsync: loginUser, isPending, error: LoginError } = useLogin();
  const { setUser } = useAuth();
  const [showErrorMessage, setErrorMessage] = useState<string>("")
  const router = useRouter();

  const methods = useForm<loginFormTypes>({
    resolver: zodResolver(loginSchema), defaultValues: {
      email: "james@gmail.com",
      password: "Simon#123",
    }, reValidateMode: "onChange",
  });

  const { register, handleSubmit, control, formState: {errors} } = methods;

  const onSubmit = async(data: loginFormTypes) => {
      if (isPending) return;

      setErrorMessage("")

      try {
        const response = await loginUser(data);

        setUser(response.user);

        router.push("/dashboard");

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const backendMessage = error.response?.data?.message;

        setErrorMessage(typeof backendMessage === "string" ? backendMessage : "Something went wrong. Please try again.");
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
        console.error("Registration failed:", error);
    }
  };

  const Errormessage = axios.isAxiosError(LoginError) ? LoginError.response?.data?.message : undefined;

  return (
    <main className="relative grid min-h-screen w-full bg-white lg:grid-cols-2">
      {isPending && <FullScreenLoadingSpinner bg_color="bg-black/50"/>}
      <section className="relative hidden min-h-screen overflow-hidden bg-slate-900 text-white lg:flex">
        <Image
          className="absolute inset-0 h-full w-full object-cover"
          src={AssetLifestyleImage}
          alt=""
          priority
        />
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col px-8 py-10 xl:px-16">
          <div className="flex items-center gap-3 text-xl font-medium tracking-wide">
            <Image src={logo} className="w-20" alt="Accretion AMS logo" />
            <span>Accretion AMS</span>
          </div>
          <div className="mt-auto pb-8">
            <span className="mb-4 block text-xs font-bold tracking-widest text-blue-200">
              YOUR FINANCIAL HOME
            </span>
            <h1 className="mb-5 text-4xl font-bold leading-tight xl:text-5xl">
              Everything you own.
              <br />
              One clear picture.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-slate-200">
              Bring physical and financial assets together, understand their
              value, and keep important records organized.
            </p>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:px-12 xl:px-16">
        <div className="w-full max-w-xl">
          <div className="mb-10 flex items-center gap-3 text-xl font-bold text-slate-900 lg:hidden">
            <Image src={logo} className="w-16" alt="Accretion AMS logo" />
            <span>Accretion AMS</span>
          </div>
          <div className="relative mb-6">
            <span className="text-xs font-bold tracking-widest text-blue-600">
              WELCOME BACK
            </span>
            <h2 className="mb-2 mt-2 text-3xl font-bold text-slate-900">
              Sign in to Accretion AMS
            </h2>
            <p className="text-sm text-slate-500">
              Access your portfolio and continue where you left off.
            </p>
            {Errormessage && (
              <span className="absolute -bottom-5 left-0 right-0 text-xs text-red-600">
                {Errormessage}
              </span>
            )}
          </div>

          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-2">
              <TextInput
                label="Email address"
                name="email"
                placeholder="Enter email address"
                register={register}
                error={errors}
              />

              <PasswordInput
                name="password"
                label="Password"
                placeholder="Enter your password"
              />

              <div className="mt-2">
                <BlueButton
                  label="Log in"
                  width="w-full"
                  justify="justify-center"
                  padding="py-3"
                  icon={ArrowRight}
                  disabled={isPending}
                  reverse_icon={true}
                  iconSize={18}
                />
              </div>
            </form>
          </FormProvider>

          <p className="mt-5 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-blue-600 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}