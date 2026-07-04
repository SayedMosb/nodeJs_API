public class revison {
    public static void main(String[] args) {
        t t1 = new t();
        t t2 = new t();
        System.out.println("t1[i] " + t1.i + "t1[j] " + t1.j);
        System.out.println("t2[i] " + t2.i + "t2[j] " + t2.j);

    }
}

class t {
    static int i = 0;
    int j = 0;

    public t() {
        i++;
        j++;
    }
}