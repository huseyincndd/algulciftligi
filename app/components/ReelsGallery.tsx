'use client';

import Image from "next/image";
import { useState, useRef } from "react";

interface ReelItem {
  id: number;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  caption: string;
}

const reelsData: ReelItem[] = [
  {
    id: 1,
    type: 'video',
    src: 'https://ofugvfegxwvxjwfglsvn.supabase.co/storage/v1/object/public/reels/Dogadan.mp4',
    caption: 'Doğadan gelen tazelik, sofralarınıza sağlık katar'
  },
  {
    id: 2,
    type: 'video',
    src: 'https://ofugvfegxwvxjwfglsvn.supabase.co/storage/v1/object/public/reels/gunes.mp4',
    caption: 'Güneşin bereketi sofralarınıza'
  },
  {
    id: 3,
    type: 'video',
    src: 'https://ofugvfegxwvxjwfglsvn.supabase.co/storage/v1/object/public/reels/Her%20tanede%20emek,%20her%20lezzette%20doga%20var.mp4',
    caption: 'Her tanede emek, her lezzette doğa var'
  },
  {
    id: 4,
    type: 'image',
    src: 'https://villaqrmenu.b-cdn.net/algul/%F0%9F%8C%B1%20Do%C4%9Fan%C4%B1n%20ritminde%2C%20eme%C4%9Fin%20izinde...Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%3B%20sevgiyle%20yeti%C5%9Fen%2C%20do%C4%9Fall%C4%B1%C4%9F%C4%B1yla.jpg',
    caption: 'Doğanın ritminde, emeğin izinde...'
  },
  {
    id: 5,
    type: 'image',
    src: 'https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Alg%C3%BCl%20%C3%87iftli%C4%9Fi%20-%20Do%C4%9Fal%20%C3%9Cr%C3%BCnlerDal%C4%B1ndan%20sofran%C4%B1za%20uzanan%20%25100%20katk%C4%B1s%C4%B1z%20lezzetler%20%F0%9F%8C%BF%F0%9F%8D%AF%20Do%C4%9Fal%20ba%20(1).jpg',
    caption: 'Dalından sofranıza uzanan %100 katkısız lezzetler'
  },
  {
    id: 6,
    type: 'image',
    src: 'https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Alg%C3%BCl%20%C3%87iftli%C4%9Fi%20-%20Do%C4%9Fal%20%C3%9Cr%C3%BCnlerDal%C4%B1ndan%20sofran%C4%B1za%20uzanan%20%25100%20katk%C4%B1s%C4%B1z%20lezzetler%20%F0%9F%8C%BF%F0%9F%8D%AF%20Do%C4%9Fal%20ba.jpg',
    caption: 'Doğal ürünler - Dalından sofranıza'
  },
  {
    id: 7,
    type: 'image',
    src: 'https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Her%20lokmada%20do%C4%9Fay%C4%B1%20hisset!Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20topra%C4%9F%C4%B1n%20bereketi%20sofran%C4%B1za%20ta%C5%9F%C4%B1n%C4%B1yor.Katk%C4%B1s%C4%B1z%2C%20.jpg',
    caption: 'Her lokmada doğayı hissedin'
  },
  {
    id: 8,
    type: 'image',
    src: 'https://villaqrmenu.b-cdn.net/algul/%F0%9F%A5%AC%20Do%C4%9Fadan%20gelen%20tazelik%2C%20sofralar%C4%B1n%C4%B1za%20sa%C4%9Fl%C4%B1k%20katar.Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%2C%20topra%C4%9F%C4%B1n%20berek.jpg',
    caption: 'Doğadan gelen tazelik, sofralarınıza sağlık katar'
  },
];

export default function ReelsGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set());
  const [videoThumbnails, setVideoThumbnails] = useState<{ [key: number]: string }>({});
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const thumbnailVideoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

  return (
    <section className="py-24 bg-gradient-to-b from-white via-[#FAF7F2] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold">
              <span className="text-xl">📱</span>
              <span>Instagram</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
            Çiftlikten Anlar
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Günlük üretim süreçlerimizi, tarlalarımızı ve doğal ürünlerimizi keşfedin
          </p>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reelsData.map((reel) => (
            <div
              key={reel.id}
              className="group relative aspect-[9/16] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onMouseEnter={() => {
                setHoveredId(reel.id);
                // Hover'da video oynatma - sadece play icon'a tıklanınca oynatılacak
              }}
              onMouseLeave={() => {
                setHoveredId(null);
                if (reel.type === 'video') {
                  const video = videoRefs.current[reel.id];
                  if (video && playingVideoId !== reel.id) {
                    video.pause();
                    video.currentTime = 0; // Başa sar - bandwidth tasarrufu
                  }
                }
              }}
              onClick={(e) => {
                if (reel.type === 'video') {
                  e.preventDefault();
                  e.stopPropagation();
                  
                  console.log('Click detected for reel:', reel.id);
                  
                  // Video elementini bul - önce ref'ten, sonra DOM'dan
                  let video = videoRefs.current[reel.id];
                  if (!video) {
                    video = document.getElementById(`video-${reel.id}`) as HTMLVideoElement;
                    if (video) {
                      videoRefs.current[reel.id] = video;
                    }
                  }
                  
                  console.log('Video element found:', !!video, 'Video src:', video?.src);
                  
                  if (video) {
                    if (playingVideoId === reel.id) {
                      console.log('Pausing video');
                      video.pause();
                      setPlayingVideoId(null);
                    } else {
                      console.log('Playing video, current state:', {
                        loaded: loadedVideos.has(reel.id),
                        readyState: video.readyState,
                        src: video.src
                      });
                      
                      // Diğer videoları durdur
                      Object.values(videoRefs.current).forEach(v => {
                        if (v && v !== video) {
                          v.pause();
                        }
                      });
                      
                      // Video src'yi kontrol et ve ayarla
                      if (!video.src || video.src !== reel.src) {
                        video.src = reel.src;
                      }
                      
                      // Video elementini göster
                      video.classList.remove('hidden');
                      
                      const playVideo = () => {
                        video.play().then(() => {
                          console.log('Video playing successfully');
                          setPlayingVideoId(reel.id);
                        }).catch((err) => {
                          console.error('Video play error:', err);
                        });
                      };
                      
                      if (video.readyState >= 2) {
                        // Video yeterince yüklü
                        setLoadedVideos(prev => new Set(prev).add(reel.id));
                        playVideo();
                      } else if (!loadedVideos.has(reel.id)) {
                        // Video yükleniyor
                        const handleCanPlay = () => {
                          setLoadedVideos(prev => new Set(prev).add(reel.id));
                          playVideo();
                        };
                        video.addEventListener('canplay', handleCanPlay, { once: true });
                        video.load();
                      } else {
                        // Video zaten yüklendi ama ready değil
                        playVideo();
                      }
                    }
                  } else {
                    console.warn('Video element not found for reel:', reel.id);
                  }
                }
              }}
            >
              {/* Image or Video */}
              <div className="relative w-full h-full">
                {reel.type === 'video' ? (
                  <>
                    {/* Thumbnail - Video'dan otomatik oluşturulan */}
                    {!loadedVideos.has(reel.id) && (
                      <>
                        {videoThumbnails[reel.id] ? (
                          <Image
                            src={videoThumbnails[reel.id]}
                            alt={reel.caption}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <video
                            ref={(el) => {
                              if (el && !thumbnailVideoRefs.current[reel.id]) {
                                thumbnailVideoRefs.current[reel.id] = el;
                                // Thumbnail için sadece metadata yükle (bandwidth tasarrufu)
                                el.preload = 'metadata';
                                el.crossOrigin = 'anonymous'; // CORS için
                                el.addEventListener('loadedmetadata', () => {
                                  el.currentTime = 0.1; // İlk frame'i al
                                }, { once: true });
                                el.addEventListener('seeked', () => {
                                  try {
                                    // Canvas'a çiz ve thumbnail oluştur
                                    const canvas = document.createElement('canvas');
                                    canvas.width = el.videoWidth;
                                    canvas.height = el.videoHeight;
                                    const ctx = canvas.getContext('2d');
                                    if (ctx) {
                                      ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
                                      const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.85);
                                      setVideoThumbnails(prev => ({ ...prev, [reel.id]: thumbnailUrl }));
                                      // Thumbnail oluşturulduktan sonra video elementini gizle
                                      el.style.display = 'none';
                                    }
                                  } catch (error) {
                                    // CORS hatası durumunda fallback: video elementini göster
                                    console.warn('Thumbnail oluşturulamadı:', error);
                                    el.style.display = 'block';
                                  }
                                }, { once: true });
                                el.addEventListener('error', () => {
                                  // Video yüklenemezse fallback
                                  console.warn('Video yüklenemedi');
                                }, { once: true });
                                el.load();
                              }
                            }}
                            src={reel.src}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                            preload="metadata"
                            crossOrigin="anonymous"
                          />
                        )}
                      </>
                    )}
                    {/* Video elementi - hover'da göster */}
                    <video
                      ref={(el) => {
                        if (el) {
                          videoRefs.current[reel.id] = el;
                        }
                      }}
                      id={`video-${reel.id}`}
                      src={reel.src}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                        !loadedVideos.has(reel.id) ? 'hidden' : ''
                      }`}
                      playsInline
                      muted
                      loop
                      preload="none"
                      crossOrigin="anonymous"
                    />
                  </>
                ) : (
                  <Image
                    src={reel.src}
                    alt={reel.caption}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
                  playingVideoId === reel.id ? 'opacity-20' : 'opacity-60 group-hover:opacity-80'
                }`}></div>
                
                {/* Play Icon for Videos */}
                {reel.type === 'video' && playingVideoId !== reel.id && (
                  <div className="absolute inset-0 flex items-center justify-center cursor-pointer z-10 pointer-events-auto">
                    <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                )}

                {/* Caption */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 text-white transform transition-all duration-300 ${
                  hoveredId === reel.id ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}>
                  <p className="text-sm font-medium leading-snug">{reel.caption}</p>
                </div>

                {/* Instagram-style corner accent */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">IG</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Daha fazlası için bizi Instagram'da takip edin</p>
          <a
            href="https://instagram.com/algulciftligi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>@algulciftligi</span>
          </a>
        </div>
      </div>
    </section>
  );
}

