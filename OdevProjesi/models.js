// models.js
class Student {
    constructor(id, name, courses) {
        
        Object.defineProperty(this, 'id', {
            value: id,
            writable: false,     
            configurable: false, 
            enumerable: true     
        });

        this.name = name;
       
        this.courses = courses || [];
    }

    // Yeni bir ders ve not ekleme metodu
    addCourse(courseId, grade) {
        this.courses.push({ courseId, grade });
    }

    // Öğrencinin tüm derslerinin ortalamasını hesaplayan metod
    getAverage() {
        if (this.courses.length === 0) return 0;
        
        const sum = this.courses.reduce((total, course) => total + course.grade, 0);
        return sum / this.courses.length;
    }
}

module.exports = Student;