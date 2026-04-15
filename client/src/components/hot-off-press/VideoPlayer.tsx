import React, { useEffect, useRef, useState } from 'react';
import { useMobile } from "@/hooks/use-mobile";
import { placeholderImages } from "./placeholderImages";

interface VideoPlayerProps {
  videoId: string;
  title: string;
}

// Direct video imports
import video1 from "@assets/1_Add new customers & products faster with AI.mp4";
import video2 from "@assets/2_Pick and pack stock item.mp4";
import video3 from "@assets/3_Production Status tracker.mp4";
import video4 from "@assets/4_Storefront integrations.mp4";
import video5 from "@assets/5_Ready-to-go customer integrations.mp4";
import video6 from "@assets/6_Order routing.mp4";
import video7 from "@assets/7_Customer Shipping Markups.mp4";
import video8 from "@assets/8_Ready-to-go templates for shipping.mp4";
import video9 from "@assets/9_Executive dashboard and notifications on mobile app.mp4";
import video10 from "@assets/10_Order intake analytics.mp4";

// Map feature IDs to their corresponding video imports
const videoMap: Record<string, string> = {
  "ai-product-builder": video1,
  "pick-and-pack": video2,
  "production-status-tracker": video3,
  "storefront-integrations": video4,
  "pre-integrated-brands": video5,
  "order-routing": video6,
  "customer-shipping-markups": video7,
  "shipping-templates": video8,
  "mobile-dashboard": video9,
  "order-analytics": video10
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId, title }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoSrc = videoMap[videoId as keyof typeof videoMap];
  // Check if we have a placeholder image for this feature
  const hasPlaceholder = videoId && Object.prototype.hasOwnProperty.call(placeholderImages, videoId);
  const isMobile = useMobile();

  // Set initial error state if we don't have a video mapped for this ID
  useEffect(() => {
    if (!videoSrc) {
      setHasError(true);
    }
  }, [videoSrc]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    const videoElement = videoRef.current;
    if (videoElement) {
      observer.observe(videoElement);
    }

    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, []);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isVisible) {
      const playVideo = async () => {
        try {
          await videoElement.play();
        } catch (err) {
          console.error("Video play error:", err);
          setHasError(true);
        }
      };
      
      playVideo();
    } else {
      videoElement.pause();
    }
  }, [isVisible]);

  return (
    <div className={`relative w-full ${isMobile ? 'px-0' : 'flex justify-center'}`}>
      <div 
        className={`w-full overflow-hidden rounded-lg shadow-lg ${isMobile ? 'mx-auto' : ''}`}
        style={{ 
          aspectRatio: isMobile ? 'auto' : '16/9', 
          maxWidth: isMobile ? '100%' : '90%',
          maxHeight: isMobile ? 'none' : '450px'
        }}
      >
        {hasError && hasPlaceholder ? (
          // Show our placeholder SVG image
          <img 
            src={placeholderImages[videoId as keyof typeof placeholderImages]} 
            alt={`${title} visualization`} 
            className="w-full h-auto object-contain rounded-lg"
            style={{ height: '350px', width: '100%' }}
          />
        ) : hasError ? (
          // Show error message if no video and no placeholder
          <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-400 text-sm">
            <p>Feature visualization coming soon</p>
          </div>
        ) : (
          // Video player
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay
            preload={isMobile ? "metadata" : "auto"}
            className={`w-full ${isMobile ? 'h-auto object-contain' : 'h-full object-contain'}`}
            style={{ background: 'transparent' }}
            onError={() => setHasError(true)}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;