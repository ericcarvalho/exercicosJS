const students = [
    {name: "Rodolfo", testGrade: 7},
    {name: "Eric", testGrade: 5},
    {name: "Maria", testGrade: 8},
    {name: "João", testGrade: 9},
    {name: "Bruno", testGrade: 8},
    {name: "Carla", testGrade: 3},
    {name: "Ana", testGrade: 2},
    {name: "Julio", testGrade: 10},
];

const newStudents = students.map ( (user) => {
    
    return {
        name: user.name,
        classification: user.testGrade >= 6 ? 'Approved' : 'Reproved'
    }
});

console.log(newStudents)

