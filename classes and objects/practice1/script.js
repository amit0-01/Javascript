let DATA = "secret information";
class User {
     constructor(name,email) {
        this.name = name;
        this.email =email;
     }

     viewData() {
        console.log("data = ", DATA);
     }
}

class Admin extends User {
    constructor(name, email) {
        super(name, email);
    }

    editData() {
        DATA = "some new value";
    }
}


let student1 = new User("amit", "abc@gmail.com");
let student2 = new User("amit", "def@gmail.com");

let teacher1 = new User("dean", "dean@college.com");
let admin1 = new Admin("admin", "admin@college.com");