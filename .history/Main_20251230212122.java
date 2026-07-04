class Grandparent {
    public void print() {
        System.out.println("Grandparent 's print()");
    }
}

class parent extends Grandparent {
    public void print() {
        System.out.println("parent 's print()");
    }

}

class child extends parent {
    public void print() {
        super.print();
        System.out.println("parent 's print()");
    }

}

public class Main {
    public static void main(String[] args) {
        child c = new child();
        c.print();

    }
}