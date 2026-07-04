public class revison {
    public static void main(String[] args) {
        new Student().printPerson();
        new Person().printPerson();

    }
}

class Student extends Person {
    @Override
    public String getInfo() {
        return "Student";
    }
}

class Person {
    public String getInfo() {
        return "Person";
    }

    public void printPerson() {
        System.out.println(getInfo());
    }
}