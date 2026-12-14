"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const supabaseClient = createClient();
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      toast({ title: "Login failed", message: error.message, type: "error" });
    } else {
      toast({ title: "Welcome back!", message: "Redirecting to dashboard...", type: "success" });
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-neutral-50 px-4 py-8 sm:py-12">
      <div className="w-full max-w-md">
        <header className="mb-7 text-center sm:mb-8">
          <Link href="/" className="mb-5 inline-flex max-w-full items-center justify-center gap-3 sm:mb-6">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-neutral-200 sm:h-12 sm:w-12">
              <Image src="/logo.webp" alt="" fill unoptimized className="object-contain" sizes="48px" />
            </div>
            <span className="font-heading text-heading-md font-bold text-neutral-900">Rohith Holidays</span>
          </Link>
          <h1 className="font-heading text-heading-lg font-bold text-neutral-900">Admin Login</h1>
          <p className="text-body text-neutral-500 mt-2">Sign in to manage your trips and bookings</p>
        </header>

        <section className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-card sm:p-8" aria-label="Admin sign in">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Input
              label="Email"
              type="email"
              placeholder="admin@rohithholidays.com"
              error={errors.email?.message}
              {...register("email")}
              required
              autoComplete="email"
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                error={errors.password?.message}
                {...register("password")}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] rounded-lg p-1 text-neutral-400 transition-colors hover:text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={isSubmitting}
              className="min-h-14 w-full text-white"
              size="lg"
              aria-busy={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mx-auto mt-6 max-w-sm text-center text-body-sm leading-relaxed text-neutral-500">
            Don&apos;t have an account? Contact the administrator to create one.
          </p>
        </section>
      </div>
    </main>
  );
}
