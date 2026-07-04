public class ap {
    public static void main(String[] args) {
        t y1 = new t();
        t y2 = new t();
        System.out.println("y1 i " + y1.i + " y1 j " + y1.j);
        System.out.print("y2 i " + y2.i + " y2 j " + y2.j);
    }
}

class t {
    static int i = 0;
    int j = 0;

    t() {
        i++; // i = 2
        j = 1; // j = 1
    }
}
