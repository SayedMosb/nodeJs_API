public class ap {
    public static void main(String[] args) {
        t y = new t();
        swap(y);
        System.out.print("a[0] = " + y.e1 + "a[1]: " + y.e2);

    }

    public static void swap(t s) {
        int temp = s.e1;
        s.e1 = s.e2;
        s.e2 = temp;
    }
}

class t {
    int e1 = 1;
    int e2 = 2;
}
