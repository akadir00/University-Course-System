// analytics.js

// Belirli bir dersin (courseId) sınıf ortalamasını hesaplar
const calculateClassAverage = (students, courseId) => {
    let total = 0;
    let count = 0;

    students.forEach(student => {
        const course = student.courses.find(c => c.courseId === courseId);
        if (course) {
            total += course.grade;
            count++;
        }
    });

    return count === 0 ? 0 : (total / count).toFixed(2); 
};

// En yüksek genel ortalamaya sahip öğrenciyi bulur (.reduce ile)
const findTopStudent = (students) => {
    return students.reduce((best, current) => {
        return (current.getAverage() > best.getAverage()) ? current : best;
    });
};

// Higher-Order Function: Verilen kritere göre filtreleme yapar
const filterStudents = (students, criteriaFn) => {
    return students.filter(criteriaFn);
};

module.exports = {
    calculateClassAverage,
    findTopStudent,
    filterStudents
};