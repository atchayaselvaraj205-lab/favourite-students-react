import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";

function FavouriteStudents() {

  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div>
      

      {
        favourites.map((student,index) => (
          <div key={student.id}>
            <p>
              {index+1}.{student.name}

              <button className="remove-btn" onClick={() => removeFavourite(student.id)}>
                Remove
              </button>
            </p>
          </div>
        ))
      }

    </div>
  );
}

export default FavouriteStudents;