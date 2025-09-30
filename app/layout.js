// app/layout.jsx
import "../styles/globals.css";
import AuthProviderClient from "./providers/AuthProviderClient";
import Header from "../components/Header";


export const metadata = {
title: "EduMentor",
description: "Education system built with Next.js + Firebase"
};


export default function RootLayout({ children }) {
return (
<html lang="en">
<body>
<AuthProviderClient>
<Header />
<main className="container">{children}</main>
</AuthProviderClient>
</body>
</html>
);
}