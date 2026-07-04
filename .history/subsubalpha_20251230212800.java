class alpha {
    static String s = "  ";

    protected alpha() {
        s += "alpha";
    }
}

class subalpha extends alpha {
    private subalpha() {
        s += "sub ";
    }
}

public class subsubalpha extends alpha {
    private subsubalpha() {
        s += "subsub ";

    }

    public static void main(String[] args) {
        new subsubalpha();
        System.out.println(s);
    }
}