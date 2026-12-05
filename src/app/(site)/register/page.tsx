import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a Kept Line member account and keep a name, a date, and one sentence.",
};

export default function RegisterPage() {
  return (
    <div className="page">
      <div className="wrap stack">
        <p className="kicker">Register</p>
        <h1>Start a member shelf.</h1>
        <p className="lede">A new account is a member. The office assigns staff and admin roles.</p>
        <RegisterForm />
        <p>
          Already keeping lines? <Link href="/login">Sign in</Link>.
        </p>
      </div>
    </div>
  );
}
