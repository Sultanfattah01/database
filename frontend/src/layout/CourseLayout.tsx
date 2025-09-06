import type { ReactNode } from "react";
import { useState } from "react";
import CoursesNavBar from "../components/Nav Bars/CoursesNavBar";

type Props = {
  children: ReactNode;
};

const CourseLayout = ({ children }: Props) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <CoursesNavBar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      {/* Main Content */}
      <main
        className={`flex-1 overflow-y-auto bg-gray-100 p-6 transition-all duration-300
          sm:ml-64 mt-12 sm:mt-0
        `}
      >
        {children}
      </main>
    </div>
  );
};

export default CourseLayout;
