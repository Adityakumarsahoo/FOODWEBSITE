document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    var username = document.getElementById('username').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    // Here you would make an AJAX call to your backend to handle the registration
    // For simplicity, I'll just log the values to the console
    console.log('Username:', username);
    console.log('Email:', email);
    console.log('Password:', password);

    // You can also display a success message or redirect the user to another page
    document.getElementById('message').innerText = 'Registration successful!';
});
