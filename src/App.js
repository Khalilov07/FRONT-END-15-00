import "./App.css";
import CourseItem from "./components/CourseItem/CourseItem";

function App() {
  //             0     1      2
  // const array = [1, "Hello", false]

  // console.log(array[0])
  // console.log(array[0])
  // console.log(array[1])

  // props - объект с данными которые передаются в компонент

  //                   0        1        2         3
  const arrayMens = ["Aiat", "Insan", "Bahram", "Meder"];

  const arrayGirls = ["Halima", "Saminura", "Nazik", "Hanzada"];

  const courses = [
    {
      name: "HTML",
      duration: 3,
      descr: "Html - its good",
      time: 2,
      id: 1,
      status: "finish",
    },
    {
      name: "CSS",
      duration: 3,
      descr: "CSS - its good",
      time: 2,
      id: 2,
      status: "finish",
    },
    {
      name: "JS",
      duration: 3,
      descr: "JS - its good",
      time: 2,
      id: 3,
      status: "unFinished",
    },
    {
      name: "REACT JS",
      duration: 3,
      descr: "REACT JS - its good",
      time: 2,
      id: 4,
      status: "unFinished",
    },
  ];

  // == - не строгое неравенство ()
  // === - строгое

  // const getCourse = (courses) => {
  //   return courses.filter((course) => course.status == "unFinished");
  // };

  const getCourse = ( newCourses ) => {
    return newCourses.filter(course => course.status == "unFinished")
  }

  console.log(getCourse(courses))

  // filter -

  const numbers = [1, 3, 5, 8, 10, 20, 25, 30, 40, 50];

  const newNumbers = numbers.filter((number) => number > 10);

  console.log(newNumbers);

  // не завершеные курсы вывести

  return (
    <div className="App">
      <header className="header">
        <div className="headerWrapper">
          <div className="headerLogo">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR82C52y5HRJAXyq6OdNfwM_pzrgkFjBbFKGnjDxmmTHJRxB9elTXErd98&s=10"
              alt=""
            />
          </div>

          {/* маркированый список */}
          <ul className="headerList">
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">Course</a>
            </li>
            <li>
              <a href="">About Us</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>
        </div>
      </header>

      <div className="coursesList">
        {/* <h2 style={{ color: "pink" }}>
          Boys:{" "}
          {arrayMens.map((boy) => (
            <h3>{boy}</h3>
          ))}{" "}
        </h2>
        <h2>Girls:</h2> */}

        {/* () => function - arrow function стрелочная функция */}

        {courses.map(course => (
          <CourseItem
            key={course.id}
            title={course.name}
            duration={course.duration}
            descr={course.descr}
            time={course.time}
            status={course.status}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

// import - мы что запршиваем компонент
// Import "название компонента" from (из или от куда) ""
