"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";
import { GradientBlobs } from "@/components/ui/AnimatedBackground";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuth } from "@/contexts/AuthContext";
import { FiMail, FiLock, FiUser } from "react-icons/fi";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.username || form.username.length < 3)
      errs.username = "Username must be at least 3 characters";
    if (!form.email) errs.email = "Email is required";
    if (!form.password || form.password.length < 8)
      errs.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await register({
        username: form.username,
        email: form.email,
        password: form.password,
      });
      toast.success("Account created successfully!");
      router.push("/dashboard");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message || "Registration failed";
      const fieldErrors = err?.response?.data?.errors;
      if (fieldErrors) {
        const errMap: Record<string, string> = {};
        fieldErrors.forEach((fe: any) => {
          errMap[fe.field] = fe.message;
        });
        setErrors(errMap);
      }
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen">
      <GradientBlobs />
      <AuthCard
        title="Create your account"
        subtitle="Start your coding journey today"
        alternativeLabel="Already have an account?"
        alternativeLink="/login"
        alternativeText="Sign in"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Username"
            type="text"
            placeholder="cool_coder"
            leftIcon={<FiUser size={16} />}
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            error={errors.username}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            leftIcon={<FiMail size={16} />}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min. 8 characters"
            leftIcon={<FiLock size={16} />}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            helperText="Must contain uppercase, lowercase, and a number"
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Repeat your password"
            leftIcon={<FiLock size={16} />}
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            error={errors.confirmPassword}
          />
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
            size="lg"
          >
            Create Account
          </Button>
          <p className="text-xs text-gray-600 text-center">
            By creating an account, you agree to our{" "}
            <a href="#" className="text-brand-400 hover:text-brand-300">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-brand-400 hover:text-brand-300">
              Privacy Policy
            </a>
          </p>
        </form>
      </AuthCard>
    </div>
  );
}
