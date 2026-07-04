// import java.util.Date;

// public class ap {
//     private int p;

//     public ap() {
//         System.out.println("c s no-arg constaractor invoked");
//         this(0);
//     }

//     public ap(int p) {
//         p = p;
//     }

//     public void setp(int p) {
//         p = p;
//     }
// }

public class circle {
    private double raduis;

    public circle(double raduis) {
        this.raduis = raduis;
    }

    public double getRaduis() {
        return raduis;
    }

    public double getArea() {
        return raduis * raduis * Math.PI;
    }
}

class B extends circle {
    private double length;

    B(double raduis, double length) {
        super(raduis);
        this.length = length;
    }

    @Override
    public double getArea() {
        return getArea() * length;
    }
}