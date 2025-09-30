// components/Header.jsx
"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header style={{ padding: 12, borderBottom: "1px solid #eee" }}>
      <nav style={{ maxWidth: 960, margin: "0 auto", display: "flex", gap: 12 }}>
        <Link href="/">EduMentor</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}