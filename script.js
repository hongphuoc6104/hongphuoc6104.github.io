document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('typing-text');
    const terminal = document.getElementById('intro-terminal');
    const mainContent = document.getElementById('main-content');
    
    // Nội dung gõ ở màn hình chờ (có thể sửa lại cho ngầu hơn)
    const texts = [
        "Initializing system...",
        "Loading kernel: Nguyen Nhat Hong Phuoc",
        "Injecting dependencies: [Flutter, OpenCV, Vue.js]",
        "Booting up portfolio interface...",
        "ACCESS GRANTED."
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentText = '';

    function typeWriter() {
        if (lineIndex < texts.length) {
            if (charIndex < texts[lineIndex].length) {
                currentText += texts[lineIndex].charAt(charIndex);
                // Sử dụng innerHTML để nhận thẻ <br> nếu có
                textElement.innerHTML = currentText.replace(/\n/g, '<br>');
                charIndex++;
                // Tốc độ gõ ngẫu nhiên cho tự nhiên hơn
                setTimeout(typeWriter, Math.random() * 50 + 30); 
            } else {
                // Hết 1 dòng
                currentText += '<br>'; // Xuống dòng
                textElement.innerHTML = currentText;
                lineIndex++;
                charIndex = 0;
                 // Dừng lâu hơn sau mỗi dòng
                setTimeout(typeWriter, 400);
            }
        } else {
            // Gõ xong hết -> Kết thúc màn hình chờ sau 1s
            setTimeout(() => {
                terminal.style.opacity = '0'; // Fade out terminal
                terminal.style.transition = 'opacity 0.8s ease';
                
                setTimeout(() => {
                    terminal.style.display = 'none';
                    mainContent.classList.remove('hidden');
                    // Các class fade-in-up trong CSS sẽ tự chạy
                }, 800); // Đợi fade out xong mới ẩn hẳn
            }, 1000);
        }
    }

    // Bắt đầu hiệu ứng
    typeWriter();

    // Console log chào mừng
    console.log("%cSYSTEM READY.", "color: #ff4757; font-size: 16px; font-weight: bold;");
    console.log("Welcome to my digital workspace.");
});