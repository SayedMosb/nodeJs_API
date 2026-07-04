import javax.swing.*;

public class LoginPage {

    public static void main(String[] args) {

        JFrame f = new JFrame("Login Page");

        JLabel l1 = new JLabel("Username");
        JLabel l2 = new JLabel("Password");

        JTextField txtUser = new JTextField(20);
        JPasswordField txtPass = new JPasswordField();

        JButton btnOk = new JButton("OK");
        JButton btnCancel = new JButton("Cancel");

        f.setLayout(null);

        l1.setBounds(50, 50, 80, 30);
        txtUser.setBounds(150, 50, 150, 30);

        l2.setBounds(50, 100, 80, 30);
        txtPass.setBounds(150, 100, 150, 30);

        btnOk.setBounds(80, 160, 80, 30);
        btnCancel.setBounds(180, 160, 80, 30);

        f.add(l1);
        f.add(txtUser);
        f.add(l2);
        f.add(txtPass);
        f.add(btnOk);
        f.add(btnCancel);

        btnOk.addActionListener(e -> {
            String user = txtUser.getText();
            String pass = String.valueOf(txtPass.getPassword());

            if (DBConnection.checkLogin(user, pass)) {
                JOptionPane.showMessageDialog(f, "Login Successful");
            } else {
                JOptionPane.showMessageDialog(f, "Invalid Username or Password");
            }
        });

        btnCancel.addActionListener(e -> System.exit(0));

        f.setSize(400, 300);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
