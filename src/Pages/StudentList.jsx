import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";

function Students() {

  const { favourites, addFavourite } = useContext(StudentContext);

  const students = [
    { id: 1, name: "Bharath" },
    { id: 2, name: "Praveen" },
    { id: 3, name: "Kumar" },
    { id: 4, name: "Ramya" },
    { id: 5, name: "Monica" }
  ];

  return (
    <div>
     

      {students.map((student) => {

        const added = favourites.some(
          (fav) => fav.id === student.id
        );

        return (
          <p key={student.id}>
            {student.id}. {student.name}

            <button
              disabled={added}
              onClick={() => addFavourite(student)}
            >
              {added ? "Added" : "Add to Favourite"}
            </button>
          </p>
        );
      })}

    </div>
  );
}

export default Students;