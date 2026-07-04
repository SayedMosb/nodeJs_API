class Parent extends Grandparent {
    public void print() {
        System.out.println("Parent's print()");
    }

    public void printGrandparent() {
        super.print(); // هينادي على Grandparent
    }
}

class Child extends Parent {
    public void print() {
        printGrandparent(); // هينادي على Grandparent
        System.out.println("Child's print()");
    }
}

public class revison {
    public static void main(String[] args) {
        Child c = new Child();
        c.print();
    }
}
