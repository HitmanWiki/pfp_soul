// Trait data with SOULGUY aesthetic
var traitData = {
    hat: [
        {
            src: "assets/hat assets/beach hat.png",
            type: "image",
            position: "top",
            scale: 2.65,
            offsetY: 0.75,
            aura: true
        },
        {
            src: "assets/hat assets/fishing hat.png",
            type: "image",
            position: "top",
            scale: 2.65,
            offsetY: 0.75,
            glow: "#00D4FF"
        },
        {
            src: "assets/hat assets/headband karate.png",
            type: "image",
            position: "top",
            scale: 2.65,
            offsetY: 0.75,
            aura: true
        },
        {
            src: "assets/hat assets/hiking beanie.png",
            type: "image",
            position: "top",
            scale: 2.65,
            offsetY: 0.75
        },
        {
            src: "assets/hat assets/santa hat.png",
            type: "image",
            position: "top",
            scale: 2.65,
            offsetY: 0.75,
            glow: "#FF6B9D"
        }
    ],
    glasses: [
        {
            src: "assets/glasses assets/6.png",
            type: "image",
            position: "face",
            scale: 4.5,
            offsetY: 0,
            glow: "#00FFD4"
        },
        {
            src: "assets/glasses assets/7.png",
            type: "image",
            position: "face",
            scale: 4.5,
            offsetY: 0,
            aura: true
        },
        {
            src: "assets/glasses assets/8.png",
            type: "image",
            position: "face",
            scale: 4.5,
            offsetY: 0
        },
        {
            src: "assets/glasses assets/9.png",
            type: "image",
            position: "face",
            scale: 4.5,
            offsetY: 0,
            glow: "#00D4FF"
        }
    ],
    necklace: [
        {
            src: "assets/top assets/1.png",
            type: "image",
            position: "neck",
            scale: 3.5,
            offsetY: 0.2
        },
        {
            src: "assets/top assets/2.png",
            type: "image",
            position: "neck",
            scale: 3.5,
            offsetY: 0.2,
            glow: "#FFD166"
        },
        {
            src: "assets/top assets/3.png",
            type: "image",
            position: "neck",
            scale: 3.5,
            offsetY: 0.2,
            aura: true
        },
        {
            src: "assets/top assets/4.png",
            type: "image",
            position: "neck",
            scale: 3.5,
            offsetY: 0.2
        },
        {
            src: "assets/top assets/5.png",
            type: "image",
            position: "neck",
            scale: 3.5,
            offsetY: 0.2,
            glow: "#00FFD4"
        }
    ],
    clothes: [
        {
            src: "assets/clothes assets/1.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5
        },
        {
            src: "assets/clothes assets/2.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5,
            aura: true
        },
        {
            src: "assets/clothes assets/3.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5
        },
        {
            src: "assets/clothes assets/5.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5,
            glow: "#00D4FF"
        },
        {
            src: "assets/clothes assets/6.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5
        },
        {
            src: "assets/clothes assets/7.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5
        },
        {
            src: "assets/clothes assets/8.png",
            type: "image",
            position: "body",
            scale: 1.6,
            offsetX: 2,
            offsetY: -0.5
        }
    ],
    base: [
        {
            src: "assets/12.png",
            type: "image",
            position: "base",
            scale: 1.0,
            aura: true
        }
    ],
    background: [
        {
            type: "gradient",
            name: "Transparent",
            gradient: ["transparent", "transparent"]
        },
        {
            src: "assets/background/1.png",
            type: "image",
            name: "Grid"
        },
        {
            src: "assets/background/2.png",
            type: "image",
            name: "Pattern"
        },
        {
            type: "gradient",
            name: "Icy Blue",
            gradient: ["#0A0E17", "#121826"]
        },
        {
            type: "gradient",
            name: "Teal Glow",
            gradient: ["#001119", "#003344"]
        },
        {
            type: "gradient",
            name: "Deep Space",
            gradient: ["#000811", "#001122"]
        },
        "assets/background/1.png",
        "assets/background/2.png",
        "assets/background/3.png",
        "assets/background/4.png",
        "assets/background/5.png",
        "assets/background/6.png",
        "assets/background/7.png",
        "assets/background/8.png",
        "assets/background/9.png",
        "assets/background/10.png",
        "assets/background/11.png",
        "assets/background/12.png"
    ]
};

// Layer order from TOP to BOTTOM
var layerOrder = ['hat', 'glasses', 'necklace', 'clothes', 'base', 'background'];

var selectedTraits = {
    hat: null,
    glasses: null,
    necklace: null,
    clothes: null,
    base: traitData.base[0],
    background: traitData.background[0]
};

var canvas = document.getElementById("pfpCanvas");
var ctx = canvas.getContext("2d");

// Track loaded images
var loadedImages = {};

// SOULGUY character positioning
var characterData = {
    faceCenterX: 512,
    faceCenterY: 400,
    headWidth: 350,
    headHeight: 400,
    eyeLevelY: 380,
    eyeDistance: 120,
    bodyCenterY: 650,
    neckCenterY: 450,
    bodyWidth: 600,
    bodyHeight: 800
};

// Adjustment controls
var adjustmentControls = {
    hat: { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 },
    glasses: { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 },
    necklace: { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 },
    clothes: { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 }
};

function generateRandomId() {
    return Math.floor(10000 + Math.random() * 90000);
}

function loadImage(src, callback) {
    if (loadedImages[src] && loadedImages[src].complete) {
        callback(loadedImages[src]);
        return;
    }
    
    var img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = function() {
        loadedImages[src] = img;
        callback(img);
    };
    img.onerror = function() {
        console.error("Failed to load image:", src);
        var fallback = new Image();
        fallback.onload = function() {
            loadedImages[src] = fallback;
            callback(fallback);
        };
        fallback.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23000'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='10' text-anchor='middle' dy='.3em' fill='%2300D4FF'%3E⚡%3C/text%3E%3C/svg%3E";
    };
    img.src = src;
}

function updateCurrentSelection() {
    var selectionDiv = document.getElementById('currentSelection');
    var html = '';
    
    for (var i = 0; i < layerOrder.length; i++) {
        var layer = layerOrder[i];
        var src = selectedTraits[layer];
        
        if (src) {
            var traitName = 'None';
            
            if (typeof src === "object") {
                if (src.gradient) {
                    traitName = src.name || "Gradient";
                } else if (src.type === "image") {
                    var filename = src.src ? src.src.split('/').pop().replace('.png', '') : src.name || "Image";
                    traitName = formatTraitName(filename);
                } else if (src.name) {
                    traitName = src.name;
                }
            } else if (typeof src === "string") {
                var filename = src.split('/').pop().replace('.png', '');
                traitName = formatTraitName(filename);
            }
            
            // Add glow/aura indicator
            var effectIndicator = '';
            if (src && typeof src === "object") {
                if (src.aura) effectIndicator = ' ✨';
                if (src.glow) effectIndicator = ' 💫';
            }
            
            html += '<div class="selection-item"><span class="selection-icon">⚡</span> ' + 
                    layer.charAt(0).toUpperCase() + layer.slice(1) + ': <strong>' + 
                    traitName + effectIndicator + '</strong></div>';
        }
    }
    
    selectionDiv.innerHTML = html || '<div class="selection-placeholder"><span class="placeholder-icon">🌀</span> No traits selected</div>';
}

function formatTraitName(filename) {
    return filename.replace(/\b\w/g, function(l) { return l.toUpperCase(); })
                   .replace(/assets/g, '')
                   .replace(/\.png$/g, '')
                   .replace(/_/g, ' ')
                   .replace(/\s+/g, ' ')
                   .trim();
}

function applyGlowEffect(x, y, width, height, color) {
    ctx.save();
    
    // Create glow effect
    var gradient = ctx.createRadialGradient(
        x + width/2, y + height/2, 0,
        x + width/2, y + height/2, Math.max(width, height) * 0.6
    );
    gradient.addColorStop(0, color + "80");
    gradient.addColorStop(1, "transparent");
    
    ctx.fillStyle = gradient;
    ctx.fillRect(x - width/2, y - height/2, width * 2, height * 2);
    
    ctx.restore();
}

function drawHatWithPositioning(hatImg, hatData) {
    var adjustments = adjustmentControls.hat;
    
    var hatWidth = characterData.headWidth * (hatData.scale || 2.65) * adjustments.scale;
    var hatHeight = hatImg.height * (hatWidth / hatImg.width);
    
    var baseHatY = characterData.faceCenterY - (characterData.headHeight / 2) - 
                   ((hatData.offsetY || 0.75) * characterData.headHeight);
    
    var hatX = characterData.faceCenterX - (hatWidth / 2) + adjustments.offsetX;
    var hatY = baseHatY + adjustments.offsetY;
    
    // Apply glow effect if specified
    if (hatData.glow) {
        applyGlowEffect(hatX, hatY, hatWidth, hatHeight, hatData.glow);
    } else if (hatData.aura) {
        applyGlowEffect(hatX, hatY, hatWidth, hatHeight, "#00D4FF");
    }
    
    ctx.save();
    
    if (adjustments.rotation !== 0) {
        ctx.translate(hatX + hatWidth/2, hatY + hatHeight/2);
        ctx.rotate(adjustments.rotation * Math.PI / 180);
        ctx.translate(-(hatX + hatWidth/2), -(hatY + hatHeight/2));
    }
    
    ctx.drawImage(hatImg, hatX, hatY, hatWidth, hatHeight);
    ctx.restore();
}

function drawGlassesWithPositioning(glassesImg, glassesData) {
    var adjustments = adjustmentControls.glasses;
    
    var glassesWidth = characterData.eyeDistance * 1.5 * (glassesData.scale || 4.5) * adjustments.scale;
    var glassesHeight = glassesImg.height * (glassesWidth / glassesImg.width);
    
    var glassesX = characterData.faceCenterX - (glassesWidth / 2) + adjustments.offsetX;
    var glassesY = characterData.eyeLevelY - (glassesHeight / 2) + adjustments.offsetY;
    
    // Apply glow effect if specified
    if (glassesData.glow) {
        applyGlowEffect(glassesX, glassesY, glassesWidth, glassesHeight, glassesData.glow);
    } else if (glassesData.aura) {
        applyGlowEffect(glassesX, glassesY, glassesWidth, glassesHeight, "#00FFD4");
    }
    
    ctx.save();
    
    if (adjustments.rotation !== 0) {
        ctx.translate(glassesX + glassesWidth/2, glassesY + glassesHeight/2);
        ctx.rotate(adjustments.rotation * Math.PI / 180);
        ctx.translate(-(glassesX + glassesWidth/2), -(glassesY + glassesHeight/2));
    }
    
    ctx.drawImage(glassesImg, glassesX, glassesY, glassesWidth, glassesHeight);
    ctx.restore();
}

function drawNecklaceWithPositioning(necklaceImg, necklaceData) {
    var adjustments = adjustmentControls.necklace;
    
    var necklaceWidth = characterData.headWidth * 0.8 * (necklaceData.scale || 3.5) * adjustments.scale;
    var necklaceHeight = necklaceImg.height * (necklaceWidth / necklaceImg.width);
    
    var necklaceX = characterData.faceCenterX - (necklaceWidth / 2) + adjustments.offsetX;
    var necklaceY = characterData.neckCenterY - (necklaceHeight / 2) + adjustments.offsetY;
    
    // Apply glow effect if specified
    if (necklaceData.glow) {
        applyGlowEffect(necklaceX, necklaceY, necklaceWidth, necklaceHeight, necklaceData.glow);
    } else if (necklaceData.aura) {
        applyGlowEffect(necklaceX, necklaceY, necklaceWidth, necklaceHeight, "#FFD166");
    }
    
    ctx.save();
    
    if (adjustments.rotation !== 0) {
        ctx.translate(necklaceX + necklaceWidth/2, necklaceY + necklaceHeight/2);
        ctx.rotate(adjustments.rotation * Math.PI / 180);
        ctx.translate(-(necklaceX + necklaceWidth/2), -(necklaceY + necklaceHeight/2));
    }
    
    ctx.drawImage(necklaceImg, necklaceX, necklaceY, necklaceWidth, necklaceHeight);
    ctx.restore();
}

function drawClothesWithPositioning(clothesImg, clothesData) {
    var adjustments = adjustmentControls.clothes;
    
    // Calculate clothes dimensions based on body size
    var clothesWidth = characterData.bodyWidth * (clothesData.scale || 1.6) * adjustments.scale;
    var clothesHeight = clothesImg.height * (clothesWidth / clothesImg.width);
    
    // Position clothes on body with offsetX and offsetY
    var clothesX = characterData.faceCenterX - (clothesWidth / 2) + 
                   (clothesData.offsetX || 2) + adjustments.offsetX;
    var clothesY = characterData.bodyCenterY - (clothesHeight / 2) + 
                   ((clothesData.offsetY || -0.5) * characterData.headHeight) + adjustments.offsetY;
    
    // Special handling for clothing item 8 (different offset)
    if (clothesData.src && clothesData.src.includes('8.png')) {
        clothesWidth = characterData.bodyWidth * (clothesData.scale || 5.0) * adjustments.scale;
        clothesHeight = clothesImg.height * (clothesWidth / clothesImg.width);
        clothesY = characterData.bodyCenterY - (clothesHeight / 2) + 
                   ((clothesData.offsetY || 1.0) * characterData.headHeight) + adjustments.offsetY;
    }
    
    // Apply glow effect if specified
    if (clothesData.glow) {
        applyGlowEffect(clothesX, clothesY, clothesWidth, clothesHeight, clothesData.glow);
    } else if (clothesData.aura) {
        applyGlowEffect(clothesX, clothesY, clothesWidth, clothesHeight, "#00D4FF");
    }
    
    ctx.save();
    
    if (adjustments.rotation !== 0) {
        ctx.translate(clothesX + clothesWidth/2, clothesY + clothesHeight/2);
        ctx.rotate(adjustments.rotation * Math.PI / 180);
        ctx.translate(-(clothesX + clothesWidth/2), -(clothesY + clothesHeight/2));
    }
    
    ctx.drawImage(clothesImg, clothesX, clothesY, clothesWidth, clothesHeight);
    ctx.restore();
}

function renderCanvas() {
    // Clear with SOULGUY dark background
    ctx.fillStyle = "#0A0E17";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    var drawOrder = layerOrder.slice().reverse();
    
    // Draw gradients for background
    for (var i = 0; i < drawOrder.length; i++) {
        var layer = drawOrder[i];
        var src = selectedTraits[layer];
        
        if (src && typeof src === "object" && src.gradient) {
            if (src.gradient[0] === "transparent" && src.gradient[1] === "transparent") {
                // Keep dark background for transparent
                continue;
            }
            var grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            grad.addColorStop(0, src.gradient[0]);
            grad.addColorStop(1, src.gradient[1]);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    var imagesToLoad = [];
    for (var i = 0; i < drawOrder.length; i++) {
        var layer = drawOrder[i];
        var src = selectedTraits[layer];
        
        if (src) {
            if (typeof src === "string") {
                imagesToLoad.push({src: src, layer: layer});
            } else if (typeof src === "object" && src.src) {
                imagesToLoad.push({src: src.src, layer: layer, data: src});
            }
        }
    }
    
    if (imagesToLoad.length === 0) {
        updateCurrentSelection();
        return;
    }
    
    function drawNextImage(currentIndex) {
        if (currentIndex >= imagesToLoad.length) {
            updateCurrentSelection();
            return;
        }
        
        var imageInfo = imagesToLoad[currentIndex];
        
        loadImage(imageInfo.src, function(img) {
            if (img) {
                if (imageInfo.layer === 'hat' && imageInfo.data && imageInfo.data.type === "image") {
                    drawHatWithPositioning(img, imageInfo.data);
                } else if (imageInfo.layer === 'glasses' && imageInfo.data && imageInfo.data.type === "image") {
                    drawGlassesWithPositioning(img, imageInfo.data);
                } else if (imageInfo.layer === 'necklace' && imageInfo.data && imageInfo.data.type === "image") {
                    drawNecklaceWithPositioning(img, imageInfo.data);
                } else if (imageInfo.layer === 'clothes' && imageInfo.data && imageInfo.data.type === "image") {
                    drawClothesWithPositioning(img, imageInfo.data);
                } else if (imageInfo.layer === 'base' && imageInfo.data && imageInfo.data.type === "image") {
                    // Draw base character with aura
                    if (imageInfo.data.aura) {
                        applyGlowEffect(256, 256, 512, 512, "#00D4FF");
                    }
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                } else {
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                }
            }
            drawNextImage(currentIndex + 1);
        });
    }
    
    drawNextImage(0);
}

function selectTab(tabName) {
    var buttons = document.querySelectorAll('.tab-button');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    var selectedButton = document.getElementById(tabName + '-btn');
    if (selectedButton) selectedButton.classList.add('active');

    var container = document.getElementById("traits-container");
    container.innerHTML = "";

    if (!traitData[tabName]) return;

    // Add "None" option with SOULGUY style
    var noneOption = document.createElement("div");
    noneOption.className = "trait-preview";
    noneOption.innerHTML = '<div class="none-icon">⚫</div><span class="none-text">None</span>';
    noneOption.style.background = "rgba(10, 14, 23, 0.8)";
    noneOption.style.color = "#A0D2FF";
    noneOption.style.border = "1px solid rgba(0, 212, 255, 0.3)";
    if (!selectedTraits[tabName]) {
        noneOption.classList.add("selected");
    }
    noneOption.addEventListener("click", function() {
        selectedTraits[tabName] = null;
        selectTab(tabName);
        renderCanvas();
    });
    container.appendChild(noneOption);

    for (var i = 0; i < traitData[tabName].length; i++) {
        var trait = traitData[tabName][i];
        var element;
        
        if (typeof trait === "object" && trait.type === "image") {
            element = document.createElement("div");
            element.className = "trait-preview";
            
            var img = document.createElement("img");
            img.src = trait.src;
            img.alt = trait.name || trait.src.split('/').pop().replace('.png', '');
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.objectFit = "contain";
            
            element.appendChild(img);
            
            // Add effect indicator
            if (trait.aura || trait.glow) {
                var effectIcon = document.createElement("div");
                effectIcon.className = "effect-indicator";
                effectIcon.textContent = trait.aura ? "✨" : "💫";
                effectIcon.style.cssText = "position: absolute; top: 5px; right: 5px; font-size: 12px; background: rgba(0,0,0,0.7); border-radius: 50%; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center;";
                element.appendChild(effectIcon);
            }
            
            var info = document.createElement("div");
            info.className = "trait-info";
            info.textContent = trait.name || formatTraitName(trait.src.split('/').pop());
            info.style.cssText = "position: absolute; bottom: 0; left: 0; right: 0; background: rgba(0,0,0,0.8); color: #00FFD4; font-size: 10px; padding: 3px; text-align: center; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;";
            element.appendChild(info);
            
            if (selectedTraits[tabName] && selectedTraits[tabName].src === trait.src) {
                element.classList.add("selected");
            }
            
            img.onerror = function() {
                this.style.display = 'none';
                element.innerHTML = '';
                element.innerHTML = '<div class="error-icon">⚡</div><span class="error-text">Error</span>';
                element.style.background = "rgba(255, 107, 157, 0.2)";
                element.style.color = "#FF6B9D";
                element.style.display = "flex";
                element.style.flexDirection = "column";
                element.style.alignItems = "center";
                element.style.justifyContent = "center";
                element.style.gap = "5px";
            };
            
        } else if (typeof trait === "object" && trait.gradient) {
            element = document.createElement("div");
            element.className = "gradient-preview";
            if (trait.gradient[0] === "transparent" && trait.gradient[1] === "transparent") {
                element.style.background = "linear-gradient(135deg, #0A0E17 25%, #121826 75%)";
                element.innerHTML = '<div class="transparent-icon">🔲</div><span>Transparent</span>';
            } else {
                element.style.background = 'linear-gradient(135deg, ' + trait.gradient[0] + ', ' + trait.gradient[1] + ')';
                element.textContent = trait.name || "Gradient";
            }
            
            if (JSON.stringify(selectedTraits[tabName]) === JSON.stringify(trait)) {
                element.classList.add("selected");
            }
        } else {
            element = document.createElement("img");
            element.src = trait;
            element.alt = trait.split('/').pop().replace('.png', '');
            
            if (selectedTraits[tabName] === trait) {
                element.classList.add("selected");
            }
            
            element.onerror = function() {
                this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23000'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='10' text-anchor='middle' dy='.3em' fill='%2300D4FF'%3E⚡%3C/text%3E%3C/svg%3E";
            };
        }

        element.addEventListener("click", (function(currentTrait) {
            return function() {
                if (JSON.stringify(selectedTraits[tabName]) === JSON.stringify(currentTrait) || 
                    selectedTraits[tabName] === currentTrait) {
                    selectedTraits[tabName] = null;
                } else {
                    selectedTraits[tabName] = currentTrait;
                }
                selectTab(tabName);
                renderCanvas();
            };
        })(trait));

        container.appendChild(element);
    }
}

function downloadImage() {
    var tempCanvas = document.createElement('canvas');
    var tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = 1024;
    tempCanvas.height = 1024;
    
    var drawOrder = layerOrder.slice().reverse();
    var imagesToLoad = [];
    
    for (var i = 0; i < drawOrder.length; i++) {
        var layer = drawOrder[i];
        var src = selectedTraits[layer];
        if (src && typeof src === "object" && src.gradient) {
            if (src.gradient[0] === "transparent" && src.gradient[1] === "transparent") {
                tempCtx.fillStyle = "#0A0E17";
            } else {
                var grad = tempCtx.createLinearGradient(0, 0, tempCanvas.width, tempCanvas.height);
                grad.addColorStop(0, src.gradient[0]);
                grad.addColorStop(1, src.gradient[1]);
                tempCtx.fillStyle = grad;
            }
            tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        }
    }
    
    for (var i = 0; i < drawOrder.length; i++) {
        var layer = drawOrder[i];
        var src = selectedTraits[layer];
        if (src) {
            if (typeof src === "string") {
                imagesToLoad.push({src: src, layer: layer});
            } else if (typeof src === "object" && src.src) {
                imagesToLoad.push({src: src.src, layer: layer, data: src});
            }
        }
    }
    
    if (imagesToLoad.length === 0) {
        var link = document.createElement("a");
        link.download = 'soulguy_' + generateRandomId() + '.png';
        link.href = tempCanvas.toDataURL("image/png", 1.0);
        link.click();
        document.getElementById('randomId').textContent = generateRandomId();
        return;
    }
    
    function drawNextDownloadImage(index) {
        if (index >= imagesToLoad.length) {
            var link = document.createElement("a");
            link.download = 'soulguy_' + generateRandomId() + '.png';
            link.href = tempCanvas.toDataURL("image/png", 1.0);
            link.click();
            document.getElementById('randomId').textContent = generateRandomId();
            return;
        }
        
        var imageInfo = imagesToLoad[index];
        
        loadImage(imageInfo.src, function(img) {
            if (img) {
                if (imageInfo.layer === 'hat' && imageInfo.data && imageInfo.data.type === "image") {
                    var hatWidth = characterData.headWidth * (imageInfo.data.scale || 2.65);
                    var hatHeight = img.height * (hatWidth / img.width);
                    var baseHatY = characterData.faceCenterY - (characterData.headHeight / 2) - 
                                   ((imageInfo.data.offsetY || 0.75) * characterData.headHeight);
                    var hatX = characterData.faceCenterX - (hatWidth / 2);
                    var hatY = baseHatY;
                    tempCtx.drawImage(img, hatX, hatY, hatWidth, hatHeight);
                } else if (imageInfo.layer === 'glasses' && imageInfo.data && imageInfo.data.type === "image") {
                    var glassesWidth = characterData.eyeDistance * 1.5 * (imageInfo.data.scale || 4.5);
                    var glassesHeight = img.height * (glassesWidth / img.width);
                    var glassesX = characterData.faceCenterX - (glassesWidth / 2);
                    var glassesY = characterData.eyeLevelY - (glassesHeight / 2);
                    tempCtx.drawImage(img, glassesX, glassesY, glassesWidth, glassesHeight);
                } else if (imageInfo.layer === 'necklace' && imageInfo.data && imageInfo.data.type === "image") {
                    var necklaceWidth = characterData.headWidth * 0.8 * (imageInfo.data.scale || 3.5);
                    var necklaceHeight = img.height * (necklaceWidth / img.width);
                    var necklaceX = characterData.faceCenterX - (necklaceWidth / 2);
                    var necklaceY = characterData.neckCenterY - (necklaceHeight / 2);
                    tempCtx.drawImage(img, necklaceX, necklaceY, necklaceWidth, necklaceHeight);
                } else if (imageInfo.layer === 'clothes' && imageInfo.data && imageInfo.data.type === "image") {
                    // Draw clothes for download
                    var clothesWidth = characterData.bodyWidth * (imageInfo.data.scale || 1.6);
                    var clothesHeight = img.height * (clothesWidth / img.width);
                    var clothesX = characterData.faceCenterX - (clothesWidth / 2) + (imageInfo.data.offsetX || 2);
                    var clothesY = characterData.bodyCenterY - (clothesHeight / 2) + 
                                   ((imageInfo.data.offsetY || -0.5) * characterData.headHeight);
                    
                    // Special handling for clothing item 8
                    if (imageInfo.data.src && imageInfo.data.src.includes('8.png')) {
                        clothesWidth = characterData.bodyWidth * (imageInfo.data.scale || 5.0);
                        clothesHeight = img.height * (clothesWidth / img.width);
                        clothesY = characterData.bodyCenterY - (clothesHeight / 2) + 
                                   ((imageInfo.data.offsetY || 1.0) * characterData.headHeight);
                    }
                    
                    tempCtx.drawImage(img, clothesX, clothesY, clothesWidth, clothesHeight);
                } else {
                    tempCtx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);
                }
            }
            drawNextDownloadImage(index + 1);
        });
    }
    
    drawNextDownloadImage(0);
}

function shuffleTraits() {
    for (var trait in traitData) {
        if (traitData[trait].length > 0) {
            var randomIndex = Math.floor(Math.random() * traitData[trait].length);
            selectedTraits[trait] = traitData[trait][randomIndex];
        }
    }
    
    selectedTraits.base = traitData.base[0]; // Always keep base character
    
    var activeBtn = document.querySelector('.trait-tabs .active');
    if (activeBtn) {
        var tabName = activeBtn.id.replace('-btn', '');
        selectTab(tabName);
    } else {
        selectTab("hat");
    }
    
    renderCanvas();
    // SOULGUY-style notification
    showNotification("✨ Traits shuffled! Enjoy your new SOULGUY persona.", "success");
}

function removeAllTraits() {
    if (!confirm("Clear all traits and start fresh?")) return;
    
    selectedTraits = {
        hat: null,
        glasses: null,
        necklace: null,
        clothes: null,
        base: traitData.base[0],
        background: traitData.background[0]
    };
    
    localStorage.removeItem('soulguy_preset');
    
    var activeBtn = document.querySelector('.trait-tabs .active');
    if (activeBtn) {
        var tabName = activeBtn.id.replace('-btn', '');
        selectTab(tabName);
    }
    renderCanvas();
    
    showNotification("🧹 All traits cleared. Ready for a fresh SOULGUY!", "info");
}

function savePreset() {
    var preset = JSON.stringify(selectedTraits);
    localStorage.setItem('soulguy_preset', preset);
    showNotification("💾 Preset saved to browser storage.", "success");
}

function shareToClipboard() {
    var modal = document.createElement('div');
    modal.className = "share-modal";
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(10, 14, 23, 0.95);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    var modalContent = document.createElement('div');
    modalContent.className = "share-modal-content";
    modalContent.style.cssText = `
        background: rgba(18, 24, 38, 0.9);
        border: 1px solid rgba(0, 212, 255, 0.3);
        border-radius: 16px;
        padding: 30px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    `;
    
    var dataUrl = canvas.toDataURL('image/png');
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <div class="modal-icon">🔗</div>
            <h3 style="color: #00D4FF; margin: 0;">Share SOULGUY</h3>
            <button id="closeModalBtn" class="close-btn">✕</button>
        </div>
        
        <p style="color: #A0D2FF; margin: 15px 0 25px;">Choose how you want to share your creation:</p>
        
        <div class="share-options">
            <button id="copyUrlBtn" class="share-btn">
                <span class="btn-icon">📋</span>
                <span class="btn-text">Copy Image URL</span>
            </button>
            
            <button id="downloadUrlBtn" class="share-btn">
                <span class="btn-icon">⬇️</span>
                <span class="btn-text">Download as Text File</span>
            </button>
            
            <button id="shareTwitterBtn" class="share-btn">
                <span class="btn-icon">🐦</span>
                <span class="btn-text">Share on Twitter</span>
            </button>
            
            <button id="shareDiscordBtn" class="share-btn">
                <span class="btn-icon">💬</span>
                <span class="btn-text">Copy for Discord</span>
            </button>
        </div>
        
        <div class="modal-info" style="background: rgba(0, 212, 255, 0.1); border-radius: 8px; padding: 15px; margin-top: 20px; color: #A0D2FF; font-size: 12px;">
            <p><strong>⚡ Note:</strong> Image data URLs can be very long (${Math.round(dataUrl.length/1000)}KB).</p>
            <p>For sharing online, download the image and upload to your preferred platform.</p>
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Style the share buttons
    var style = document.createElement('style');
    style.textContent = `
        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
        }
        .modal-icon {
            font-size: 24px;
            color: #00FFD4;
        }
        .close-btn {
            background: transparent;
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #A0D2FF;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
        }
        .close-btn:hover {
            background: rgba(255, 107, 157, 0.2);
            border-color: #FF6B9D;
        }
        .share-options {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 20px;
        }
        .share-btn {
            background: rgba(0, 212, 255, 0.1);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 10px;
            padding: 15px;
            color: #E0F7FF;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 12px;
            transition: all 0.3s ease;
            font-size: 14px;
            text-align: left;
        }
        .share-btn:hover {
            background: rgba(0, 212, 255, 0.2);
            border-color: rgba(0, 212, 255, 0.5);
            transform: translateY(-2px);
        }
        .btn-icon {
            font-size: 18px;
        }
        .btn-text {
            flex: 1;
        }
    `;
    document.head.appendChild(style);
    
    document.getElementById('copyUrlBtn').addEventListener('click', function() {
        var tempInput = document.createElement('input');
        tempInput.value = dataUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(dataUrl).then(function() {
                    showNotification("✓ URL copied to clipboard!", "success");
                }).catch(function() {
                    document.execCommand('copy');
                    showNotification("✓ URL copied to clipboard!", "success");
                });
            } else {
                document.execCommand('copy');
                showNotification("✓ URL copied to clipboard!", "success");
            }
        } catch (err) {
            showNotification("Copy failed. Try downloading instead.", "error");
        }
        document.body.removeChild(tempInput);
    });
    
    document.getElementById('downloadUrlBtn').addEventListener('click', function() {
        var link = document.createElement("a");
        link.download = 'soulguy_pfp_data_url.txt';
        link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(dataUrl);
        link.click();
        showNotification("📄 Data URL downloaded as text file.", "success");
    });
    
    document.getElementById('shareTwitterBtn').addEventListener('click', function() {
        var link = document.createElement("a");
        link.download = 'soulguy_' + generateRandomId() + '.png';
        link.href = canvas.toDataURL("image/png", 1.0);
        link.click();
        
        setTimeout(function() {
            var tweetText = encodeURIComponent("Check out my SOULGUY character created with the SOULGUY PFP Generator! ⚡ #web3 #crypto #pfp");
            var twitterUrl = 'https://twitter.com/intent/tweet?text=' + tweetText;
            window.open(twitterUrl, '_blank');
        }, 500);
    });
    
    document.getElementById('shareDiscordBtn').addEventListener('click', function() {
        var discordMessage = "Check out my SOULGUY character! ⚡\nCreated with SOULGUY PFP Generator";
        var tempInput = document.createElement('input');
        tempInput.value = discordMessage;
        document.body.appendChild(tempInput);
        tempInput.select();
        
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(discordMessage).then(function() {
                    showNotification("✓ Discord message copied!", "success");
                });
            } else {
                document.execCommand('copy');
                showNotification("✓ Discord message copied!", "success");
            }
        } catch (err) {
            showNotification("Copy failed.", "error");
        }
        document.body.removeChild(tempInput);
    });
    
    document.getElementById('closeModalBtn').addEventListener('click', function() {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
}

function printCanvas() {
    var printWindow = window.open('', '_blank');
    var dataUrl = canvas.toDataURL('image/png');
    var htmlContent = `
        <html>
        <head>
            <title>SOULGUY Character Print</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
                body { 
                    font-family: 'Inter', sans-serif; 
                    text-align: center; 
                    padding: 40px; 
                    background: #0A0E17;
                    color: #E0F7FF;
                }
                .print-container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: rgba(18, 24, 38, 0.9);
                    padding: 30px;
                    border-radius: 16px;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                }
                h2 { 
                    color: #00D4FF; 
                    margin-bottom: 20px;
                    font-size: 28px;
                }
                h2 span {
                    color: #00FFD4;
                }
                img { 
                    max-width: 100%; 
                    height: auto; 
                    border-radius: 12px;
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    margin: 20px 0;
                }
                .info {
                    margin-top: 20px;
                    color: #A0D2FF;
                    font-size: 14px;
                }
                .generated-date {
                    color: #00FFD4;
                    margin-top: 10px;
                    font-size: 12px;
                }
            </style>
        </head>
        <body>
            <div class="print-container">
                <h2>⚡ <span>SOULGUY</span> Character</h2>
                <img src="${dataUrl}" />
                <div class="info">
                    <p>Generated with SOULGUY PFP Generator</p>
                    <p>Web3 ready • Vector style • Crypto mascot</p>
                </div>
                <div class="generated-date">
                    Generated on ${new Date().toLocaleString()}
                </div>
            </div>
            <script>
                window.onload = function() { 
                    setTimeout(function() { 
                        window.print(); 
                    }, 500); 
                }
            <\/script>
        </body>
        </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
}

function showNotification(message, type) {
    var notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 212, 0.1)' : type === 'error' ? 'rgba(255, 107, 157, 0.1)' : 'rgba(0, 212, 255, 0.1)'};
        color: ${type === 'success' ? '#00FFD4' : type === 'error' ? '#FF6B9D' : '#00D4FF'};
        border: 1px solid ${type === 'success' ? 'rgba(0, 255, 212, 0.3)' : type === 'error' ? 'rgba(255, 107, 157, 0.3)' : 'rgba(0, 212, 255, 0.3)'};
        border-radius: 8px;
        padding: 12px 20px;
        font-size: 14px;
        z-index: 9999;
        backdrop-filter: blur(10px);
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(function() {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

function createAdjustmentControls() {
    var controls = document.createElement('div');
    controls.id = 'adjustment-controls';
    controls.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(18, 24, 38, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(0, 212, 255, 0.3);
        border-radius: 12px;
        padding: 15px;
        z-index: 1000;
        width: 280px;
        display: none;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    controls.innerHTML = `
        <div class="adj-header">
            <div class="adj-icon">🎛️</div>
            <div class="adj-title">Adjustment Controls</div>
            <select id="adjustmentTarget" class="adj-select">
                <option value="hat">🎩 Hat</option>
                <option value="glasses">👓 Glasses</option>
                <option value="necklace">📿 Necklace</option>
                <option value="clothes">👕 Clothes</option>
            </select>
        </div>
        
        <div class="adj-control">
            <label>X Position: <span id="offsetXValue">0</span>px</label>
            <input type="range" id="offsetX" class="adj-slider" min="-200" max="200" value="0">
        </div>
        
        <div class="adj-control">
            <label>Y Position: <span id="offsetYValue">0</span>px</label>
            <input type="range" id="offsetY" class="adj-slider" min="-200" max="200" value="0">
        </div>
        
        <div class="adj-control">
            <label>Scale: <span id="scaleValue">1.0</span>x</label>
            <input type="range" id="scale" class="adj-slider" min="0.5" max="3" step="0.1" value="1.0">
        </div>
        
        <div class="adj-control">
            <label>Rotation: <span id="rotationValue">0</span>°</label>
            <input type="range" id="rotation" class="adj-slider" min="-180" max="180" value="0">
        </div>
        
        <div class="adj-buttons">
            <button id="resetAdjustment" class="adj-btn reset">↺ Reset</button>
            <button id="resetAllAdjustments" class="adj-btn reset-all">🗑️ Reset All</button>
        </div>
    `;
    
    document.body.appendChild(controls);
    
    // Add styles for adjustment controls
    var style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        .adj-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid rgba(0, 212, 255, 0.2);
        }
        .adj-icon {
            font-size: 20px;
            color: #00FFD4;
        }
        .adj-title {
            color: #00D4FF;
            font-weight: 600;
            font-size: 14px;
            flex: 1;
        }
        .adj-select {
            background: rgba(10, 14, 23, 0.8);
            border: 1px solid rgba(0, 212, 255, 0.3);
            color: #A0D2FF;
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 12px;
        }
        .adj-control {
            margin-bottom: 15px;
        }
        .adj-control label {
            display: block;
            color: #A0D2FF;
            font-size: 12px;
            margin-bottom: 5px;
        }
        .adj-slider {
            width: 100%;
            height: 6px;
            background: rgba(0, 212, 255, 0.1);
            border-radius: 3px;
            outline: none;
            -webkit-appearance: none;
        }
        .adj-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #00D4FF;
            cursor: pointer;
            border: 2px solid #0A0E17;
        }
        .adj-buttons {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        .adj-btn {
            flex: 1;
            padding: 8px 12px;
            background: rgba(0, 212, 255, 0.1);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 6px;
            color: #A0D2FF;
            cursor: pointer;
            font-size: 12px;
            transition: all 0.3s ease;
        }
        .adj-btn:hover {
            background: rgba(0, 212, 255, 0.2);
            transform: translateY(-1px);
        }
        .adj-btn.reset {
            color: #00FFD4;
            border-color: rgba(0, 255, 212, 0.3);
        }
        .adj-btn.reset-all {
            color: #FF6B9D;
            border-color: rgba(255, 107, 157, 0.3);
        }
    `;
    document.head.appendChild(style);
    
    var currentTarget = 'hat';
    
    function updateSliderValues(target) {
        var adj = adjustmentControls[target] || { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
        document.getElementById('offsetX').value = adj.offsetX;
        document.getElementById('offsetY').value = adj.offsetY;
        document.getElementById('scale').value = adj.scale;
        document.getElementById('rotation').value = adj.rotation;
        document.getElementById('offsetXValue').textContent = adj.offsetX;
        document.getElementById('offsetYValue').textContent = adj.offsetY;
        document.getElementById('scaleValue').textContent = adj.scale.toFixed(1);
        document.getElementById('rotationValue').textContent = adj.rotation;
    }
    
    document.getElementById('adjustmentTarget').addEventListener('change', function(e) {
        currentTarget = e.target.value;
        updateSliderValues(currentTarget);
    });
    
    document.getElementById('offsetX').addEventListener('input', function(e) {
        adjustmentControls[currentTarget].offsetX = parseInt(e.target.value);
        document.getElementById('offsetXValue').textContent = e.target.value;
        renderCanvas();
    });
    
    document.getElementById('offsetY').addEventListener('input', function(e) {
        adjustmentControls[currentTarget].offsetY = parseInt(e.target.value);
        document.getElementById('offsetYValue').textContent = e.target.value;
        renderCanvas();
    });
    
    document.getElementById('scale').addEventListener('input', function(e) {
        adjustmentControls[currentTarget].scale = parseFloat(e.target.value);
        document.getElementById('scaleValue').textContent = parseFloat(e.target.value).toFixed(1);
        renderCanvas();
    });
    
    document.getElementById('rotation').addEventListener('input', function(e) {
        adjustmentControls[currentTarget].rotation = parseInt(e.target.value);
        document.getElementById('rotationValue').textContent = e.target.value;
        renderCanvas();
    });
    
    document.getElementById('resetAdjustment').addEventListener('click', function() {
        adjustmentControls[currentTarget] = { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
        updateSliderValues(currentTarget);
        renderCanvas();
        showNotification("↺ " + currentTarget.charAt(0).toUpperCase() + currentTarget.slice(1) + " reset", "success");
    });
    
    document.getElementById('resetAllAdjustments').addEventListener('click', function() {
        if (confirm("Reset all adjustments?")) {
            adjustmentControls.hat = { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
            adjustmentControls.glasses = { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
            adjustmentControls.necklace = { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
            adjustmentControls.clothes = { offsetX: 0, offsetY: 0, scale: 1.0, rotation: 0 };
            updateSliderValues(currentTarget);
            renderCanvas();
            showNotification("🗑️ All adjustments reset", "success");
        }
    });
    
    function checkAndShowControls() {
        var activeTab = document.querySelector('.trait-tabs .active');
        if (activeTab) {
            var tabName = activeTab.id.replace('-btn', '');
            if (tabName === 'hat' || tabName === 'glasses' || tabName === 'necklace' || tabName === 'clothes') {
                controls.style.display = 'block';
                document.getElementById('adjustmentTarget').value = tabName;
                currentTarget = tabName;
                updateSliderValues(tabName);
            } else {
                controls.style.display = 'none';
            }
        }
    }
    
    var tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(function(button) {
        button.addEventListener('click', checkAndShowControls);
    });
    
    return checkAndShowControls;
}

function initEventListeners() {
    var hatBtn = document.getElementById('hat-btn');
    var glassesBtn = document.getElementById('glasses-btn');
    var backgroundBtn = document.getElementById('background-btn');
    var baseBtn = document.getElementById('base-btn');
    var clothesBtn = document.getElementById('clothes-btn');
    var necklaceBtn = document.getElementById('necklace-btn');
    
    if (hatBtn) hatBtn.addEventListener('click', function() { 
        selectTab('hat'); 
    });
    
    if (glassesBtn) glassesBtn.addEventListener('click', function() { 
        selectTab('glasses'); 
    });
    
    if (backgroundBtn) backgroundBtn.addEventListener('click', function() { 
        selectTab('background'); 
    });
    
    if (baseBtn) baseBtn.addEventListener('click', function() { 
        selectTab('base'); 
    });
    
    if (clothesBtn) clothesBtn.addEventListener('click', function() { 
        selectTab('clothes'); 
    });
    
    if (necklaceBtn) necklaceBtn.addEventListener('click', function() { 
        selectTab('necklace'); 
    });
    
    var downloadBtn = document.getElementById('download');
    var shareBtn = document.getElementById('share');
    var shuffleBtn = document.getElementById('shuffle');
    var removeAllBtn = document.getElementById('removeAll');
    var savePresetBtn = document.getElementById('savePreset');
    var copyUrlBtn = document.getElementById('copyUrl');
    var printPreviewBtn = document.getElementById('printPreview');
    
    if (downloadBtn) downloadBtn.addEventListener('click', downloadImage);
    if (shareBtn) shareBtn.addEventListener('click', shareToClipboard);
    if (shuffleBtn) shuffleBtn.addEventListener('click', shuffleTraits);
    if (removeAllBtn) removeAllBtn.addEventListener('click', removeAllTraits);
    if (savePresetBtn) savePresetBtn.addEventListener('click', savePreset);
    if (copyUrlBtn) copyUrlBtn.addEventListener('click', shareToClipboard);
    if (printPreviewBtn) printPreviewBtn.addEventListener('click', printCanvas);
}

document.addEventListener("DOMContentLoaded", function() {
    function safeSetText(elementId, text) {
        var element = document.getElementById(elementId);
        if (element) {
            element.textContent = text;
        } else {
            console.warn('Element not found:', elementId);
        }
    }
    
    // Set tab labels
    safeSetText('background-btn', 'BACKGROUND');
    safeSetText('base-btn', 'BASE');
    safeSetText('clothes-btn', 'CLOTHES');
    safeSetText('necklace-btn', 'NECKLACE');
    safeSetText('glasses-btn', 'GLASSES');
    safeSetText('hat-btn', 'HAT');
    
    var randomIdElement = document.getElementById('randomId');
    if (randomIdElement) {
        randomIdElement.textContent = generateRandomId();
    }
    
    // Load saved preset
    var savedPreset = localStorage.getItem('soulguy_preset');
    if (savedPreset) {
        try {
            var parsed = JSON.parse(savedPreset);
            for (var key in parsed) {
                if (parsed[key]) selectedTraits[key] = parsed[key];
            }
        } catch (e) {
            console.error("Failed to load preset:", e);
        }
    }
    
    initEventListeners();
    var showControls = createAdjustmentControls();
    
    selectTab("hat");
    renderCanvas();
    
    if (typeof showControls === 'function') {
        showControls();
    }
    
    console.log("%c⚡ SOULGUY PFP Generator v1.0", "color: #00D4FF; font-size: 16px; font-weight: bold;");
    console.log("%cChill, confident, and crypto-ready character creator", "color: #A0D2FF;");
    console.log("%cBuilt with web3 aesthetic and minimalist design", "color: #00FFD4;");
});