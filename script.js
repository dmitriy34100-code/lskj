document.getElementById('proxy-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const url = document.getElementById('url-input').value;
    const frame = document.getElementById('proxy-frame');
    
    // Используем публичный анонимайзер (пример для демонстрации)
    // Внимание: для полноценной работы YouTube лучше развернуть Ultraviolet
    const proxyUrl = "api.allorigins.win" + encodeURIComponent(url);
    
    // Более надежный вариант для GitHub - использование встроенных песочниц
    if (url) {
        frame.src = "www.croxyproxy.com" + btoa(url);
        frame.style.display = "block";
    }
});
