import React, { useEffect, useRef, useState } from 'react';

const F1ScrollAnimation = ({ progress }) => {
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const frameCount = 240;

    // Preload images
    useEffect(() => {
        const loadedImages = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Matching the user's specific folder name "assests"
            const frameNum = i.toString().padStart(3, '0');
            img.src = `/assests/ezgif-frame-${frameNum}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                }
            };
            loadedImages[i - 1] = img;
        }
    }, []);

    // Draw current frame
    useEffect(() => {
        if (images.length === 0 || !canvasRef.current) return;

        const ctx = canvasRef.current.getContext('2d');
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(progress * frameCount)
        );

        const img = images[frameIndex];
        if (img) {
            // Clear and draw
            const canvas = canvasRef.current;
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        }
    }, [progress, images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                const dpr = window.devicePixelRatio || 1;
                canvasRef.current.width = window.innerWidth * dpr;
                canvasRef.current.height = window.innerHeight * dpr;

                // Ensure CSS size matches window size
                canvasRef.current.style.width = `${window.innerWidth}px`;
                canvasRef.current.style.height = `${window.innerHeight}px`;
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
            style={{ filter: 'contrast(1.1) brightness(0.9)' }}
        />
    );
};

export default F1ScrollAnimation;
