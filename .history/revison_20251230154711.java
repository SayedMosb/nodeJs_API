class A {
    public A(String s) {
        System.out.print("A");
    }
}

public class revison {
    public revison(String s) {
        System.out.print("B");
    }

    public static void main(String[] args) {
        new revison("c");
        System.out.println(" ");
    }
}