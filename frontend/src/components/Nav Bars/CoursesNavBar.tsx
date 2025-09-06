import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

type Props = {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
};

const CoursesNavBar = ({ isMobileOpen, setIsMobileOpen }: Props) => {
  const [openCourse, setOpenCourse] = useState<string | null>(null);

  const courses = [
    { name: "Math", path: "/courses/math", classes: ["Geometry", "Algebra", "Pre-Calc"] },
    { name: "English", path: "/courses/english", classes: ["Literature", "Writing", "Grammar"] },
    { name: "Art", path: "/courses/art", classes: ["Drawing", "Painting", "Sculpture"] },
    { name: "Science", path: "/courses/science", classes: ["Biology", "Chemistry", "Physics"] },
    { name: "History", path: "/courses/history", classes: ["World History", "US History", "Ancient Civilizations"] },
  ];

  const toggleCourse = (courseName: string) => {
    setOpenCourse(openCourse === courseName ? null : courseName);
  };

  return (
    <>
      {/* Mobile Hamburger Button */}
      <div className="fixed top-0 left-0 z-50 flex items-center justify-between bg-gray-800 px-4 py-3 text-white sm:hidden w-full">
        <h1 className="text-lg font-bold">Courses</h1>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 focus:outline-none"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <nav
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-gray-800 p-4 text-white shadow-lg transition-transform
          sm:translate-x-0
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <ul className="space-y-4 mt-12 sm:mt-0">
          {courses.map((course) => (
            <li key={course.name}>
              <button
                onClick={() => toggleCourse(course.name)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-lg font-semibold hover:bg-gray-700"
              >
                <span>{course.name}</span>
                <span>{openCourse === course.name ? "▲" : "▼"}</span>
              </button>

              {openCourse === course.name && (
                <ul className="mt-2 space-y-2 pl-4">
                  {course.classes.map((cls) => (
                    <li key={cls}>
                      <Link
                        to={`${course.path}/${cls.toLowerCase()}`}
                        className="block rounded-md px-3 py-1 hover:bg-gray-700"
                      >
                        {cls}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={`${course.path}/classes`}
                      className="block rounded-md bg-blue-600 px-3 py-1 text-center hover:bg-blue-500"
                    >
                      Choose Your Class
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 sm:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default CoursesNavBar;
