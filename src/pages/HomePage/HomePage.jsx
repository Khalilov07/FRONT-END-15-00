import React from "react";
import CourseItem from "../../components/CourseItem/CourseItem";

const HomePage = (props) => {
  return (
    <div className="coursesList">
      {/* <h2 style={{ color: "pink" }}>
          Boys:{" "}
          {arrayMens.map((boy) => (
            <h3>{boy}</h3>
          ))}{" "}
        </h2>
        <h2>Girls:</h2> */}

      {/* () => function - arrow function стрелочная функция */}

      {props.courses.map((course) => (
        <CourseItem
          key={course.id}
          title={course.name}
          duration={course.duration}
          descr={course.descr}
          time={course.time}
          status={course.status}
          id={course.id}
        />
      ))}
    </div>
  );
};

export default HomePage;
