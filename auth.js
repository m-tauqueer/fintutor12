window.onload = function () {
    const clientId = document.querySelector('meta[name="google-signin-client_id"]').content;

    google.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredentialResponse
    });

    google.accounts.id.renderButton(
        document.getElementById("my-signin2"),
        { theme: "filled_black", size: "large", shape: "rectangular", width: "350", logo_alignment: "left" }  // customization attributes
    );

    google.accounts.id.prompt(); // Also display the One Tap dialog
}

// Callback when login succeeds
function handleCredentialResponse(response) {
    console.log("JWT ID token:", response.credential);

    // Here you would typically decode the JWT and get user info.
    // For this example, we'll just simulate it.
    const decodedToken = JSON.parse(atob(response.credential.split('.')[1]));
    const userName = decodedToken.name;
    const userImg = decodedToken.picture;

    document.getElementById('user-name').innerText = userName;
    document.getElementById('user-img').src = userImg;
    document.querySelector('.user-profile').style.display = 'flex';

    // Show main app, hide login
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
}

// Logout function
function signOut() {
    const modal = document.getElementById('signOutModal');
    modal.style.display = "block";

    document.getElementById('signOutYes').onclick = function () {
        google.accounts.id.disableAutoSelect();

        document.querySelector('.user-profile').style.display = 'none';
        document.getElementById('user-name').innerText = '';
        document.getElementById('user-img').src = '';

        // Show login, hide main app
        document.getElementById('login-container').style.display = 'flex';
        document.getElementById('main-app').style.display = 'none';

        // Re-prompt for login
        google.accounts.id.prompt();
        modal.style.display = "none";
    }

    document.getElementById('signOutNo').onclick = function () {
        modal.style.display = "none";
    }
}
