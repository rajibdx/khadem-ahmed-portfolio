// From Uiverse.io by BHARGAVPATEL1244 - https://uiverse.io/BHARGAVPATEL1244/great-catfish-18
// MIT License, Copyright (c) BHARGAVPATEL1244

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./conversation-button.module.css";

export function ConversationButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={styles.conversationButton}>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
