let studentProfile = {
  name: "John",
  age: 20,
  scores: {
    thai: 40,
  },
  hobbies: ["Football", "Coding"],
};

let additionalHobbies = ["Painting", "Yoga"];

// Start coding here
function newStudentProfile(profile,newHobbies){
 
  return {...profile,hobbies: [...profile.hobbies, ...newHobbies]}
}

console.log(newStudentProfile(studentProfile,additionalHobbies));
