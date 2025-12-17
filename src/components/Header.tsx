"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import styles from "./Header.module.css";

interface HeaderProps {
  source: "top" | "recent";
  onSourceChange: (source: "top" | "recent") => void;
}

export default function Header({ source, onSourceChange }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoText}>Coverflow</span>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${source === "top" ? styles.tabActive : ""}`}
          onClick={() => onSourceChange("top")}
        >
          Top Tracks
        </button>
        <button
          className={`${styles.tab} ${source === "recent" ? styles.tabActive : ""}`}
          onClick={() => onSourceChange("recent")}
        >
          Recently Played
        </button>
      </div>

      <div className={styles.user}>
        {session?.user?.image && (
          <div className={styles.avatar}>
            <Image
              src={session.user.image}
              alt={session.user.name || "User"}
              fill
              sizes="36px"
              className={styles.avatarImage}
            />
          </div>
        )}
        <span className={styles.userName}>{session?.user?.name}</span>
        <button onClick={() => signOut()} className={styles.signOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}


