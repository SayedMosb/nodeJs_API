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
