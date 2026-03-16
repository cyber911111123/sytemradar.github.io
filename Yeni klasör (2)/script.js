function drawCyberPanel(keypoints) {
    const head = keypoints[0]; // Burun noktası

    if (head.score > 0.5) {
        ctx.save();
        ctx.font = "12px 'Courier New'";
        ctx.fillStyle = "#00ff41";
        
        // 1. Hareketli Hedef Çerçevesi
        const rectSize = 100;
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = "#00ff41";
        ctx.strokeRect(head.x - rectSize/2, head.y - rectSize/2, rectSize, rectSize);

        // 2. Yan Tarafta Yüzen Veri Paneli
        const panelX = head.x + 60;
        const panelY = head.y - 40;
        
        ctx.globalAlpha = 0.7;
        ctx.fillRect(panelX, panelY, 140, 60);
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = "#000";
        ctx.fillText("HEDEF: CANLI_VARLIK", panelX + 5, panelY + 15);
        ctx.fillText("SINYAL: " + (Math.random() * -20 - 50).toFixed(0) + " dBm", panelX + 5, panelY + 30);
        ctx.fillText("DURUM: TAKIPTE", panelX + 5, panelY + 45);
        
        // 3. Jest Kontrolü (El kaldırma örneği)
        const leftWrist = keypoints[9]; // Sol bilek
        if (leftWrist.y < head.y) { // El kafadan yukarıdaysa
            ctx.fillStyle = "rgba(255, 0, 85, 0.3)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            statusText.innerText = "UYARI: TEHLIKE ALGILANDI!";
            statusText.style.color = "#ff0055";
        } else {
            statusText.innerText = "SISTEM: TEMIZ";
            statusText.style.color = "#00ff41";
        }
        
        ctx.restore();
    }
}