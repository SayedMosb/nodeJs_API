class Grandparent {
    Grandparent() {
        System.out.println("Grandparent's print()");
    }
}

class Parent extends Grandparent {
    Parent() {
        System.out.println("Parent's print()");
    }
}

class Child extends Parent {
    Child() {
        System.out.println("Child's print()");
    }
}

public class revison {
    public static void main(String[] args) {
        new Child();

    }
}
