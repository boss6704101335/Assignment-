// กำหนด interface Employee
interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

// กำหนดข้อมูลพนักงานอย่างน้อย 3 คน
const employees: Employee[] = [
    { id: 1, name: "Somchai", position: "Manager", salary: 50000 },
    { id: 2, name: "Suda", position: "Developer", salary: 35000 },
    { id: 3, name: "Anan", position: "Designer", salary: 30000 }
];

// ฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

// แสดงผลข้อมูลพนักงานทั้งหมด
console.log("รายชื่อพนักงานทั้งหมด:");
employees.forEach(emp => {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

// ทดลองค้นหาพนักงาน
const searchName = "Suda";
const result = findEmployeeByName(searchName);

console.log("\n ผลการค้นหา:");
if (result) {
    console.log(`เจอพนักงาน: ID: ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`);
} else {
    console.log(`ไม่พบพนักงานชื่อ "${searchName}"`);
}
