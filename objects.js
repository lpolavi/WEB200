class student {
    constructor(firstName, lastName, major, campus, id){
        this.firstName = firstName;
        this.lastName = lastName;
        this.major = major;
        this.campus = campus;
        this.id = id;
        
    }

    display(){
        console.log("First Name: " + this.firstName + " Last Name: " + this.lastName + " major: " + this.major + " campus: " + this.campus + " student Id: " + this.id);
    }
}

const student1 = new student("David", "Smith", "Arts", "North", "10001");
const student2 = new student("Mary", "Smith", "Engineering","North", "10002");
const student3 = new student("Mike", "Peters", "English", "South", "10003");

student1.display();
student2.display();
student3.display();