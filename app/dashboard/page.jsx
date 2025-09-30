// app/dashboard/page.jsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useCourses } from "../../lib/courses";
import CourseCard from "../../components/CourseCard";


export default function Dashboard() {
const { user, loading } = useAuth();
const router = useRouter();
const courses = useCourses();


useEffect(() => {
if (!loading && !user) router.push("/login");
}, [user, loading]);


if (loading) return <div>Loading...</div>;


return (
<div style={{ maxWidth: 960, margin: "2rem auto" }}>
<h1>Welcome, {user?.name || user?.email}</h1>
<button onClick={() => signOut(auth)}>Sign out</button>


<h2 style={{ marginTop: 20 }}>Courses</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
{courses.map((c) => (
<CourseCard key={c.id} course={c} />
))}
</div>
</div>
);
}