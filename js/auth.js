window.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }
    
    const username = sessionStorage.getItem('username');
    const nav = document.querySelector('.nav-links');
    const userInfo = document.createElement('li');
    userInfo.innerHTML = `
        <span style="color: white;">欢迎，${username}</span>
        <a href="#" id="logout" style="margin-left: 10px;">退出</a>
    `;
    nav.appendChild(userInfo);
    
    document.getElementById('logout').addEventListener('click', function(e) {
        e.preventDefault();
        sessionStorage.clear();
        window.location.href = 'login.html';
    });
}); 