// loader that creates DOM elements poorly
var script = document.createElement('script'); script.innerHTML = "console.log('dynamic script loaded')";
document.head.appendChild(script);
