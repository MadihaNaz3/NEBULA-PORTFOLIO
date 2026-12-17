function changePassword() {
    const oldPassword = prompt("Enter Current Password:");
    const savedPassword = localStorage.getItem("nebulaAdminPassword") || "Madiha@123";

    if (oldPassword !== savedPassword) {
        alert("Incorrect Current Password!");
        return;
    }

    const newPassword = prompt("Enter New Password:");

    if (!newPassword || !newPassword.trim()) {
        alert("Password cannot be empty!");
        return;
    }

    const confirmPassword = prompt("Confirm New Password:");

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    localStorage.setItem("nebulaAdminPassword", newPassword);
    alert("Password Changed Successfully!");
}

const savedPassword = localStorage.getItem("nebulaAdminPassword") || "Madiha@123";
const enteredPassword = prompt("Enter Admin Password:");

if (enteredPassword !== savedPassword) {
    alert("Wrong Password!");
    window.location.href = "../index.html";
}