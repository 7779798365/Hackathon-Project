// components/CourseCard.jsx
import Link from "next/link";

export default function CourseCard({ course }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <h3>{course.title}</h3>
      <p style={{ fontSize: 14 }}>{course.description}</p>
      <Link href={`/courses/${course.id}`}>Open</Link>
    </div>
  );
}