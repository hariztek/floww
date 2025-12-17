"use client";

import { useSession } from "next-auth/react";
import LoginScreen from "@/components/LoginScreen";
import CoverflowView from "@/components/CoverflowView";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <div className="spinner" />
      </div>
    );
  }

  if (!session) {
    return <LoginScreen />;
  }

  return <CoverflowView />;
}


