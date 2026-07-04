public class revison {
    static void fun(rev2 n) {
        n.number++;
    }

    public static void main(String[] args) {
        rev2 obj = new rev2();
        obj.number = 1;
        fun(obj);
        System.out.println("number " + obj.number);

    }
}