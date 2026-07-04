class Grandparent {
    public void print() {
        System.out.println("Grandparent's print()");
    }
}

class Parent extends Grandparent {
    public void print() {
        System.out.println("Parent's print()");
    }
}

class Child extends Parent {
    public void print() {
        super.super.print();
        System.out.println("Child's print()");
    }
}

public class revison {
    public static void main(String[] args) {
        Child c = new Child();
        c.print();
    }
}
