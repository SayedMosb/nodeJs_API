class A {
    public A(String s) {
        System.out.print("A");
    }
}

public class B extends A {
    public revison(String s) {
        System.out.print("B");
    }

    public static void main(String[] args) {
        new B("c");
        System.out.println(" ");
    }
}