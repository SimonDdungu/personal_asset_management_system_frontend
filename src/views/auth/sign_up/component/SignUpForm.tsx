"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { genderOptions } from "@/src/constants/auth/gender";
import { signUpFormTypes, signUpSchema } from "@/src/validation/auth/signup_Validation";
import { useCreateUser } from "@/src/hooks/auth/useUser";
import { BlueButton, SelectInput, TextInput } from "@/src/components/ui";
import { PasswordInput } from "@/src/components/ui/input/PasswordInput";
import { useAuth } from "@/src/context/auth/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import AssetLifestyleImage from "@/src/a_branding/backgrounds/auth-background-1.png";
import logo from "@/src/a_branding/Logo_transparent.png";

export default function SignUpForm() {
  const { mutateAsync: createUser, isPending } = useCreateUser();
  const { setUser } = useAuth();
  const [showErrorMessage, setErrorMessage] = useState<string>("")
  const router = useRouter();

  const methods = useForm<signUpFormTypes>({
    resolver: zodResolver(signUpSchema), defaultValues: {
      // firstName: "simon",
      // lastName: "james",
      // email: "james@gmail.com",
      // phoneNumber: "",
      // gender: "MALE",
      // password: "Simon#123",
      // confirmPassword: "Simon#123",
    }, reValidateMode: "onChange"
  });

  const { register, handleSubmit, control, formState: { errors } } = methods;

  const onSubmit = async(data: signUpFormTypes) => {
      if (isPending) return;

      setErrorMessage("")

      try {
        const { confirmPassword, ...userData } = data;

        const response = await createUser(userData);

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

  return (
    <main className="grid min-h-screen w-full bg-white lg:grid-cols-2">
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
          <div className="mb-6">
            <span className="text-xs font-bold tracking-widest text-blue-600">
              GET STARTED
            </span>
            <h2 className="mb-2 mt-2 text-3xl font-bold text-slate-900">
              Create your Accretion AMS account
            </h2>
            <p className="text-sm text-slate-500">
              Set up your personal asset workspace in a few seconds.
            </p>
          </div>

          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <TextInput
                  label="First name"
                  name="firstName"
                  placeholder="Enter first name"
                  register={register}
                  required={true}
                  error={errors}
                />
                <TextInput
                  label="Last name"
                  name="lastName"
                  placeholder="Enter last name"
                  register={register}
                  required={true}
                  error={errors}
                />
              </div>

              <TextInput
                label="Email address"
                name="email"
                placeholder="Enter email address"
                register={register}
                required={true}
                error={errors}
              />

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <SelectInput
                  label="Gender"
                  name="gender"
                  placeholder="Select gender"
                  options={genderOptions}
                  control={control}
                  register={register}
                  required={true}
                  error={errors}
                />
                <TextInput
                  label="Phone number (optional)"
                  name="phoneNumber"
                  placeholder="Enter phone number"
                  register={register}
                  error={errors}
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <PasswordInput
                  name="password"
                  label="Password"
                  required={true}
                  placeholder="Enter your password"
                />
                <PasswordInput
                  name="confirmPassword"
                  label="Confirm Password"
                  required={true}
                  placeholder="Confirm your password"
                />
              </div>

              <div className="mt-2">
                <BlueButton
                  label="Create account"
                  reverse_icon={true}
                  width="w-full"
                  justify="justify-center"
                  padding="py-3"
                  icon={ArrowRight}
                  iconSize={18}
                />
              </div>
            </form>
          </FormProvider>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-blue-600 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}