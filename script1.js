document.getElementById('newsletter-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    var email = document.getElementById('email').value;

    // Here you would make an AJAX call to your backend to handle the registration
    // For simplicity, I'll just log the values to the console
    console.log('Email:', email);

    // You can also display a success message or redirect the user to another page
    document.getElementById('message').innerText = 'Registration successful!';
});
