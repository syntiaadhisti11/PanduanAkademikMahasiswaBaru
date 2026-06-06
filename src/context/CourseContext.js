import React, {
  createContext,
  useContext,
  useState,
} from 'react';

const CourseContext = createContext();

export const CourseProvider = ({
  children,
}) => {
  const [selectedCourses, setSelectedCourses] =
    useState([]);

  const addCourse = (course) => {
    const exists = selectedCourses.find(
      (item) => item.id === course.id
    );

    if (!exists) {
      setSelectedCourses([
        ...selectedCourses,
        course,
      ]);
    }
  };

  const removeCourse = (courseId) => {
    setSelectedCourses(
      selectedCourses.filter(
        (course) =>
          course.id !== courseId
      )
    );
  };

  const clearCourses = () => {
    setSelectedCourses([]);
  };

  const totalSKS = selectedCourses.reduce(
    (total, course) =>
      total + course.sks,
    0
  );

  return (
    <CourseContext.Provider
      value={{
        selectedCourses,
        addCourse,
        removeCourse,
        clearCourses,
        totalSKS,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () =>
  useContext(CourseContext);