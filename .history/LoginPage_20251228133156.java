import javax.swing.*;
import java.awt.*;

public class LoginPage extends JFrame {

    public LoginPage() {
        // عنوان النافذة
        setTitle("Login Page");

        // حجم النافذة
        setSize(400, 300);

        // إغلاق البرنامج عند غلق النافذة
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        // توسيط النافذة
        setLocationRelativeTo(null);

        // استخدام Layout
        setLayout(new BorderLayout());

        // ====== Title Label ======
        JLabel titleLabel = new JLabel("Login", JLabel.CENTER);
        titleLabel.setFont(new Font("Arial", Font.BOLD, 20));
        add(titleLabel, BorderLayout.NORTH);

        // ====== Center Panel ======
        JPanel centerPanel = new JPanel();
        centerPanel.setLayout(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(10, 10, 10, 10);

        // Username Label
        gbc.gridx = 0;
        gbc.gridy = 0;
        centerPanel.add(new JLabel("Username:"), gbc);

        // Username TextField
        gbc.gridx = 1;
        JTextField usernameField = new JTextField(15);
        centerPanel.add(usernameField, gbc);

        // Password Label
        gbc.gridx = 0;
        gbc.gridy = 1;
        centerPanel.add(new JLabel("Password:"), gbc);

        // Password Field
        gbc.gridx = 1;
        JPasswordField passwordField = new JPasswordField(15);
        centerPanel.add(passwordField, gbc);

        add(centerPanel, BorderLayout.CENTER);

        // ====== Buttons Panel ======
        JPanel buttonPanel = new JPanel();

        JButton okButton = new JButton("OK");
        JButton cancelButton = new JButton("Cancel");

        buttonPanel.add(okButton);
        buttonPanel.add(cancelButton);

        add(buttonPanel, BorderLayout.SOUTH);
    }

    public static void main(String[] args) {
        new LoginPage().setVisible(true);
    }
}
