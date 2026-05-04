<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Error 404 - Anima Unity</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #FFD670 0%, #E9FF70 50%, #70D6FF 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .browser-window {
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
            max-width: 900px;
            width: 100%;
            overflow: hidden;
        }

        .browser-header {
            background: linear-gradient(to right, #A076F9, #8A54F7);
            padding: 12px 16px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .browser-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
        }

        .dot-red { background: #FF70A6; }
        .dot-yellow { background: #FFD670; }
        .dot-green { background: #E9FF70; }

        .error-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 80px 60px;
            gap: 60px;
        }

        .illustration {
            flex: 0 0 300px;
        }

        .text-content {
            flex: 1;
        }

        .error-code {
            font-size: 14px;
            color: #8A54F7;
            margin-bottom: 8px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
        }

        .error-code::after {
            content: '';
            display: block;
            width: 40px;
            height: 3px;
            background: linear-gradient(to right, #A076F9, #FF70A6);
            margin-top: 8px;
            border-radius: 2px;
        }

        h1 {
            font-size: 48px;
            color: #1a1a1a;
            margin-bottom: 20px;
            line-height: 1.2;
            font-weight: 700;
        }

        .highlight {
            background: linear-gradient(120deg, #FFD670 0%, #E9FF70 100%);
            padding: 0 8px;
            border-radius: 4px;
        }

        p {
            font-size: 16px;
            color: #666;
            margin-bottom: 32px;
            line-height: 1.6;
        }

        .home-button {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: linear-gradient(135deg, #A076F9 0%, #8A54F7 100%);
            color: white;
            padding: 14px 28px;
            border-radius: 12px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            font-size: 15px;
            box-shadow: 0 4px 15px rgba(160, 118, 249, 0.3);
        }

        .home-button:hover {
            background: linear-gradient(135deg, #8A54F7 0%, #7B35F4 100%);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(160, 118, 249, 0.4);
        }

        .arrow {
            font-size: 18px;
            transition: transform 0.3s ease;
        }

        .home-button:hover .arrow {
            transform: translateX(4px);
        }

        /* SVG Illustration Styles */
        .pet {
            animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
        }

        .heart {
            animation: heartbeat 1.5s ease-in-out infinite;
            transform-origin: center;
        }

        @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            10%, 30% { transform: scale(1.1); }
            20%, 40% { transform: scale(1); }
        }

        .paw {
            animation: pawPrint 3s ease-in-out infinite;
        }

        @keyframes pawPrint {
            0%, 100% { opacity: 0.3; transform: scale(0.9); }
            50% { opacity: 1; transform: scale(1.1); }
        }

        .sparkle {
            animation: sparkle 2s ease-in-out infinite;
        }

        @keyframes sparkle {
            0%, 100% { opacity: 0.5; transform: scale(0.8) rotate(0deg); }
            50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        }

        @media (max-width: 768px) {
            .error-content {
                flex-direction: column;
                padding: 40px 30px;
                gap: 40px;
                text-align: center;
            }

            .illustration {
                flex: 0 0 auto;
                max-width: 250px;
            }

            h1 {
                font-size: 36px;
            }

            .error-code::after {
                margin-left: auto;
                margin-right: auto;
            }
        }
    </style>
</head>
<body>
    <div class="browser-window">
        <div class="browser-header">
            <div class="browser-dot dot-red"></div>
            <div class="browser-dot dot-yellow"></div>
            <div class="browser-dot dot-green"></div>
        </div>
        
        <div class="error-content">
            <div class="illustration">
                <svg viewBox="0 0 300 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Background paws -->
                    <g class="paw" style="animation-delay: 0s;">
                        <circle cx="80" cy="100" r="4" fill="#FFD670" opacity="0.4"/>
                        <circle cx="75" cy="90" r="3" fill="#FFD670" opacity="0.4"/>
                        <circle cx="85" cy="90" r="3" fill="#FFD670" opacity="0.4"/>
                        <circle cx="80" cy="85" r="2.5" fill="#FFD670" opacity="0.4"/>
                    </g>
                    
                    <g class="paw" style="animation-delay: 1s;">
                        <circle cx="240" cy="120" r="4" fill="#FF70A6" opacity="0.4"/>
                        <circle cx="235" cy="110" r="3" fill="#FF70A6" opacity="0.4"/>
                        <circle cx="245" cy="110" r="3" fill="#FF70A6" opacity="0.4"/>
                        <circle cx="240" cy="105" r="2.5" fill="#FF70A6" opacity="0.4"/>
                    </g>

                    <!-- Main character - Cute cat -->
                    <g class="pet">
                        <!-- Cat body -->
                        <ellipse cx="150" cy="180" rx="50" ry="45" fill="#FF9770"/>
                        <ellipse cx="150" cy="175" rx="45" ry="40" fill="#FFB094"/>
                        
                        <!-- Cat head -->
                        <circle cx="150" cy="120" r="40" fill="#FF9770"/>
                        <circle cx="150" cy="118" r="35" fill="#FFB094"/>
                        
                        <!-- Ears -->
                        <path d="M120 100 L115 75 L135 95 Z" fill="#FF9770"/>
                        <path d="M180 100 L185 75 L165 95 Z" fill="#FF9770"/>
                        <path d="M122 98 L120 85 L132 96 Z" fill="#FFD670"/>
                        <path d="M178 98 L180 85 L168 96 Z" fill="#FFD670"/>
                        
                        <!-- Face details -->
                        <!-- Eyes -->
                        <ellipse cx="135" cy="115" rx="8" ry="10" fill="#2C3E50"/>
                        <ellipse cx="165" cy="115" rx="8" ry="10" fill="#2C3E50"/>
                        <ellipse cx="137" cy="113" rx="3" ry="4" fill="white"/>
                        <ellipse cx="167" cy="113" rx="3" ry="4" fill="white"/>
                        
                        <!-- Nose -->
                        <path d="M150 125 L145 132 L155 132 Z" fill="#E65A4B"/>
                        
                        <!-- Mouth -->
                        <path d="M150 132 Q140 138 135 135 M150 132 Q160 138 165 135" 
                              stroke="#2C3E50" stroke-width="2" fill="none" stroke-linecap="round"/>
                        
                        <!-- Whiskers -->
                        <line x1="110" y1="120" x2="130" y2="118" stroke="#2C3E50" stroke-width="1.5"/>
                        <line x1="110" y1="125" x2="130" y2="125" stroke="#2C3E50" stroke-width="1.5"/>
                        <line x1="190" y1="120" x2="170" y2="118" stroke="#2C3E50" stroke-width="1.5"/>
                        <line x1="190" y1="125" x2="170" y2="125" stroke="#2C3E50" stroke-width="1.5"/>
                        
                        <!-- Paws -->
                        <ellipse cx="130" cy="215" rx="12" ry="15" fill="#FF9770"/>
                        <ellipse cx="170" cy="215" rx="12" ry="15" fill="#FF9770"/>
                        
                        <!-- Tail -->
                        <path d="M195 170 Q220 180 215 200" stroke="#FF9770" stroke-width="18" 
                              fill="none" stroke-linecap="round"/>
                    </g>
                    
                    <!-- Heart above cat -->
                    <g class="heart">
                        <path d="M150 85 C150 85 145 75 135 75 C125 75 120 82 120 90 C120 100 150 115 150 115 C150 115 180 100 180 90 C180 82 175 75 165 75 C155 75 150 85 150 85 Z" 
                              fill="#FF70A6"/>
                        <path d="M150 88 C150 88 147 82 142 82 C137 82 134 86 134 91 C134 97 150 106 150 106 C150 106 166 97 166 91 C166 86 163 82 158 82 C153 82 150 88 150 88 Z" 
                              fill="#FFB8D1"/>
                    </g>
                    
                    <!-- Sparkles -->
                    <g class="sparkle" style="animation-delay: 0s;">
                        <path d="M90 160 L92 165 L97 167 L92 169 L90 174 L88 169 L83 167 L88 165 Z" fill="#FFD670"/>
                    </g>
                    <g class="sparkle" style="animation-delay: 0.5s;">
                        <path d="M210 180 L211 183 L214 184 L211 185 L210 188 L209 185 L206 184 L209 183 Z" fill="#70D6FF"/>
                    </g>
                    <g class="sparkle" style="animation-delay: 1s;">
                        <path d="M180 240 L181 242 L183 243 L181 244 L180 246 L179 244 L177 243 L179 242 Z" fill="#E9FF70"/>
                    </g>
                    
                    <!-- Question mark -->
                    <text x="200" y="150" font-size="32" fill="#A076F9" font-weight="700" opacity="0.7">?</text>
                    
                    <!-- Ground line -->
                    <line x1="100" y1="235" x2="200" y2="235" stroke="#A076F9" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
                </svg>
            </div>
            
            <div class="text-content">
                <div class="error-code">Error 404</div>
                <h1>This pet needs <span class="highlight">rescuing!</span></h1>
                <p>The page you're looking for has wandered off. Let's get you back to safety and find the animals that need our help.</p>
                <a href="{{ url('/') }}" class="home-button">
                    🏠 Back to Home
                    <span class="arrow">→</span>
                </a>
            </div>
        </div>
    </div>
</body>
</html>