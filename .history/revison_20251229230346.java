public class revison {
    public static void main(String[] args) {
        new Student();
        new Person();

    }
}

class Student extends Person {
    @Override
    public String getInfo() {
        return "Student";
    }
}

class Person {
    @Override
    public String getInfo() {
        return "Person";
    }

}