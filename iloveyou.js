<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>I Love You Loraine - Happy Valentine</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ffe6f0;
      overflow: hidden;
      font-family: 'Comic Sans MS', cursive, sans-serif;
    }

    .container {
      text-align: center;
      z-index: 1;
      position: relative;
    }

    /* Beating Heart */
    .heart {
      font-size: 5rem;
      color: #ff3366;
      animation: heartbeat 1s infinite;
    }

    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      25% { transform: scale(1.3); }
      50% { transform: scale(1); }
      75% { transform: scale(1.3); }
    }

    /* Animated Text */
    .text {
      font-size: 2.5rem;
      color: #ff3366;
      margin-top: 20px;
      opacity: 0;
      animation: fadeIn 2s forwards 1s, sparkle 1s infinite alternate;
    }

    .subtext {
      font-size: 2rem;
      color: #ff6699;
      margin-top: 10px;
      opacity: 0;
      animation: fadeIn 2s forwards 2s, sparkle 1s infinite alternate;
    }

    @keyframes fadeIn {
      to { opacity: 1; }
    }

    @keyframes sparkle {
      0% { text-shadow: 0 0 5px #fff, 0 0 10px #ff99cc, 0 0 15px #ff3366; }
      100% { text-shadow: 0 0 10px #fff, 0 0 20px #ff66aa, 0 0 30px #ff0033; }
    }

    /* Falling Hearts */
    .falling-heart {
      position: absolute;
      color: #ff3366;
      font-size: 1.5rem;
      animation: fall linear infinite;
      opacity: 0.8;
    }

    @keyframes fall {
      0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="heart">❤️</div>
    <div class="text">I Love You, Loraine 💖</div>
    <div class="subtext">Happy Valentine’s Day! 🌹</div>
  </div>

  <script>
    // Function to create falling hearts
    function createFallingHeart() {
      const heart = document.createElement('div');
      heart.className = 'falling-heart';
      heart.textContent = '❤️';
      heart.style.left = Math.random() * window.innerWidth + 'px';
      heart.style.animationDuration = (Math.random() * 3 + 3) + 's'; // 3-6s
      heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 6000); // Remove after animation
    }

    // Generate hearts continuously
    setInterval(createFallingHeart, 300);
  </script>
</body>
</html>
