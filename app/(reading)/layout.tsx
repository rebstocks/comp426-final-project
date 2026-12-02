import type { ReactNode } from "react";
import LibraryPreviewProvider from "./LibraryPreviewProvider";

export default function ReadingLayout({ children }: { children: ReactNode }) {
  return <LibraryPreviewProvider>{children}</LibraryPreviewProvider>;
}
