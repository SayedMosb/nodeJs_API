import java.util.Date;

public class ap {
    private int p;

    public ap() {
        System.out.println("c s no-arg constaractor invoked");
        this(0);
    }

    public ap(int p) {
        p = p;
    }

    public void setp(int p) {
        p = p;
    }
}
