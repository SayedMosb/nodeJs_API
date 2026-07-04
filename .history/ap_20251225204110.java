
public class ap{
    public static void main(String []args){
        String content = new String(Files.readAllBytes(Paths.get("file.txt")), StandardCharsets.UTF_8);
    }
}