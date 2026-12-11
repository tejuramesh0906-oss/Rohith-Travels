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
import { Loader2, Eye, EyeOff } from "lucide-react";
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
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-neutral-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/admin/dashboard" className="inline-flex items-center gap-2 mb-6">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-neutral-100">
              <Image src="/logo.webp" alt="" fill unoptimized className="object-cover" sizes="48px" />
            </div>
            <span className="font-heading font-bold text-heading-lg text-neutral-900">Rohith Holidays</span>
          </Link>
          <h1 className="font-heading font-bold text-heading-lg text-neutral-900">Admin Login</h1>
          <p className="text-body text-neutral-500 mt-2">Sign in to manage your trips and bookings</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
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
                className="absolute right-4 top-[38px] text-neutral-400 hover:text-neutral-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button type="submit" variant="primary" loading={isSubmitting} className="w-full" size="lg">
              <Loader2 className="w-5 h-5" />
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-body-sm text-neutral-500">
            Don&apos;t have an account? Contact the administrator to create one.
          </p>
        </div>
      </div>
    </div>
  );
}
