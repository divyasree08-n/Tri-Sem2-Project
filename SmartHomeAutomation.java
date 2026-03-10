import java.util.*;

// Device class
class Device {
    String name;
    boolean status;

    Device(String name) {
        this.name = name;
        this.status = false;
    }

    void toggle() {
        status = !status;
    }

    void display() {
        System.out.println(name + " : " + (status ? "ON" : "OFF"));
    }
}

// Smart Home System
class SmartHomeSystem {

    ArrayList<Device> devices = new ArrayList<>();
    Queue<String> notifications = new LinkedList<>();

    // Add device
    void addDevice(String name) {
        devices.add(new Device(name));
        notifications.add(name + " device added.");
    }

    // Toggle device
    void toggleDevice(String name) {
        for (Device d : devices) {
            if (d.name.equalsIgnoreCase(name)) {
                d.toggle();
                notifications.add(name + " turned " + (d.status ? "ON" : "OFF"));
                return;
            }
        }
        System.out.println("Device not found.");
    }

    // Display devices
    void showDevices() {
        System.out.println("\nSmart Home Devices:");
        for (Device d : devices) {
            d.display();
        }
    }

    // Show notifications
    void showNotifications() {
        System.out.println("\nNotifications:");
        while (!notifications.isEmpty()) {
            System.out.println(notifications.poll());
        }
    }
}

// Main Class
public class SmartHomeAutomation {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        SmartHomeSystem home = new SmartHomeSystem();

        // default devices
        home.addDevice("AC");
        home.addDevice("Fan");
        home.addDevice("TV");
        home.addDevice("Lights");
        home.addDevice("Curtains");

        int choice;

        do {
            System.out.println("\n----- SMART HOME MENU -----");
            System.out.println("1. Show Devices");
            System.out.println("2. Toggle Device");
            System.out.println("3. Add Device");
            System.out.println("4. Show Notifications");
            System.out.println("5. Exit");

            System.out.print("Enter choice: ");
            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:
                    home.showDevices();
                    break;

                case 2:
                    System.out.print("Enter device name: ");
                    String device = sc.nextLine();
                    home.toggleDevice(device);
                    break;

                case 3:
                    System.out.print("Enter new device name: ");
                    String newDevice = sc.nextLine();
                    home.addDevice(newDevice);
                    break;

                case 4:
                    home.showNotifications();
                    break;

                case 5:
                    System.out.println("Exiting Smart Home System...");
                    break;

                default:
                    System.out.println("Invalid choice.");
            }

        } while (choice != 5);
    }
}