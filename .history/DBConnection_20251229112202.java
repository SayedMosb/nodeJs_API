import java.sql.*;

public class DBConnection {

    public static Connection getConnection() {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/testdb",
                    "root",
                    "pass");

            return con;

        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public static boolean checkLogin(String user, String pass) {
        try {
            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/testdb",
                    "root",
                    "pass");

            String sql = "SELECT * FROM login WHERE user=? AND pass=?";
            PreparedStatement pst = con.prepareStatement(sql);

            pst.setString(1, user);
            pst.setString(2, pass);

            ResultSet rs = pst.executeQuery();

            if (rs.next()) {
                return true;
            } else {
                return false;

            }

        } catch (Exception e) {

            return false;
        }
    }
}
