// Class สำหรับรายวิชา
class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

// Class สำหรับนักศึกษา
class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[]) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    // Method เพิ่มรายวิชาใหม่
    addCourse(course: Course) {
        this.courses.push(course);
    }

    // Method คำนวณเกรดเฉลี่ย
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return total / this.courses.length;
    }

    // Method แสดงผลข้อมูลนักศึกษา
    showInfo() {
        console.log(`\nStudentID: ${this.studentID}, Name: ${this.name}`);
        console.log("Courses:");
        this.courses.forEach(course => {
            console.log(`- ${course.name}: ${course.grade}`);
        });
        console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
    }
}

// --------------------------
// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 วิชา
const student1 = new Student(1, "Somchai", [
    new Course("Math", 80),
    new Course("English", 75),
    new Course("Science", 85),
    new Course("History", 70)
]);

const student2 = new Student(2, "Suda", [
    new Course("Math", 90),
    new Course("English", 88),
    new Course("Science", 92),
    new Course("History", 85)
]);

const student3 = new Student(3, "Anan", [
    new Course("Math", 70),
    new Course("English", 65),
    new Course("Science", 75),
    new Course("History", 60)
]);

// เก็บนักศึกษาใน array
const students: Student[] = [student1, student2, student3];

// แสดงผลข้อมูลนักศึกษาทั้งหมด
console.log("=== ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา ===");
students.forEach(student => student.showInfo());

// เพิ่มรายวิชาใหม่ คนละ 1 วิชา
student1.addCourse(new Course("Art", 95));
student2.addCourse(new Course("Art", 90));
student3.addCourse(new Course("Art", 85));

// แสดงผลข้อมูลนักศึกษาทั้งหมด หลังเพิ่มรายวิชา
console.log("\n=== ข้อมูลนักศึกษาหลังเพิ่มรายวิชา ===");
students.forEach(student => student.showInfo());